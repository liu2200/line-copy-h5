#!/usr/bin/env bash

# 一键提交并部署到 GitHub Pages
#
# 用法：
#   ./deploy.sh
#   DEPLOY_MESSAGE="feat: 更新开场话术" ./deploy.sh
#   DEPLOY_PROXY="http://127.0.0.1:17890" ./deploy.sh
#
# 可选环境变量：
#   DEPLOY_MESSAGE  自定义 Git 提交信息
#   DEPLOY_BRANCH   部署分支，默认 main
#   DEPLOY_PROXY    本机 HTTP/HTTPS 代理，例如 http://127.0.0.1:7890
#   DEPLOY_TIMEOUT  Pages 构建最长等待秒数，默认 180
#   DEPLOY_POLL     构建状态轮询间隔秒数，默认 5

set -Eeuo pipefail

REPO_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$REPO_DIR"

BRANCH="${DEPLOY_BRANCH:-main}"
TIMEOUT="${DEPLOY_TIMEOUT:-180}"
POLL_INTERVAL="${DEPLOY_POLL:-5}"
COMMIT_MESSAGE="${DEPLOY_MESSAGE:-chore: update site $(date '+%Y-%m-%d %H:%M:%S')}"
LAST_BUILD_STATE=""

log() {
  printf '[deploy] %s\n' "$*"
}

die() {
  printf '[deploy] 错误：%s\n' "$*" >&2
  exit 1
}

trap 'status=$?; printf "[deploy] 执行失败（退出码 %s，行 %s）\n" "$status" "$LINENO" >&2' ERR

if [[ -n "${DEPLOY_PROXY:-}" ]]; then
  export HTTP_PROXY="$DEPLOY_PROXY"
  export HTTPS_PROXY="$DEPLOY_PROXY"
  export http_proxy="$DEPLOY_PROXY"
  export https_proxy="$DEPLOY_PROXY"
  export NO_PROXY="${NO_PROXY:-127.0.0.1,localhost}"
  export no_proxy="${no_proxy:-127.0.0.1,localhost}"

  # Git 的 http.proxy 配置优先于环境变量，这里在当前脚本进程中覆盖。
  export GIT_CONFIG_COUNT=2
  export GIT_CONFIG_KEY_0="http.proxy"
  export GIT_CONFIG_VALUE_0="$DEPLOY_PROXY"
  export GIT_CONFIG_KEY_1="https.proxy"
  export GIT_CONFIG_VALUE_1="$DEPLOY_PROXY"
  log "使用指定代理：$DEPLOY_PROXY"
fi

command -v git >/dev/null 2>&1 || die "未找到 git"
command -v gh >/dev/null 2>&1 || die "未找到 GitHub CLI（gh）"
command -v curl >/dev/null 2>&1 || die "未找到 curl"

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || die "当前目录不是 Git 仓库"

CURRENT_BRANCH="$(git symbolic-ref --short HEAD 2>/dev/null || true)"
[[ -n "$CURRENT_BRANCH" ]] || die "当前处于 detached HEAD，请先切换到 $BRANCH 分支"
[[ "$CURRENT_BRANCH" == "$BRANCH" ]] || die "当前分支是 $CURRENT_BRANCH，请先执行 git switch $BRANCH"

REMOTE_URL="$(git remote get-url origin 2>/dev/null || true)"
[[ -n "$REMOTE_URL" ]] || die "未配置 origin 远程仓库"

REPO_SLUG="$(
  printf '%s' "$REMOTE_URL" |
    sed -E \
      -e 's#^https?://github\.com/##' \
      -e 's#^git@github\.com:##' \
      -e 's#^ssh://git@github\.com/##' \
      -e 's#\.git$##' \
      -e 's#/$##'
)"
[[ "$REPO_SLUG" == */* ]] || die "无法从 origin 地址识别 GitHub 仓库：$REMOTE_URL"

[[ "$TIMEOUT" =~ ^[0-9]+$ ]] || die "DEPLOY_TIMEOUT 必须是整数"
[[ "$POLL_INTERVAL" =~ ^[0-9]+$ ]] || die "DEPLOY_POLL 必须是整数"

log "检查 GitHub CLI 登录状态"
gh auth status >/dev/null 2>&1 || die "GitHub CLI 尚未登录，请先执行 gh auth login"

log "同步远程分支信息"
git fetch origin "$BRANCH" >/dev/null

if ! git merge-base --is-ancestor "origin/$BRANCH" HEAD; then
  die "本地 $BRANCH 落后于 origin/$BRANCH，请先执行 git pull --rebase origin $BRANCH"
fi

log "暂存工作区变更"
git add -A

if git diff --cached --quiet; then
  log "没有需要提交的变更，将直接部署当前版本"
else
  log "提交变更：$COMMIT_MESSAGE"
  git commit -m "$COMMIT_MESSAGE"
fi

COMMIT_SHA="$(git rev-parse HEAD)"
log "推送 $BRANCH 到 origin（${COMMIT_SHA:0:7}）"
git push origin "$BRANCH"

PAGES_URL="$(
  gh api "repos/$REPO_SLUG/pages" --jq '.html_url' 2>/dev/null
)" || die "无法读取 GitHub Pages 配置，请确认仓库已开启 Pages"
[[ -n "$PAGES_URL" ]] || die "GitHub Pages 地址为空"

log "等待 GitHub Pages 构建：${COMMIT_SHA:0:7}"
DEADLINE=$((SECONDS + TIMEOUT))
BUILD_READY=0

while ((SECONDS < DEADLINE)); do
  BUILD_INFO="$(
    gh api "repos/$REPO_SLUG/pages/builds/latest" \
      --jq '[.status // "", .commit // "", .error.message // ""] | @tsv' \
      2>/dev/null || true
  )"

  if [[ -n "$BUILD_INFO" ]]; then
    IFS=$'\t' read -r BUILD_STATUS BUILD_COMMIT BUILD_ERROR <<<"$BUILD_INFO"

    if [[ -n "$BUILD_ERROR" && "$BUILD_ERROR" != "null" ]]; then
      die "GitHub Pages 构建失败：$BUILD_ERROR"
    fi

    BUILD_STATE="$BUILD_COMMIT:$BUILD_STATUS"
    if [[ "$BUILD_STATE" != "$LAST_BUILD_STATE" ]]; then
      if [[ "$BUILD_COMMIT" == "$COMMIT_SHA" ]]; then
        log "Pages 状态：${BUILD_STATUS:-unknown}"
      else
        log "等待新构建进入队列"
      fi
      LAST_BUILD_STATE="$BUILD_STATE"
    fi

    if [[ "$BUILD_COMMIT" == "$COMMIT_SHA" && "$BUILD_STATUS" == "built" ]]; then
      BUILD_READY=1
      break
    fi
  fi

  sleep "$POLL_INTERVAL"
done

((BUILD_READY == 1)) || die "等待 Pages 构建超时（${TIMEOUT} 秒）"

log "验证线上页面：$PAGES_URL"
HTTP_STATUS="$(
  curl -L -sS -o /dev/null -w '%{http_code}' --max-time 25 "$PAGES_URL" || true
)"
[[ "$HTTP_STATUS" == "200" ]] || die "线上页面访问失败，HTTP 状态：${HTTP_STATUS:-无响应}"

PAGE_HTML="$(curl -L -fsS --max-time 25 "$PAGES_URL")"
if [[ "$PAGE_HTML" != *"app.js"* ]]; then
  die "线上页面返回异常，未找到 app.js 引用"
fi

log "部署成功：$PAGES_URL"
log "当前版本：${COMMIT_SHA:0:7} $(git log -1 --pretty=%s)"

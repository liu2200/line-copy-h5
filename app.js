(() => {
  "use strict";

  const STORAGE_KEY = "line-copy-h5-state-v1";
  const LIBRARY_STORAGE_KEY = "line-copy-h5-script-library-v1";
  const SAMPLE_TEXT = [
    "laurabeth615",
    "pynkbloom",
    "jessiefrizzelll",
    "andrearomanofficial",
    "belleblushed",
  ].join("\n");

  const CATEGORIES = {
    opening: {
      label: "开场话术",
      description: "初次联系与品牌介绍",
    },
    interest: {
      label: "回复感兴趣：进一步推进合作",
      description: "确认意向并推进下一步",
    },
    longterm: {
      label: "长期合作",
      description: "持续共创与深度合作",
    },
  };

  const DEFAULT_SCRIPTS = [
    {
      id: "opening-brand-invitation",
      category: "opening",
      title: "首次联系：品牌合作邀约",
      zh: `Hi！你好呀 😊

我们是一个专注于美妆护肤产品的品牌，目前正在寻找优秀的 TikTok 创作者进行合作。

我们看了你的作品，非常喜欢你的内容风格，觉得我们的产品会很适合你的账号和粉丝！

我们希望邀请你加入我们的达人合作计划：

✨ 免费提供产品样品，无需购买
✨ 提供专业视频脚本和拍摄创意
✨ 发布视频即可获得带货佣金
✨ 表现优秀的创作者有机会获得长期合作及更多推广资源

你只需要专注于创作，我们负责产品和内容策划支持！

不知道你是否有兴趣了解一下？期待和你合作！❤️`,
      en: `Hi there! 😊

We're a beauty and skincare brand currently looking for talented TikTok creators to collaborate with!

We came across your content and really love your style. We think our products could be a great fit for you and your audience!

We'd love to invite you to join our creator collaboration program:

✨ Free product samples, no purchase required
✨ Ready-to-use video scripts and creative ideas
✨ Earn commission from every qualifying sale
✨ Opportunities for long-term partnerships and more promotional support

You focus on creating amazing content, and we'll take care of the product and content support!

Would you be interested in learning more? We'd love to work with you! ❤️`,
      isCustom: false,
    },
    {
      id: "interest-next-step",
      category: "interest",
      title: "感兴趣后：确认方向与推进合作",
      zh: `太棒了！很开心你对这次合作感兴趣 🎉

为了帮你更准确地匹配产品和内容方向，想先了解几个小问题：

1. 你平时更常分享哪一类美妆或护肤内容？
2. 目前账号的主要受众来自哪些地区？
3. 你更倾向于哪种合作形式：短视频种草、直播带货，还是两者结合？

确认方向后，我们会为你定制合作方案，并安排样品寄送。方便的话，也可以把你的收件地区和常用邮箱发给我们，我们会尽快推进下一步 ❤️`,
      en: `That's wonderful! We're really glad you're interested in working with us 🎉

To match you with the right products and content direction, we'd love to learn a little more:

1. What kind of beauty or skincare content do you usually share?
2. Where is most of your audience based?
3. Which collaboration format do you prefer: short-form videos, live shopping, or a mix of both?

Once we confirm the direction, we'll tailor a collaboration plan for you and arrange product samples. If convenient, please also share your shipping region and preferred email so we can move forward quickly ❤️`,
      isCustom: false,
    },
    {
      id: "longterm-creator-partner",
      category: "longterm",
      title: "长期合作：持续共创计划",
      zh: `你的内容风格和粉丝反馈都让我们印象深刻，我们希望把这次合作升级为长期共创伙伴关系 🤝

加入长期合作计划后，你可以获得：

✨ 新品优先体验与定期样品支持
✨ 专属合作佣金与阶段性激励
✨ 重点活动优先邀约和额外推广资源
✨ 一对一内容策划与数据复盘支持

我们相信稳定、真诚的长期合作能让好内容持续产生价值。如果你愿意，我们可以根据你的账号节奏，一起制定接下来的合作计划 ❤️`,
      en: `Your content style and audience response really stood out to us, and we'd love to turn this collaboration into a long-term creative partnership 🤝

As part of our long-term creator program, you'll receive:

✨ Early access to new products and regular sample support
✨ Exclusive collaboration commissions and milestone incentives
✨ Priority invitations to key campaigns and extra promotional support
✨ One-on-one content planning and performance review support

We believe consistent, genuine partnerships help great content create lasting value. If you're interested, we can build the next collaboration plan around your content rhythm ❤️`,
      isCustom: false,
    },
  ];

  const ICONS = {
    copy: `
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="7" y="6.5" width="8.5" height="9.5" rx="2"></rect>
        <path d="M12.5 6.5V5.8A1.8 1.8 0 0 0 10.7 4H6.3a1.8 1.8 0 0 0-1.8 1.8v6.4A1.8 1.8 0 0 0 6.3 14h.7"></path>
      </svg>`,
    check: `
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="m4.8 10.2 3.2 3.2 7.2-7"></path>
      </svg>`,
    spark: `
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="m10 3 1.3 4.1L15.5 8.4l-4.2 1.3L10 13.8 8.7 9.7 4.5 8.4l4.2-1.3L10 3Z"></path>
      </svg>`,
    arrow: `
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4.5 10h11M11.5 6l4 4-4 4"></path>
      </svg>`,
  };

  const elements = {
    sourceText: document.querySelector("#sourceText"),
    lineCount: document.querySelector("#lineCount"),
    pasteBtn: document.querySelector("#pasteBtn"),
    sampleBtn: document.querySelector("#sampleBtn"),
    resetInputBtn: document.querySelector("#resetInputBtn"),
    clearBtn: document.querySelector("#clearBtn"),
    emptySampleBtn: document.querySelector("#emptySampleBtn"),
    progressText: document.querySelector("#progressText"),
    progressBar: document.querySelector("#progressBar"),
    lastBanner: document.querySelector("#lastBanner"),
    lastCopiedText: document.querySelector("#lastCopiedText"),
    tableShell: document.querySelector("#tableShell"),
    itemsBody: document.querySelector("#itemsBody"),
    emptyState: document.querySelector("#emptyState"),
    toast: document.querySelector("#toast"),
    toastText: document.querySelector("#toastText"),
    brandHome: document.querySelector("#brandHome"),
    copyModeBtn: document.querySelector("#copyModeBtn"),
    scriptsModeBtn: document.querySelector("#scriptsModeBtn"),
    copyView: document.querySelector("#copyView"),
    scriptsView: document.querySelector("#scriptsView"),
    navScriptCount: document.querySelector("#navScriptCount"),
    footerHint: document.querySelector("#footerHint"),
    addScriptBtn: document.querySelector("#addScriptBtn"),
    categoryTabs: document.querySelector(".category-tabs"),
    categoryTabButtons: [
      ...document.querySelectorAll(".category-tab"),
    ],
    scriptSearch: document.querySelector("#scriptSearch"),
    clearSearchBtn: document.querySelector("#clearSearchBtn"),
    libraryResultCount: document.querySelector("#libraryResultCount"),
    activeCategoryLabel: document.querySelector("#activeCategoryLabel"),
    scriptGrid: document.querySelector("#scriptGrid"),
    libraryEmpty: document.querySelector("#libraryEmpty"),
    libraryEmptyTitle: document.querySelector("#libraryEmptyTitle"),
    libraryEmptyText: document.querySelector("#libraryEmptyText"),
    libraryEmptyAction: document.querySelector("#libraryEmptyAction"),
    scriptDetailModal: document.querySelector("#scriptDetailModal"),
    detailCategory: document.querySelector("#detailCategory"),
    detailOrigin: document.querySelector("#detailOrigin"),
    detailTitle: document.querySelector("#detailTitle"),
    detailZh: document.querySelector("#detailZh"),
    detailEn: document.querySelector("#detailEn"),
    detailCloseBtn: document.querySelector("#detailCloseBtn"),
    editScriptBtn: document.querySelector("#editScriptBtn"),
    deleteScriptBtn: document.querySelector("#deleteScriptBtn"),
    scriptEditorModal: document.querySelector("#scriptEditorModal"),
    editorKicker: document.querySelector("#editorKicker"),
    editorTitle: document.querySelector("#editorTitle"),
    editorCloseBtn: document.querySelector("#editorCloseBtn"),
    scriptForm: document.querySelector("#scriptForm"),
    scriptTitle: document.querySelector("#scriptTitle"),
    scriptCategory: document.querySelector("#scriptCategory"),
    scriptZh: document.querySelector("#scriptZh"),
    scriptEn: document.querySelector("#scriptEn"),
    zhCharCount: document.querySelector("#zhCharCount"),
    enCharCount: document.querySelector("#enCharCount"),
    scriptFormError: document.querySelector("#scriptFormError"),
    cancelEditorBtn: document.querySelector("#cancelEditorBtn"),
    saveScriptBtn: document.querySelector("#saveScriptBtn"),
  };

  const state = {
    items: [],
    copiedIndexes: new Set(),
    lastCopiedIndex: -1,
    activeView: "copy",
    activeCategory: "all",
    scriptQuery: "",
    scripts: [],
    lastScriptCopy: null,
    openScriptId: null,
    editingScriptId: null,
    lastFocusedElement: null,
  };

  let inputTimer = null;
  let toastTimer = null;
  let copyAnimationTimer = null;
  let deleteConfirmTimer = null;
  let scriptCopyFeedbackTimer = null;

  function parseItems(text) {
    const seen = new Set();
    const items = [];

    text.split(/\r?\n/).forEach((line) => {
      const value = line.trim();
      if (!value || seen.has(value)) return;
      seen.add(value);
      items.push(value);
    });

    return items;
  }

  function arraysEqual(first, second) {
    return (
      first.length === second.length &&
      first.every((item, index) => item === second[index])
    );
  }

  function readSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;

      const saved = JSON.parse(raw);
      if (!saved || typeof saved.text !== "string") return null;

      return saved;
    } catch (error) {
      return null;
    }
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          text: elements.sourceText.value,
          copied: [...state.copiedIndexes],
          lastCopiedIndex: state.lastCopiedIndex,
        }),
      );
    } catch (error) {
      // 本地存储不可用时，页面仍可正常完成拆分与复制。
    }
  }

  function restoreState() {
    const saved = readSavedState();
    if (!saved) return;

    elements.sourceText.value = saved.text;
    state.items = parseItems(saved.text);

    if (Array.isArray(saved.copied)) {
      saved.copied.forEach((index) => {
        if (Number.isInteger(index) && index >= 0 && index < state.items.length) {
          state.copiedIndexes.add(index);
        }
      });
    }

    if (
      Number.isInteger(saved.lastCopiedIndex) &&
      saved.lastCopiedIndex >= 0 &&
      saved.lastCopiedIndex < state.items.length
    ) {
      state.lastCopiedIndex = saved.lastCopiedIndex;
    }
  }

  function createStatusPill(index) {
    const isCurrent = index === state.lastCopiedIndex;
    const isCopied = state.copiedIndexes.has(index);

    const pill = document.createElement("span");
    pill.className = "status-pill";

    if (isCurrent) {
      pill.innerHTML = `${ICONS.check}<span>刚刚复制</span>`;
    } else if (isCopied) {
      pill.innerHTML = `${ICONS.check}<span>已复制</span>`;
    } else {
      pill.innerHTML = `${ICONS.copy}<span>点击复制</span>`;
    }

    return pill;
  }

  function createItemRow(item, index) {
    const isCurrent = index === state.lastCopiedIndex;
    const isCopied = state.copiedIndexes.has(index);

    const row = document.createElement("tr");
    row.className = "item-row";
    row.dataset.index = String(index);
    row.tabIndex = 0;
    row.setAttribute("aria-label", `复制第 ${index + 1} 项：${item}`);
    row.setAttribute("aria-pressed", String(isCopied));

    if (isCopied) row.classList.add("is-copied");
    if (isCurrent) row.classList.add("is-current");

    const indexCell = document.createElement("td");
    indexCell.className = "col-index";
    const indexBadge = document.createElement("span");
    indexBadge.className = "item-index";
    indexBadge.textContent = String(index + 1).padStart(2, "0");
    indexCell.append(indexBadge);

    const textCell = document.createElement("td");
    const text = document.createElement("span");
    text.className = "item-text";
    text.textContent = item;
    textCell.append(text);

    const statusCell = document.createElement("td");
    statusCell.className = "col-status";
    statusCell.append(createStatusPill(index));

    row.append(indexCell, textCell, statusCell);
    return row;
  }

  function render() {
    const total = state.items.length;
    const copiedCount = state.copiedIndexes.size;
    const progress = total === 0 ? 0 : (copiedCount / total) * 100;

    elements.lineCount.textContent = `${total} 项`;
    elements.progressText.textContent = `已复制 ${copiedCount} / ${total}`;
    elements.progressBar.style.width = `${progress}%`;
    elements.clearBtn.hidden = elements.sourceText.value.length === 0;
    elements.tableShell.hidden = total === 0;
    elements.emptyState.hidden = total !== 0;

    const hasCurrent =
      state.lastCopiedIndex >= 0 && state.lastCopiedIndex < total;
    elements.lastBanner.hidden = !hasCurrent;
    if (hasCurrent) {
      elements.lastCopiedText.textContent = state.items[state.lastCopiedIndex];
    }

    const fragment = document.createDocumentFragment();
    state.items.forEach((item, index) => {
      fragment.append(createItemRow(item, index));
    });
    elements.itemsBody.replaceChildren(fragment);
  }

  function syncFromTextarea({ persist = true } = {}) {
    const nextItems = parseItems(elements.sourceText.value);
    const itemsChanged = !arraysEqual(state.items, nextItems);

    state.items = nextItems;
    if (itemsChanged) {
      state.copiedIndexes.clear();
      state.lastCopiedIndex = -1;
    }

    render();
    if (persist) persistState();
  }

  function setSourceText(text, { toastMessage = "" } = {}) {
    elements.sourceText.value = text;
    syncFromTextarea();

    if (toastMessage) {
      showToast(toastMessage);
    }
  }

  function showToast(message, type = "success") {
    window.clearTimeout(toastTimer);
    elements.toastText.textContent = message;
    elements.toast.dataset.type = type;
    elements.toast.classList.add("is-visible");

    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("is-visible");
    }, 2200);
  }

  function fallbackCopy(text) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.setAttribute("aria-hidden", "true");
    helper.style.position = "fixed";
    helper.style.top = "0";
    helper.style.left = "-9999px";
    helper.style.opacity = "0";
    document.body.append(helper);

    const selection = document.getSelection();
    const previousRange =
      selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

    helper.focus({ preventScroll: true });
    helper.select();
    helper.setSelectionRange(0, helper.value.length);

    let succeeded = false;
    try {
      succeeded = document.execCommand("copy");
    } catch (error) {
      succeeded = false;
    }

    helper.remove();
    if (selection) {
      selection.removeAllRanges();
      if (previousRange) selection.addRange(previousRange);
    }

    return succeeded;
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        // 某些浏览器需要权限，失败后继续尝试兼容模式。
      }
    }

    return fallbackCopy(text);
  }

  function cloneDefaultScripts() {
    return DEFAULT_SCRIPTS.map((script) => ({ ...script }));
  }

  function normalizeScripts(value) {
    if (!Array.isArray(value)) return [];

    return value.flatMap((script) => {
      if (
        !script ||
        typeof script.id !== "string" ||
        typeof script.title !== "string" ||
        typeof script.zh !== "string" ||
        typeof script.en !== "string" ||
        !CATEGORIES[script.category]
      ) {
        return [];
      }

      const title = script.title.trim();
      const zh = script.zh.trim();
      const en = script.en.trim();
      if (!title || !zh || !en) return [];

      return [
        {
          id: script.id,
          category: script.category,
          title,
          zh,
          en,
          isCustom: Boolean(script.isCustom),
        },
      ];
    });
  }

  function readSavedLibrary() {
    try {
      const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
      if (!raw) return null;

      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return null;
      return saved;
    } catch (error) {
      return null;
    }
  }

  function persistLibrary() {
    try {
      localStorage.setItem(
        LIBRARY_STORAGE_KEY,
        JSON.stringify({
          scripts: state.scripts,
          lastScriptCopy: state.lastScriptCopy,
          activeView: state.activeView,
        }),
      );
    } catch (error) {
      // 本地存储不可用时，话术库仍在当前页面会话中正常工作。
    }
  }

  function restoreLibrary() {
    const saved = readSavedLibrary();
    if (!saved) {
      state.scripts = cloneDefaultScripts();
      return;
    }

    state.scripts = normalizeScripts(saved.scripts);
    if (saved.activeView === "scripts" || saved.activeView === "copy") {
      state.activeView = saved.activeView;
    }

    const lastCopy = saved.lastScriptCopy;
    if (
      lastCopy &&
      (lastCopy.lang === "zh" ||
        lastCopy.lang === "en" ||
        lastCopy.lang === "both") &&
      state.scripts.some((script) => script.id === lastCopy.id)
    ) {
      state.lastScriptCopy = {
        id: lastCopy.id,
        lang: lastCopy.lang,
      };
    }
  }

  function getCategoryMeta(category) {
    return CATEGORIES[category] || CATEGORIES.opening;
  }

  function getScriptById(id) {
    return state.scripts.find((script) => script.id === id) || null;
  }

  function getCopyTypeLabel(lang) {
    if (lang === "en") return "英文";
    if (lang === "both") return "双语";
    return "中文";
  }

  function formatScriptForCopy(script, lang) {
    if (lang === "zh") return script.zh;
    if (lang === "en") return script.en;
    return `中文：\n${script.zh}\n\nEnglish:\n${script.en}`;
  }

  function createCategoryPill(category) {
    const pill = document.createElement("span");
    pill.className = "category-pill";
    pill.dataset.category = category;
    pill.textContent = getCategoryMeta(category).label;
    return pill;
  }

  function getVisibleScripts() {
    const query = state.scriptQuery.trim().toLocaleLowerCase();

    return state.scripts.filter((script) => {
      const matchesCategory =
        state.activeCategory === "all" ||
        script.category === state.activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const searchable = [
        script.title,
        script.zh,
        script.en,
        getCategoryMeta(script.category).label,
      ]
        .join("\n")
        .toLocaleLowerCase();
      return searchable.includes(query);
    });
  }

  function createScriptPreview(label, text, modifier = "") {
    const preview = document.createElement("div");
    preview.className = `script-preview${modifier ? ` script-preview--${modifier}` : ""}`;

    const language = document.createElement("span");
    language.className = "preview-lang";
    language.textContent = label;

    const content = document.createElement("p");
    content.textContent = text;

    preview.append(language, content);
    return preview;
  }

  function createScriptCard(script) {
    const card = document.createElement("article");
    card.className = "script-card";
    card.dataset.scriptId = script.id;
    card.tabIndex = 0;
    card.setAttribute("aria-label", `查看话术：${script.title}`);

    const isCurrent = state.lastScriptCopy?.id === script.id;
    if (isCurrent) card.classList.add("is-current");

    const head = document.createElement("div");
    head.className = "script-card-head";
    head.append(createCategoryPill(script.category));

    if (isCurrent) {
      const copiedBadge = document.createElement("span");
      copiedBadge.className = "script-state-badge";
      copiedBadge.innerHTML = `${ICONS.check}<span>刚刚复制 · ${getCopyTypeLabel(
        state.lastScriptCopy.lang,
      )}</span>`;
      head.append(copiedBadge);
    } else {
      const originBadge = document.createElement("span");
      originBadge.className = "origin-badge";
      originBadge.textContent = script.isCustom ? "自定义" : "内置示例";
      head.append(originBadge);
    }

    const title = document.createElement("h3");
    title.textContent = script.title;

    const previews = document.createElement("div");
    previews.className = "script-previews";
    previews.append(
      createScriptPreview("中文", script.zh),
      createScriptPreview("ENGLISH", script.en, "en"),
    );

    const footer = document.createElement("footer");
    footer.className = "script-card-footer";

    const viewButton = document.createElement("button");
    viewButton.className = "view-script-btn";
    viewButton.type = "button";
    viewButton.dataset.action = "view";
    viewButton.innerHTML = `<span>查看完整话术</span>${ICONS.arrow}`;

    const quickCopy = document.createElement("div");
    quickCopy.className = "script-quick-copy";

    const copyZh = document.createElement("button");
    copyZh.className = "copy-chip";
    copyZh.type = "button";
    copyZh.dataset.action = "copy-zh";
    copyZh.innerHTML = `${ICONS.copy}<span>复制中文</span>`;

    const copyEn = document.createElement("button");
    copyEn.className = "copy-chip copy-chip--en";
    copyEn.type = "button";
    copyEn.dataset.action = "copy-en";
    copyEn.innerHTML = `${ICONS.copy}<span>复制英文</span>`;

    quickCopy.append(copyZh, copyEn);
    footer.append(viewButton, quickCopy);
    card.append(head, title, previews, footer);
    return card;
  }

  function renderScripts() {
    const counts = {
      all: state.scripts.length,
      opening: 0,
      interest: 0,
      longterm: 0,
    };
    state.scripts.forEach((script) => {
      counts[script.category] += 1;
    });

    elements.navScriptCount.textContent = String(counts.all);
    Object.entries(counts).forEach(([category, count]) => {
      const counter = document.querySelector(`#count-${category}`);
      if (counter) counter.textContent = String(count);
    });

    if (
      state.activeCategory !== "all" &&
      !CATEGORIES[state.activeCategory]
    ) {
      state.activeCategory = "all";
    }

    elements.categoryTabButtons.forEach((button) => {
      const isActive = button.dataset.category === state.activeCategory;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    const visibleScripts = getVisibleScripts();
    const query = state.scriptQuery.trim();
    const categoryLabel =
      state.activeCategory === "all"
        ? "全部话术"
        : getCategoryMeta(state.activeCategory).label;

    elements.activeCategoryLabel.textContent = categoryLabel;
    elements.libraryResultCount.textContent = query
      ? `找到 ${visibleScripts.length} 条话术`
      : `共 ${visibleScripts.length} 条话术`;
    elements.clearSearchBtn.hidden = elements.scriptSearch.value.length === 0;

    const fragment = document.createDocumentFragment();
    visibleScripts.forEach((script) => {
      fragment.append(createScriptCard(script));
    });
    elements.scriptGrid.replaceChildren(fragment);

    const isEmpty = visibleScripts.length === 0;
    elements.libraryEmpty.hidden = !isEmpty;
    if (isEmpty) {
      const libraryHasScripts = state.scripts.length > 0;
      elements.libraryEmptyTitle.textContent = libraryHasScripts
        ? "没有找到匹配的话术"
        : "还没有话术";
      elements.libraryEmptyText.textContent = libraryHasScripts
        ? "换个关键词，或清除当前分类和搜索条件后再试试。"
        : "新增第一条中英双语话术，建立你的沟通素材库。";
      elements.libraryEmptyAction.textContent = libraryHasScripts
        ? "清除筛选"
        : "新增话术";
    }
  }

  function setActiveView(view, { persist = true, scroll = true } = {}) {
    const nextView = view === "scripts" ? "scripts" : "copy";
    state.activeView = nextView;

    elements.copyView.hidden = nextView !== "copy";
    elements.scriptsView.hidden = nextView !== "scripts";
    elements.copyModeBtn.classList.toggle("is-active", nextView === "copy");
    elements.scriptsModeBtn.classList.toggle("is-active", nextView === "scripts");

    if (nextView === "copy") {
      elements.copyModeBtn.setAttribute("aria-current", "page");
      elements.scriptsModeBtn.removeAttribute("aria-current");
      elements.footerHint.textContent = "点击任意一行即可复制";
      document.title = "逐行复制 · 点一下，就复制";
    } else {
      elements.scriptsModeBtn.setAttribute("aria-current", "page");
      elements.copyModeBtn.removeAttribute("aria-current");
      elements.footerHint.textContent = "点击按钮复制中文、英文或双语话术";
      document.title = "中英双语话术库 · 逐行工作台";
      renderScripts();
    }

    if (persist) persistLibrary();
    if (scroll) {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  }

  function prepareModalFocus() {
    const modalAlreadyOpen =
      !elements.scriptDetailModal.hidden ||
      !elements.scriptEditorModal.hidden;
    if (!modalAlreadyOpen) {
      state.lastFocusedElement =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    }
    document.body.classList.add("modal-open");
  }

  function resetDeleteButton() {
    window.clearTimeout(deleteConfirmTimer);
    elements.deleteScriptBtn.classList.remove("is-confirming");
    const label = elements.deleteScriptBtn.querySelector("span");
    if (label) label.textContent = "删除";
  }

  function clearDetailCopyFeedback() {
    window.clearTimeout(scriptCopyFeedbackTimer);
    document
      .querySelectorAll("[data-copy-detail].is-copied")
      .forEach((button) => {
        button.classList.remove("is-copied");
        const label = button.querySelector("span");
        if (label?.dataset.originalText) {
          label.textContent = label.dataset.originalText;
        }
      });
  }

  function openDetail(id, { preserveFocus = false } = {}) {
    const script = getScriptById(id);
    if (!script) return;

    if (preserveFocus) {
      document.body.classList.add("modal-open");
    } else {
      prepareModalFocus();
    }

    clearDetailCopyFeedback();
    resetDeleteButton();
    state.openScriptId = id;

    elements.detailCategory.dataset.category = script.category;
    elements.detailCategory.textContent = getCategoryMeta(script.category).label;
    elements.detailOrigin.textContent = script.isCustom ? "自定义话术" : "内置示例";
    elements.detailTitle.textContent = script.title;
    elements.detailZh.textContent = script.zh;
    elements.detailEn.textContent = script.en;

    elements.scriptEditorModal.hidden = true;
    elements.scriptDetailModal.hidden = false;
    window.requestAnimationFrame(() => {
      elements.detailCloseBtn.focus({ preventScroll: true });
    });
  }

  function closeAllModals({ restoreFocus = true } = {}) {
    clearDetailCopyFeedback();
    resetDeleteButton();
    elements.scriptDetailModal.hidden = true;
    elements.scriptEditorModal.hidden = true;
    document.body.classList.remove("modal-open");
    state.openScriptId = null;
    state.editingScriptId = null;

    if (
      restoreFocus &&
      state.lastFocusedElement &&
      state.lastFocusedElement.isConnected
    ) {
      state.lastFocusedElement.focus({ preventScroll: true });
    }
    state.lastFocusedElement = null;
  }

  function updateEditorCounts() {
    elements.zhCharCount.textContent = `${elements.scriptZh.value.length} 字`;
    elements.enCharCount.textContent = `${elements.scriptEn.value.length} chars`;
  }

  function hideFormError() {
    elements.scriptFormError.hidden = true;
    elements.scriptFormError.textContent = "";
  }

  function showFormError(message, field) {
    elements.scriptFormError.textContent = message;
    elements.scriptFormError.hidden = false;
    if (field) field.focus({ preventScroll: false });
  }

  function openEditor(id = null, { preserveFocus = false } = {}) {
    const script = id ? getScriptById(id) : null;
    if (id && !script) return;

    if (preserveFocus) {
      document.body.classList.add("modal-open");
    } else {
      prepareModalFocus();
    }

    clearDetailCopyFeedback();
    hideFormError();
    state.editingScriptId = script?.id || null;

    elements.editorKicker.textContent = script ? "EDIT SCRIPT" : "NEW SCRIPT";
    elements.editorTitle.textContent = script ? "编辑话术" : "新增话术";
    elements.scriptTitle.value = script?.title || "";
    elements.scriptCategory.value = script?.category || "opening";
    elements.scriptZh.value = script?.zh || "";
    elements.scriptEn.value = script?.en || "";
    const saveLabel = elements.saveScriptBtn.querySelector("span");
    if (saveLabel) {
      saveLabel.textContent = script ? "保存修改" : "保存话术";
    }
    updateEditorCounts();

    elements.scriptDetailModal.hidden = true;
    elements.scriptEditorModal.hidden = false;
    window.requestAnimationFrame(() => {
      elements.scriptTitle.focus({ preventScroll: true });
    });
  }

  function closeEditor({ returnToDetail = true } = {}) {
    const editingId = state.editingScriptId;
    hideFormError();
    elements.scriptEditorModal.hidden = true;
    state.editingScriptId = null;

    if (returnToDetail && editingId && getScriptById(editingId)) {
      openDetail(editingId, { preserveFocus: true });
    } else {
      closeAllModals();
    }
  }

  function flashDetailCopyFeedback(lang) {
    clearDetailCopyFeedback();

    document
      .querySelectorAll(`[data-copy-detail="${lang}"]`)
      .forEach((button) => {
        button.classList.add("is-copied");
        const label = button.querySelector("span");
        if (label) {
          label.dataset.originalText = label.textContent;
          label.textContent = "已复制";
        }
      });

    scriptCopyFeedbackTimer = window.setTimeout(() => {
      clearDetailCopyFeedback();
    }, 1700);
  }

  async function handleScriptCopy(id, lang) {
    const script = getScriptById(id);
    if (!script) return;

    const succeeded = await copyToClipboard(formatScriptForCopy(script, lang));
    if (!succeeded) {
      showToast("复制失败，请打开全文后长按手动复制", "error");
      return;
    }

    state.lastScriptCopy = { id, lang };
    persistLibrary();
    renderScripts();
    if (
      !elements.scriptDetailModal.hidden &&
      state.openScriptId === id
    ) {
      flashDetailCopyFeedback(lang);
    }
    showToast(`已复制${getCopyTypeLabel(lang)}：${script.title}`);
  }

  function handleScriptFormSubmit(event) {
    event.preventDefault();
    hideFormError();

    const title = elements.scriptTitle.value.trim();
    const category = elements.scriptCategory.value;
    const zh = elements.scriptZh.value.trim();
    const en = elements.scriptEn.value.trim();

    if (!title) {
      showFormError("请填写话术标题。", elements.scriptTitle);
      return;
    }
    if (!CATEGORIES[category]) {
      showFormError("请选择一个话术分类。", elements.scriptCategory);
      return;
    }
    if (!zh) {
      showFormError("请填写中文话术内容。", elements.scriptZh);
      return;
    }
    if (!en) {
      showFormError("Please enter the English version.", elements.scriptEn);
      return;
    }

    const editingId = state.editingScriptId;
    let targetId = editingId;

    if (editingId) {
      const index = state.scripts.findIndex((script) => script.id === editingId);
      if (index >= 0) {
        state.scripts[index] = {
          ...state.scripts[index],
          title,
          category,
          zh,
          en,
          isCustom: true,
        };
      }
    } else {
      targetId = `custom-${Date.now().toString(36)}-${Math.random()
        .toString(36)
        .slice(2, 7)}`;
      state.scripts.unshift({
        id: targetId,
        title,
        category,
        zh,
        en,
        isCustom: true,
      });
    }

    state.activeCategory = "all";
    state.scriptQuery = "";
    elements.scriptSearch.value = "";
    persistLibrary();
    renderScripts();

    elements.scriptEditorModal.hidden = true;
    state.editingScriptId = null;
    openDetail(targetId, { preserveFocus: true });
    showToast(editingId ? "话术已更新" : "新话术已保存");
  }

  function handleDeleteScript() {
    if (!state.openScriptId) return;
    const script = getScriptById(state.openScriptId);
    if (!script) return;

    if (!elements.deleteScriptBtn.classList.contains("is-confirming")) {
      elements.deleteScriptBtn.classList.add("is-confirming");
      const label = elements.deleteScriptBtn.querySelector("span");
      if (label) label.textContent = "确认删除";
      window.clearTimeout(deleteConfirmTimer);
      deleteConfirmTimer = window.setTimeout(resetDeleteButton, 3200);
      return;
    }

    const deletedTitle = script.title;
    state.scripts = state.scripts.filter((item) => item.id !== script.id);
    if (state.lastScriptCopy?.id === script.id) {
      state.lastScriptCopy = null;
    }

    persistLibrary();
    closeAllModals({ restoreFocus: false });
    renderScripts();
    showToast(`已删除：${deletedTitle}`);
  }

  async function handleRowCopy(index) {
    const item = state.items[index];
    if (item === undefined) return;

    const succeeded = await copyToClipboard(item);
    if (!succeeded) {
      showToast("复制失败，请长按内容手动复制", "error");
      return;
    }

    state.copiedIndexes.add(index);
    state.lastCopiedIndex = index;
    persistState();
    render();

    const copiedRow = elements.itemsBody.querySelector(
      `.item-row[data-index="${index}"]`,
    );
    if (copiedRow) {
      copiedRow.classList.add("just-copied");
      window.clearTimeout(copyAnimationTimer);
      copyAnimationTimer = window.setTimeout(() => {
        copiedRow.classList.remove("just-copied");
      }, 420);
      copiedRow.focus({ preventScroll: true });
    }

    showToast(`已复制：${item}`);
  }

  async function handlePasteFromClipboard() {
    if (!navigator.clipboard || typeof navigator.clipboard.readText !== "function") {
      elements.sourceText.focus();
      showToast("无法读取剪贴板，请长按输入框手动粘贴", "error");
      return;
    }

    try {
      const clipboardText = await navigator.clipboard.readText();
      if (!clipboardText.trim()) {
        elements.sourceText.focus();
        showToast("剪贴板里没有可用的文本", "error");
        return;
      }

      setSourceText(clipboardText.trim(), { toastMessage: "已从剪贴板读取文本" });
    } catch (error) {
      elements.sourceText.focus();
      showToast("无法读取剪贴板，请长按输入框手动粘贴", "error");
    }
  }

  function fillSample() {
    setSourceText(SAMPLE_TEXT, { toastMessage: `已填入 ${parseItems(SAMPLE_TEXT).length} 项示例` });
    elements.sourceText.blur();
  }

  function clearAll() {
    window.clearTimeout(inputTimer);
    setSourceText("", { toastMessage: "已清空文本" });
    elements.sourceText.focus();
  }

  elements.sourceText.addEventListener("input", () => {
    elements.clearBtn.hidden = elements.sourceText.value.length === 0;
    window.clearTimeout(inputTimer);
    inputTimer = window.setTimeout(() => syncFromTextarea(), 100);
  });

  elements.sourceText.addEventListener("paste", () => {
    window.clearTimeout(inputTimer);
    window.setTimeout(() => syncFromTextarea(), 0);
  });

  elements.pasteBtn.addEventListener("click", handlePasteFromClipboard);
  elements.sampleBtn.addEventListener("click", fillSample);
  elements.emptySampleBtn.addEventListener("click", fillSample);
  elements.clearBtn.addEventListener("click", clearAll);
  elements.resetInputBtn.addEventListener("click", clearAll);

  elements.itemsBody.addEventListener("click", (event) => {
    const row = event.target.closest(".item-row");
    if (!row) return;
    handleRowCopy(Number(row.dataset.index));
  });

  elements.itemsBody.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;

    const row = event.target.closest(".item-row");
    if (!row) return;

    event.preventDefault();
    handleRowCopy(Number(row.dataset.index));
  });

  elements.brandHome.addEventListener("click", (event) => {
    event.preventDefault();
    setActiveView("copy");
  });
  elements.copyModeBtn.addEventListener("click", () => setActiveView("copy"));
  elements.scriptsModeBtn.addEventListener("click", () => setActiveView("scripts"));

  elements.categoryTabs.addEventListener("click", (event) => {
    const button = event.target.closest(".category-tab");
    if (!button) return;
    state.activeCategory = button.dataset.category;
    renderScripts();
  });

  elements.scriptSearch.addEventListener("input", () => {
    state.scriptQuery = elements.scriptSearch.value;
    renderScripts();
  });

  elements.clearSearchBtn.addEventListener("click", () => {
    state.scriptQuery = "";
    elements.scriptSearch.value = "";
    renderScripts();
    elements.scriptSearch.focus();
  });

  elements.addScriptBtn.addEventListener("click", () => openEditor());

  elements.libraryEmptyAction.addEventListener("click", () => {
    if (state.scripts.length === 0) {
      openEditor();
      return;
    }
    state.activeCategory = "all";
    state.scriptQuery = "";
    elements.scriptSearch.value = "";
    renderScripts();
  });

  elements.scriptGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".script-card");
    if (!card) return;

    const actionButton = event.target.closest("[data-action]");
    if (actionButton) {
      if (actionButton.dataset.action === "view") {
        openDetail(card.dataset.scriptId);
      } else if (actionButton.dataset.action === "copy-zh") {
        handleScriptCopy(card.dataset.scriptId, "zh");
      } else if (actionButton.dataset.action === "copy-en") {
        handleScriptCopy(card.dataset.scriptId, "en");
      }
      return;
    }

    openDetail(card.dataset.scriptId);
  });

  elements.scriptGrid.addEventListener("keydown", (event) => {
    if (event.target.closest("button")) return;
    if (event.key !== "Enter" && event.key !== " ") return;

    const card = event.target.closest(".script-card");
    if (!card) return;

    event.preventDefault();
    openDetail(card.dataset.scriptId);
  });

  elements.detailCloseBtn.addEventListener("click", () => closeAllModals());
  elements.scriptDetailModal.addEventListener("click", (event) => {
    const backdrop = event.target.closest('[data-close-modal="detail"]');
    if (backdrop) {
      closeAllModals();
      return;
    }

    const copyButton = event.target.closest("[data-copy-detail]");
    if (copyButton && state.openScriptId) {
      handleScriptCopy(state.openScriptId, copyButton.dataset.copyDetail);
    }
  });

  elements.editScriptBtn.addEventListener("click", () => {
    if (state.openScriptId) {
      openEditor(state.openScriptId, { preserveFocus: true });
    }
  });
  elements.deleteScriptBtn.addEventListener("click", handleDeleteScript);

  elements.editorCloseBtn.addEventListener("click", () => closeEditor());
  elements.cancelEditorBtn.addEventListener("click", () => closeEditor());
  elements.scriptEditorModal.addEventListener("click", (event) => {
    const backdrop = event.target.closest('[data-close-modal="editor"]');
    if (backdrop) closeEditor();
  });

  elements.scriptForm.addEventListener("submit", handleScriptFormSubmit);
  elements.scriptForm.addEventListener("input", () => {
    hideFormError();
    updateEditorCounts();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!elements.scriptEditorModal.hidden) {
      closeEditor();
    } else if (!elements.scriptDetailModal.hidden) {
      closeAllModals();
    }
  });

  restoreState();
  restoreLibrary();
  render();
  renderScripts();
  setActiveView(state.activeView, { persist: false, scroll: false });
})();

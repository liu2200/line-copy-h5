(() => {
  "use strict";

  const STORAGE_KEY = "line-copy-h5-state-v1";
  const SAMPLE_TEXT = [
    "laurabeth615",
    "pynkbloom",
    "jessiefrizzelll",
    "andrearomanofficial",
    "belleblushed",
  ].join("\n");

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
  };

  const state = {
    items: [],
    copiedIndexes: new Set(),
    lastCopiedIndex: -1,
  };

  let inputTimer = null;
  let toastTimer = null;
  let copyAnimationTimer = null;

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

  restoreState();
  render();
})();

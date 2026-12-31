(() => {
  "use strict";
  function safeGet(key) {
    try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(value) ? value.map(Boolean) : []; }
    catch { return []; }
  }
  function safeSet(key, values) { try { localStorage.setItem(key, JSON.stringify(values)); } catch {} }
  document.querySelectorAll("[data-checklist]").forEach(panel => {
    const key = "zasmia-methods-v1-" + panel.dataset.checklist;
    const boxes = [...panel.querySelectorAll("[data-item]")];
    const saved = safeGet(key);
    boxes.forEach((box, i) => { box.checked = Boolean(saved[i]); });
    function refresh(save = true) {
      const state = boxes.map(box => box.checked);
      const count = state.filter(Boolean).length;
      panel.querySelector("[data-progress]").textContent = count + " / " + boxes.length + " 项";
      panel.querySelector("[data-progress-bar]").style.width = (boxes.length ? count / boxes.length * 100 : 0) + "%";
      if (save) safeSet(key, state);
    }
    boxes.forEach(box => box.addEventListener("change", () => refresh()));
    panel.querySelector("[data-reset]").addEventListener("click", () => { boxes.forEach(box => { box.checked = false; }); refresh(); });
    refresh(false);
  });
  document.querySelectorAll("[data-print]").forEach(button => button.addEventListener("click", () => window.print()));
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const template = button.closest(".template");
      const output = template.querySelector("[data-template]").textContent;
      const status = template.querySelector(".copy-status");
      let done = false;
      try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(output); done = true; } } catch {}
      if (!done) {
        const field = document.createElement("textarea");
        field.value = output;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        try { done = document.execCommand("copy"); } catch {}
        field.remove();
        button.focus();
      }
      status.textContent = done ? "已复制到剪贴板" : "复制不可用，请手动选中文本或下载 Markdown。";
    });
  });
})();
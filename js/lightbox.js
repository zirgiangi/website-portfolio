/* =========================================================
   lightbox.js · galleria a tutto schermo
   ZRN.lightbox.open(images, index)
   images: [{ src, w, h, alt: { it, en } }]
   Frecce, tasti ← → ed ESC, swipe su mobile, contatore "3 / 8"
   ========================================================= */
(function () {
  "use strict";
  const { t, tx } = window.ZRN;
  const ICON = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
  };

  let root, img, count, caption, btnPrev, btnNext, btnClose;
  let list = [], index = 0, lastFocus = null;

  function build() {
    root = document.createElement("div");
    root.className = "lb";
    root.hidden = true;
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.innerHTML = `
      <div class="lb__top">
        <span class="lb__count" aria-live="polite"></span>
        <button class="icon-btn lb__close" type="button">${ICON.close}</button>
      </div>
      <div class="lb__stage">
        <img alt="" decoding="async">
        <button class="icon-btn lb__nav lb__prev" type="button">${ICON.prev}</button>
        <button class="icon-btn lb__nav lb__next" type="button">${ICON.next}</button>
      </div>
      <p class="lb__caption"></p>`;
    document.body.appendChild(root);
    img = root.querySelector("img");
    count = root.querySelector(".lb__count");
    caption = root.querySelector(".lb__caption");
    btnPrev = root.querySelector(".lb__prev");
    btnNext = root.querySelector(".lb__next");
    btnClose = root.querySelector(".lb__close");

    btnPrev.addEventListener("click", () => step(-1));
    btnNext.addEventListener("click", () => step(1));
    btnClose.addEventListener("click", close);
    root.addEventListener("click", (e) => { if (e.target === root || e.target.classList.contains("lb__stage")) close(); });
    root.addEventListener("keydown", onKey);

    // swipe: trascino orizzontale di almeno 50 px
    let x0 = null, y0 = null;
    root.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { x0 = e.clientX; y0 = e.clientY; } });
    root.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    });
    root.addEventListener("pointercancel", () => { x0 = null; });

    window.ZRN.onLang(() => { if (!root.hidden) { labels(); render(0, false); } });
  }

  function labels() {
    root.setAttribute("aria-label", t("lb.label"));
    btnClose.setAttribute("aria-label", t("lb.close"));
    btnPrev.setAttribute("aria-label", t("lb.prev"));
    btnNext.setAttribute("aria-label", t("lb.next"));
  }

  function onKey(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "Tab") {
      // il focus resta dentro la lightbox
      const f = [...root.querySelectorAll("button")].filter((b) => !b.hidden);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function render(dir, animate = true) {
    const item = list[index];
    const swap = () => {
      img.src = item.src;
      img.width = item.w; img.height = item.h;
      img.alt = tx(item.alt);
      caption.textContent = tx(item.alt);
      count.textContent = `${index + 1} / ${list.length}`;
      img.classList.remove("is-swap");
    };
    const many = list.length > 1;
    btnPrev.hidden = btnNext.hidden = !many;
    if (!animate || window.ZRN.reduceMotion.matches) { swap(); return; }
    img.style.setProperty("--dir", `${dir * -24}px`);
    img.classList.add("is-swap");
    setTimeout(swap, 140);
    // precarico le vicine
    [index + 1, index - 1].forEach((i) => { const n = list[(i + list.length) % list.length]; if (n) new Image().src = n.src; });
  }

  function step(dir) {
    if (list.length < 2) return;
    index = (index + dir + list.length) % list.length;
    render(dir);
  }

  function open(images, start = 0) {
    if (!root) build();
    list = images; index = start;
    lastFocus = document.activeElement;
    labels();
    render(0, false);
    root.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => root.classList.add("is-open"));
    btnClose.focus();
  }

  function close() {
    root.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => { root.hidden = true; }, window.ZRN.reduceMotion.matches ? 0 : 250);
    if (lastFocus) lastFocus.focus();
  }

  window.ZRN.lightbox = { open, close };
})();

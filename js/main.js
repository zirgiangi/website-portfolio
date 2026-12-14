/* =========================================================
   main.js · cose comuni a tutte le pagine
   - lingua (IT/EN) con dissolvenza, salvata in localStorage
   - barra di avanzamento, entrate allo scroll, sezione attiva
   - menu mobile, copia email + toast, scorciatoie da tastiera
   - transizione tra le pagine
   ========================================================= */
(function () {
  "use strict";

  const doc = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const EMAIL = "zironidesign@gmail.com";
  const LANGS = ["it", "en"];

  /* ---------- Lingua ---------- */
  // la lingua iniziale la sceglie lo script nel <head>; qui la leggiamo
  let lang = LANGS.includes(doc.lang) ? doc.lang : "it";
  const listeners = [];
  const bound = new Set(); // elementi con testi dinamici { el, obj, attr }

  /** Testo dell'interfaccia, con segnaposto {nome} */
  function t(key, vars) {
    let s = (I18N[lang] && I18N[lang][key]) ?? I18N.it[key] ?? key;
    if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  /** Testo da un oggetto { it, en } */
  function tx(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] ?? obj.it ?? "";
  }
  /** Collega un elemento a un testo { it, en }: si aggiorna al cambio lingua */
  function bind(el, obj, attr) {
    bound.add({ el, obj, attr });
    setText(el, tx(obj), attr);
    return el;
  }
  function setText(el, value, attr) {
    if (!attr) el.textContent = value;
    else if (attr === "html") el.innerHTML = value;
    else el.setAttribute(attr, value);
  }

  function applyStatic(root) {
    (root || document).querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    (root || document).querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    (root || document).querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
  }

  function applyAll() {
    doc.lang = lang;
    applyStatic();
    bound.forEach((b) => { if (!b.el.isConnected) bound.delete(b); else setText(b.el, tx(b.obj), b.attr); });
    // title e description: la pagina progetto può impostarli lei
    if (!document.body.dataset.ownMeta) {
      document.title = t("meta.title");
      setMeta("description", t("meta.description"));
    }
    setMeta("og:locale", lang === "it" ? "it_IT" : "en_US", "property");
    // selettore
    document.querySelectorAll(".lang").forEach((sw) => {
      sw.dataset.lang = lang;
      sw.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    });
    listeners.forEach((fn) => fn(lang));
  }

  function setMeta(name, value, attr = "name") {
    const m = document.querySelector(`meta[${attr}="${name}"]`);
    if (m) m.setAttribute("content", value);
  }

  function setLang(next, opts = {}) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem("lang", lang); } catch (e) { /* storage bloccato: pazienza */ }
    if (reduceMotion.matches || opts.instant) { applyAll(); return; }
    // dissolvenza: spengo, cambio, riaccendo (niente ricarica)
    doc.classList.add("lang-fade");
    setTimeout(() => { applyAll(); requestAnimationFrame(() => doc.classList.remove("lang-fade")); }, 170);
  }

  /* ---------- Toast ---------- */
  let toastEl, toastTimer;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2200);
  }

  /* ---------- Copia email ---------- */
  async function copyEmail() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch (e) {
      // riserva per browser vecchi o pagine non sicure
      const ta = document.createElement("textarea");
      ta.value = EMAIL; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      ta.remove();
    }
    toast(ok ? t("contact.copied") : t("contact.copyFail"));
  }

  /* ---------- Barra di avanzamento ---------- */
  function initProgress() {
    const bar = document.querySelector(".progress");
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const max = doc.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Entrate allo scroll ---------- */
  let revealObserver;
  function observeReveal(root) {
    const els = (root || document).querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("is-in"); revealObserver.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Sezione attiva nella navigazione ---------- */
  function initActiveNav() {
    const links = [...document.querySelectorAll('.nav__links a[href*="#"]')];
    const map = new Map();
    links.forEach((a) => {
      const id = a.getAttribute("href").split("#")[1];
      const sec = id && document.getElementById(id);
      if (sec) map.set(sec, a);
    });
    if (!map.size || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.removeAttribute("aria-current"));
          map.get(e.target).setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, sec) => io.observe(sec));
  }

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    const nav = document.querySelector(".nav");
    const btn = nav && nav.querySelector(".nav__menu");
    if (!btn) return;
    const close = () => { nav.dataset.open = "false"; btn.setAttribute("aria-expanded", "false"); };
    btn.addEventListener("click", () => {
      const open = nav.dataset.open !== "true";
      nav.dataset.open = String(open);
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll(".nav__links a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.dataset.open === "true") { close(); btn.focus(); } });
    document.addEventListener("click", (e) => { if (!nav.contains(e.target)) close(); });
  }

  /* ---------- Scorciatoie da tastiera ---------- */
  const keyHandlers = []; // le pagine possono aggiungere i loro (es. frecce tra i progetti)
  function onKey(fn) { keyHandlers.push(fn); }

  function isTyping(e) {
    const el = e.target;
    // campi di testo, slider e zone che usano già le frecce (timeline, selettori)
    return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || !!el.closest?.("[data-own-arrows]"));
  }
  function initKeys() {
    document.addEventListener("keydown", (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || isTyping(e)) return;
      if (document.querySelector(".lb.is-open")) return; // la lightbox gestisce i suoi tasti
      if (e.key === "l" || e.key === "L") { setLang(lang === "it" ? "en" : "it"); e.preventDefault(); return; }
      for (const fn of keyHandlers) if (fn(e) === true) { e.preventDefault(); return; }
    });
  }

  /* piccolo suggerimento sulle scorciatoie, una volta sola, solo con mouse e tastiera */
  function initKbdHint() {
    let seen = false;
    try { seen = localStorage.getItem("kbdHint") === "1"; } catch (e) { seen = true; }
    if (seen || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setTimeout(() => {
      const box = document.createElement("div");
      box.className = "kbd-hint";
      box.setAttribute("role", "note");
      const p = document.createElement("p");
      const b = document.createElement("button");
      b.type = "button";
      const fill = () => { p.innerHTML = t("kbd.hint"); b.textContent = t("kbd.close"); };
      fill(); listeners.push(fill);
      box.append(p, b);
      document.body.appendChild(box);
      requestAnimationFrame(() => box.classList.add("is-on"));
      const dismiss = () => {
        box.classList.remove("is-on");
        try { localStorage.setItem("kbdHint", "1"); } catch (e) { /* niente */ }
        setTimeout(() => box.remove(), 400);
      };
      b.addEventListener("click", dismiss);
      setTimeout(dismiss, 12000);
    }, 3500);
  }

  /* ---------- Transizione tra le pagine ---------- */
  // Se il browser supporta le View Transitions tra documenti, ci pensa il CSS (@view-transition).
  // Altrimenti: dissolvenza in uscita prima di cambiare pagina e in entrata al caricamento.
  const nativeVT = "CSSViewTransitionRule" in window;
  function go(url) {
    if (nativeVT || reduceMotion.matches) { location.href = url; return; }
    doc.classList.add("page-leaving");
    setTimeout(() => { location.href = url; }, 220);
  }
  function initPageTransitions() {
    if (nativeVT || reduceMotion.matches) return;
    doc.classList.add("page-enter");
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
      e.preventDefault();
      go(url.href);
    });
    // tornando indietro dalla cache del browser, la pagina deve essere visibile
    window.addEventListener("pageshow", (e) => { if (e.persisted) doc.classList.remove("page-leaving"); });
  }

  /* ---------- Gruppo di scelte (role="radiogroup"): frecce, Home, Fine ---------- */
  function radioKeys(group) {
    group.dataset.ownArrows = "";
    group.addEventListener("keydown", (e) => {
      const items = [...group.querySelectorAll('[role="radio"]')];
      const i = items.indexOf(document.activeElement);
      if (i < 0) return;
      let n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % items.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + items.length) % items.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = items.length - 1;
      if (n === null) return;
      e.preventDefault();
      items[n].focus();
      items[n].click();
    });
    // un solo elemento raggiungibile con Tab: quello scelto
    const sync = () => group.querySelectorAll('[role="radio"]').forEach((b) => { b.tabIndex = b.getAttribute("aria-checked") === "true" ? 0 : -1; });
    new MutationObserver(sync).observe(group, { subtree: true, attributes: true, attributeFilter: ["aria-checked"] });
    sync();
  }

  /* ---------- Avvio ---------- */
  function init() {
    document.body.classList.remove("no-js");
    applyAll();
    doc.classList.remove("i18n-pending");

    document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    document.querySelectorAll("[data-copy-email]").forEach((b) => b.addEventListener("click", copyEmail));

    initProgress();
    initActiveNav();
    initMenu();
    initKeys();
    initKbdHint();
    initPageTransitions();
    observeReveal();
  }

  // API usata dagli altri script
  window.ZRN = {
    get lang() { return lang; },
    t, tx, bind, setLang, toast, onKey, go, observeReveal, applyStatic, radioKeys,
    onLang(fn) { listeners.push(fn); },
    reduceMotion
  };

  // gli script "defer" girano prima di DOMContentLoaded: aspetto che anche
  // home.js / project.js abbiano costruito la pagina, poi parto
  if (document.readyState !== "complete") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* =========================================================
   project.js · la pagina di un progetto (progetto.html?id=...)
   Legge il blocco giusto da projects.js e costruisce:
   titolo, meta, testo, spec, interazioni dedicate,
   timeline del processo, galleria, progetto successivo
   ========================================================= */
(function () {
  "use strict";
  const { t, tx, bind } = window.ZRN;
  const P = window.PROJECTS;
  const main = document.getElementById("main");
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
  };

  const id = new URLSearchParams(location.search).get("id");
  const idx = P.findIndex((p) => p.id === id);

  if (idx < 0) {
    main.innerHTML = `<section class="notfound"><div class="wrap">
      <h1 class="title" data-i18n-html="404.title"></h1>
      <p data-i18n="project.notFound"></p>
      <a class="btn btn--primary" href="index.html#progetti" data-i18n="404.cta"></a></div></section>`;
    window.ZRN.onLang(() => { document.title = t("project.notFound"); });
    return;
  }

  const p = P[idx];
  const prev = P[(idx - 1 + P.length) % P.length];
  const next = P[(idx + 1) % P.length];
  const findImg = (src) => p.gallery.find((g) => g.src === src) || { src, w: 800, h: 600, alt: { it: "", en: "" } };

  /* ---------- Meta della pagina (titolo, descrizione) ---------- */
  function meta() {
    document.title = t("meta.projectTitle", { name: p.name });
    const d = `${p.name}: ${tx(p.tagline)}. ${tx(p.lead)}`;
    document.querySelector('meta[name="description"]').setAttribute("content", d);
    document.querySelector('meta[property="og:title"]').setAttribute("content", document.title);
  }
  window.ZRN.onLang(meta);
  meta();

  /* ---------- Intestazione ---------- */
  const hero = el("section", "phero");
  const hw = el("div", "wrap");
  const back = el("a", "back"); back.href = "index.html#progetti";
  back.insertAdjacentHTML("afterbegin", I.back);
  const backT = el("span"); backT.dataset.i18n = "project.back"; back.append(backT);
  const eyebrow = el("span", "eyebrow");
  const catSpan = bind(el("span"), p.category);
  eyebrow.append(catSpan, document.createTextNode(` · ${p.date}`));
  const h1 = el("h1", "title phero__title");
  const l1 = el("span", "t-pieno"); l1.textContent = p.name;
  const l2 = bind(el("span"), p.tagline);
  h1.append(l1, el("br"), l2);
  const metaRow = el("div", "phero__meta");
  metaRow.append(bind(el("span", "tag"), p.note));
  p.tags.forEach((tg) => { const s = el("span", "tag"); s.dataset.i18n = `tag.${tg}`; metaRow.append(s); });
  const cover = el("figure", "phero__cover");
  cover.style.margin = "var(--s-5) 0 0";
  const ci = el("img");
  Object.assign(ci, { src: p.gallery[0].src, width: p.gallery[0].w, height: p.gallery[0].h, decoding: "async", fetchPriority: "high" });
  bind(ci, p.gallery[0].alt, "alt");
  ci.style.viewTransitionName = `cover-${p.id}`;
  ci.addEventListener("click", () => window.ZRN.lightbox.open(p.gallery, 0));
  cover.append(ci);
  hw.append(back, eyebrow, h1, metaRow, cover);
  hero.append(hw);
  main.append(hero);

  /* ---------- Testo e spec ---------- */
  const intro = el("section", "section");
  intro.style.paddingTop = "var(--s-4)";
  const iw = el("div", "wrap pintro");
  const left = el("div");
  left.append(bind(el("p", "lead"), p.lead));
  const blocks = el("div", "pblocks");
  p.blocks.forEach((b, i) => {
    const d = el("div", "pblock"); d.dataset.reveal = ""; d.style.setProperty("--d", `${i * 60}ms`);
    d.append(bind(el("h3"), b.label), bind(el("p"), b.text));
    blocks.append(d);
  });
  left.append(blocks);
  const specs = el("div", "specs");
  specs.setAttribute("role", "list");
  specs.setAttribute("aria-label", "");
  specs.dataset.i18nAttr = "aria-label:project.specs";
  p.specs.forEach((s, i) => {
    const d = el("div", "spec glass"); d.setAttribute("role", "listitem"); d.dataset.reveal = ""; d.style.setProperty("--d", `${i * 60}ms`);
    d.append(bind(el("span", "spec__label"), s.label), bind(el("span", "spec__value"), s.value));
    specs.append(d);
  });
  iw.append(left, specs);
  intro.append(iw);
  main.append(intro);

  /* ---------- Interazioni dedicate ---------- */
  if (p.widget && window.WIDGETS && window.WIDGETS[p.widget]) {
    const sec = el("section", "section");
    sec.style.paddingTop = "0";
    const w = el("div", "wrap");
    sec.append(w);
    main.append(sec);
    window.WIDGETS[p.widget](w, p);
  }

  /* ---------- Processo: timeline orizzontale ---------- */
  if (p.process && p.process.length) {
    const sec = el("section", "section");
    sec.style.paddingTop = "0";
    const w = el("div", "wrap");
    const head = el("div", "process__head");
    const sh = el("div", "section__head"); sh.style.marginBottom = "0"; sh.dataset.reveal = "";
    sh.innerHTML = `<span class="eyebrow" data-i18n="project.process.eyebrow"></span><h2 class="title" data-i18n-html="project.process.title"></h2>`;
    const arrows = el("div", "process__arrows");
    const bPrev = el("button", "icon-btn", I.prev); bPrev.type = "button"; bPrev.dataset.i18nAttr = "aria-label:project.scrollPrev";
    const bNext = el("button", "icon-btn", I.next); bNext.type = "button"; bNext.dataset.i18nAttr = "aria-label:project.scrollNext";
    arrows.append(bPrev, bNext);
    head.append(sh, arrows);
    const track = el("ol", "process__track");
    track.setAttribute("tabindex", "0");
    track.dataset.ownArrows = "";
    track.dataset.i18nAttr = "aria-label:project.process.hint";
    p.process.forEach((ph, i) => {
      const li = el("li", "phase"); li.dataset.reveal = ""; li.style.setProperty("--d", `${i * 70}ms`);
      li.append(el("span", "phase__num"));
      const card = el("div", "phase__card glass");
      const imgs = ph.images.map(findImg);
      let media;
      if (imgs.length) {
        media = el("button", "phase__media"); media.type = "button";
        const im = el("img"); Object.assign(im, { src: imgs[0].src, width: imgs[0].w, height: imgs[0].h, loading: "lazy", decoding: "async" });
        bind(im, imgs[0].alt, "alt");
        media.append(im);
        if (imgs.length > 1) {
          const more = el("span", "phase__more");
          const setMore = () => { more.textContent = t("project.morePhotos", { n: imgs.length - 1 }); };
          setMore(); window.ZRN.onLang(setMore);
          media.append(more);
        }
        media.addEventListener("click", () => window.ZRN.lightbox.open(imgs, 0));
      } else {
        // fase senza foto: la emoji del brief, come nel PDF
        media = el("div", "phase__media phase__media--empty");
        const im = el("img"); Object.assign(im, { src: "img/me/bubble-school.png", width: 160, height: 186, alt: "", loading: "lazy" });
        media.append(im);
      }
      const body = el("div", "phase__body");
      const step = el("span", "phase__step"); step.textContent = `0${i + 1}`;
      const name = el("h3", "phase__name"); name.dataset.i18n = `project.phase.${ph.phase}`;
      body.append(step, name, bind(el("p", "phase__text"), ph.text));
      card.append(media, body);
      li.append(card);
      track.append(li);
    });
    const scrollBy = (dir) => {
      const card = track.querySelector(".phase");
      const dx = card ? card.getBoundingClientRect().width + 20 : 320;
      track.scrollBy({ left: dir * dx, behavior: window.ZRN.reduceMotion.matches ? "auto" : "smooth" });
    };
    bPrev.addEventListener("click", () => scrollBy(-1));
    bNext.addEventListener("click", () => scrollBy(1));
    const arrowsState = () => {
      bPrev.disabled = track.scrollLeft < 4;
      bNext.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    };
    track.addEventListener("scroll", arrowsState, { passive: true });
    window.addEventListener("resize", arrowsState);
    requestAnimationFrame(arrowsState);
    w.append(head, track);
    sec.append(w);
    main.append(sec);
  }

  /* ---------- Galleria ---------- */
  {
    const sec = el("section", "section");
    sec.style.paddingTop = "0";
    const w = el("div", "wrap");
    const sh = el("div", "section__head"); sh.dataset.reveal = "";
    sh.innerHTML = `<span class="eyebrow" data-i18n="project.gallery.eyebrow"></span><h2 class="title" data-i18n-html="project.gallery.title"></h2>`;
    const g = el("ul", "gallery");
    p.gallery.forEach((im, i) => {
      const li = el("li"); li.dataset.reveal = ""; li.style.setProperty("--d", `${(i % 4) * 50}ms`);
      const b = el("button"); b.type = "button";
      const img = el("img"); Object.assign(img, { src: im.src, width: im.w, height: im.h, loading: "lazy", decoding: "async" });
      bind(img, im.alt, "alt");
      b.append(img);
      b.addEventListener("click", () => window.ZRN.lightbox.open(p.gallery, i));
      li.append(b); g.append(li);
    });
    w.append(sh, g);
    sec.append(w);
    main.append(sec);
  }

  /* ---------- Progetto precedente / successivo ---------- */
  {
    const sec = el("section", "section");
    sec.style.paddingTop = "0";
    const w = el("nav", "wrap next");
    w.setAttribute("aria-label", "");
    const card = (proj, key) => {
      const a = el("a", "glass"); a.href = `progetto.html?id=${proj.id}`; a.rel = key === "project.next" ? "next" : "prev";
      const img = el("img"); Object.assign(img, { src: proj.gallery[0].src, width: proj.gallery[0].w, height: proj.gallery[0].h, loading: "lazy", alt: "" });
      const txt = el("span");
      const small = el("small"); small.dataset.i18n = key;
      const strong = el("strong"); strong.textContent = proj.name;
      txt.append(small, strong);
      a.append(img, txt);
      return a;
    };
    w.append(card(prev, "project.prev"), card(next, "project.next"));
    sec.append(w);
    main.append(sec);
  }

  window.ZRN.applyStatic(main);

  /* ← → tra i progetti */
  window.ZRN.onKey((e) => {
    if (e.key === "ArrowRight") { window.ZRN.go(`progetto.html?id=${next.id}`); return true; }
    if (e.key === "ArrowLeft") { window.ZRN.go(`progetto.html?id=${prev.id}`); return true; }
    return false;
  });
})();

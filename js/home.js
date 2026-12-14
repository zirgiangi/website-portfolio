/* =========================================================
   home.js · la pagina principale
   - Memoji 3D nella hero e badge che oscilla in "Chi sono"
   - griglia dei progetti con filtri a chip (transizione FLIP)
   - timeline del percorso che si disegna allo scroll
   - skill che accendono i progetti
   ========================================================= */
(function () {
  "use strict";
  const { t, tx, bind, reduceMotion } = window.ZRN;
  const P = window.PROJECTS;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ---------- Memoji 3D ---------- */
  function initMemoji() {
    const btn = $(".memoji__btn");
    if (!btn) return;
    const box = btn.parentElement;
    let tx_ = 0, ty_ = 0, x = 0, y = 0, t0 = performance.now(), raf = null, visible = true;

    // inclinazione: verso il cursore (computer) o in base allo scroll (telefono)
    window.addEventListener("pointermove", (e) => {
      if (!finePointer.matches) return;
      const r = box.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      tx_ = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2)));
      ty_ = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2)));
    }, { passive: true });
    document.addEventListener("pointerleave", () => { tx_ = 0; ty_ = 0; });

    function frame(now) {
      raf = null;
      if (reduceMotion.matches || !visible) return;
      const time = (now - t0) / 1000;
      if (!finePointer.matches) {
        // sul telefono: lieve rotazione legata allo scroll + dondolio
        const r = box.getBoundingClientRect();
        const p = (r.top + r.height / 2) / window.innerHeight - 0.5;
        tx_ = Math.sin(time * 0.8) * 0.35; ty_ = p * 1.2;
      }
      x += (tx_ - x) * 0.08;
      y += (ty_ - y) * 0.08;
      const float = Math.sin(time * 1.6) * 6;
      btn.style.setProperty("--ry", `${x * 18}deg`);
      btn.style.setProperty("--rx", `${-y * 14}deg`);
      btn.style.setProperty("--float", `${float}px`);
      btn.style.setProperty("--ss", `${1 - float / 60}`);
      btn.style.setProperty("--so", `${0.85 - float / 40}`);
      raf = requestAnimationFrame(frame);
    }
    const start = () => { if (!raf && !reduceMotion.matches) raf = requestAnimationFrame(frame); };
    // si ferma quando non si vede: niente lavoro inutile
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(box);
    reduceMotion.addEventListener?.("change", start);
    start();

    // clic: saltello e reazione che cambia
    const reacts = ["bubble-smile", "bubble-thumb", "bubble-laptop", "bubble-calm", "bubble-school"];
    let r = 0;
    const reactImg = $(".memoji__react img", btn);
    btn.addEventListener("click", () => {
      r = (r + 1) % reacts.length;
      reactImg.src = `img/me/${reacts[r]}.png`;
      btn.classList.remove("is-pop"); void btn.offsetWidth; btn.classList.add("is-pop");
    });
  }

  /* ---------- Badge che oscilla (pendolo smorzato, spinto dallo scroll) ---------- */
  function initBadge() {
    const swing = $(".badge__swing");
    if (!swing) return;
    let angle = 0, vel = 0, lastY = window.scrollY, raf = null;
    function frame() {
      raf = null;
      vel += -angle * 0.06;   // richiamo verso il centro
      vel *= 0.9;             // smorzamento
      angle += vel;
      swing.style.setProperty("--swing", `${angle.toFixed(2)}deg`);
      if (Math.abs(angle) > 0.02 || Math.abs(vel) > 0.02) raf = requestAnimationFrame(frame);
    }
    window.addEventListener("scroll", () => {
      if (reduceMotion.matches) return;
      const dy = window.scrollY - lastY; lastY = window.scrollY;
      vel += Math.max(-1.2, Math.min(1.2, dy * 0.04));
      if (!raf) raf = requestAnimationFrame(frame);
    }, { passive: true });
    swing.addEventListener("pointerenter", () => { if (!reduceMotion.matches) { vel += 2.5; if (!raf) raf = requestAnimationFrame(frame); } });
  }

  /* ---------- Progetti: card e filtri ---------- */
  const grid = $("#project-grid");
  const filtersBox = $(".filters");
  const countEl = $(".filters__count");
  let current = "all";

  function renderCards() {
    P.forEach((p, i) => {
      const li = el("li", "pcard glass");
      li.dataset.id = p.id;
      li.dataset.reveal = "";
      li.style.setProperty("--d", `${i * 70}ms`);
      const a = el("a", "pcard__link");
      a.href = `progetto.html?id=${encodeURIComponent(p.id)}`;
      const cover = p.gallery[0], hover = p.gallery[1] || p.gallery[0];
      const media = el("div", "pcard__media");
      const i1 = el("img"); Object.assign(i1, { src: cover.src, width: cover.w, height: cover.h, loading: "lazy", decoding: "async" });
      bind(i1, cover.alt, "alt");
      i1.style.viewTransitionName = `cover-${p.id}`; // si trasforma nella copertina della pagina progetto
      const i2 = el("img"); Object.assign(i2, { src: hover.src, width: hover.w, height: hover.h, loading: "lazy", decoding: "async", alt: "" });
      i2.setAttribute("aria-hidden", "true");
      media.append(i1, i2);
      const body = el("div", "pcard__body");
      const meta = el("p", "pcard__meta");
      const cat = bind(el("span"), p.category);
      meta.append(cat, el("span", null, "·"), el("span", null, p.date));
      const name = el("h3", "pcard__name"); name.textContent = p.name;
      const tag = bind(el("p", "pcard__tagline"), p.tagline);
      const go = el("span", "pcard__go");
      const goText = el("span"); goText.dataset.i18n = "projects.open"; goText.textContent = t("projects.open");
      go.append(goText); go.insertAdjacentHTML("beforeend", ARROW);
      body.append(meta, name, tag, go);
      a.append(media, body);
      li.append(a);
      grid.append(li);
    });
  }

  function renderFilters() {
    const years = [...new Set(P.map((p) => p.year))].sort((a, b) => b - a);
    const tags = [...new Set(P.flatMap((p) => p.tags))];
    const add = (value, label, isKey) => {
      const b = el("button", "chip");
      b.type = "button"; b.dataset.filter = value;
      b.setAttribute("aria-pressed", String(value === current));
      if (isKey) { b.dataset.i18n = label; b.textContent = t(label); } else b.textContent = label;
      b.addEventListener("click", () => applyFilter(value));
      filtersBox.append(b);
    };
    add("all", "projects.all", true);
    const yl = el("span", "chips__label"); yl.dataset.i18n = "projects.byYear"; yl.textContent = t("projects.byYear"); yl.setAttribute("aria-hidden", "true");
    filtersBox.append(yl);
    years.forEach((y) => add(String(y), String(y), false));
    const tl = el("span", "chips__label"); tl.dataset.i18n = "projects.byType"; tl.textContent = t("projects.byType"); tl.setAttribute("aria-hidden", "true");
    filtersBox.append(tl);
    tags.forEach((tg) => add(tg, `tag.${tg}`, true));
  }

  const matches = (p, f) => f === "all" || String(p.year) === f || p.tags.includes(f);

  function updateCount() {
    const n = P.filter((p) => matches(p, current)).length;
    countEl.textContent = t("projects.count", { n, t: P.length });
  }

  // FLIP: le card che restano scivolano al loro nuovo posto, le altre sfumano
  function applyFilter(f) {
    if (f === current) return;
    current = f;
    filtersBox.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === f)));
    const cards = [...grid.children];
    const show = new Set(P.filter((p) => matches(p, f)).map((p) => p.id));

    if (reduceMotion.matches) {
      cards.forEach((c) => { c.hidden = !show.has(c.dataset.id); });
      updateCount(); return;
    }
    const first = new Map(cards.filter((c) => !c.hidden).map((c) => [c, c.getBoundingClientRect()]));
    const leaving = cards.filter((c) => !c.hidden && !show.has(c.dataset.id));
    const entering = cards.filter((c) => c.hidden && show.has(c.dataset.id));
    leaving.forEach((c) => c.classList.add("is-leaving"));

    setTimeout(() => {
      leaving.forEach((c) => { c.hidden = true; c.classList.remove("is-leaving"); });
      entering.forEach((c) => { c.hidden = false; c.classList.add("is-entering"); });
      // invert + play per chi era già visibile
      cards.filter((c) => !c.hidden && first.has(c)).forEach((c) => {
        const a = first.get(c), b = c.getBoundingClientRect();
        const dx = a.left - b.left, dy = a.top - b.top;
        if (!dx && !dy) return;
        c.style.transition = "none";
        c.style.transform = `translate(${dx}px, ${dy}px)`;
        requestAnimationFrame(() => {
          c.style.transition = "transform 0.4s cubic-bezier(0.16,1,0.3,1)";
          c.style.transform = "";
          c.addEventListener("transitionend", () => { c.style.transition = ""; }, { once: true });
        });
      });
      requestAnimationFrame(() => requestAnimationFrame(() => entering.forEach((c) => c.classList.remove("is-entering"))));
      updateCount();
    }, 200);
  }

  /* ---------- Percorso ---------- */
  function renderPath() {
    const list = $("#path-list");
    window.PATH.forEach((item, i) => {
      const li = el("li", "path__item");
      li.dataset.reveal = "";
      li.style.setProperty("--d", `${Math.min(i, 4) * 50}ms`);
      const dot = el("span", "path__dot"); dot.setAttribute("aria-hidden", "true");
      const btn = el("button", "path__btn"); btn.type = "button";
      const panelId = `path-more-${item.id}`;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", panelId);
      const when = el("span", "path__when");
      const setWhen = () => { when.textContent = item.when.replace("{now}", t("path.now")); };
      setWhen(); window.ZRN.onLang(setWhen);
      const main = el("span");
      const where = el("span", "path__where"); where.textContent = item.where;
      const what = el("span", "path__what"); what.dataset.i18n = `path.${item.id}.what`; what.textContent = t(`path.${item.id}.what`);
      main.append(where, what);
      const type = el("span", `tag path__type tag--${item.type}`); type.dataset.i18n = item.type === "edu" ? "path.edu" : "path.exp";
      type.textContent = t(type.dataset.i18n);
      const plus = el("span", "path__plus"); plus.setAttribute("aria-hidden", "true");
      btn.append(when, main, type, plus);
      // dettagli: righe 0fr → 1fr (si espande senza misurare l'altezza)
      const more = el("div", "path__more"); more.id = panelId; more.setAttribute("role", "region");
      const inner = el("div"); const p = el("p"); p.dataset.i18n = `path.${item.id}.more`; p.textContent = t(`path.${item.id}.more`);
      inner.append(p); more.append(inner);
      btn.addEventListener("click", () => {
        const open = !li.classList.contains("is-open");
        li.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", String(open));
      });
      li.append(dot, btn, more);
      list.append(li);
    });
  }

  // la linea si "disegna" mentre scorri e i pallini si accendono quando la linea li raggiunge
  function initPathLine() {
    const path = $(".path"), line = $(".path__line");
    if (!path) return;
    const items = [...path.querySelectorAll(".path__item")];
    let ticking = false;
    function update() {
      ticking = false;
      const r = path.getBoundingClientRect();
      const target = window.innerHeight * 0.65; // la punta della linea sta al 65% dello schermo
      const p = Math.max(0, Math.min(1, (target - r.top) / r.height));
      line.style.setProperty("--p", reduceMotion.matches ? 1 : p.toFixed(4));
      const tip = r.top + p * r.height;
      items.forEach((it) => {
        const d = it.querySelector(".path__dot").getBoundingClientRect();
        it.classList.toggle("is-reached", reduceMotion.matches || d.top <= tip);
      });
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------- Skill ---------- */
  function renderSkills() {
    const chips = $("#skill-chips"), minis = $("#skill-minis"), used = $(".skills__used");
    P.forEach((p) => {
      const a = el("a", "mini glass");
      a.href = `progetto.html?id=${p.id}`;
      a.dataset.id = p.id;
      const img = el("img"); Object.assign(img, { src: p.gallery[0].src, width: p.gallery[0].w, height: p.gallery[0].h, loading: "lazy", alt: "" });
      const s = el("span"); s.textContent = p.name;
      a.append(img, s);
      minis.append(a);
    });
    let locked = null, shown = null;
    const show = (skill) => {
      shown = skill;
      const ids = skill ? skill.projects : [];
      minis.classList.toggle("has-focus", !!skill);
      minis.querySelectorAll(".mini").forEach((m) => m.classList.toggle("is-lit", ids.includes(m.dataset.id)));
      const names = P.filter((p) => ids.includes(p.id)).map((p) => p.name);
      const list = names.length > 1 ? names.slice(0, -1).join(", ") + (window.ZRN.lang === "it" ? " e " : " and ") + names.at(-1) : names[0];
      used.textContent = skill ? t("skills.usedIn", { list }) : "";
    };
    window.ZRN.onLang(() => show(shown));
    window.SKILLS.forEach((s) => {
      const b = el("button", "chip"); b.type = "button";
      b.dataset.i18n = `skill.${s.id}`; b.textContent = t(`skill.${s.id}`);
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !locked) show(s); });
      b.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !locked) show(null); });
      b.addEventListener("focus", () => { if (!locked) show(s); });
      b.addEventListener("blur", () => { if (!locked) show(null); });
      b.addEventListener("click", () => {
        locked = locked === s ? null : s; // clic: blocca/sblocca l'evidenziazione
        chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b && !!locked)));
        show(locked || s);
      });
      chips.append(b);
    });
  }

  /* ---------- Avvio ---------- */
  renderCards();
  renderFilters();
  updateCount();
  window.ZRN.onLang(updateCount);
  renderPath();
  renderSkills();
  initMemoji();
  initBadge();
  initPathLine();
})();

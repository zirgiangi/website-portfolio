/* =========================================================
   widgets/hojki.js · configuratore colore + parete componibile
   Dati in projects.js → widgetData.colors
   Se un colore non ha la foto (img: null) si usa la sagoma SVG
   ========================================================= */
(function () {
  "use strict";
  window.WIDGETS = window.WIDGETS || {};

  /* Sagoma del modulo: disco con un quarto piegato in avanti (è il gancio) */
  function moduleSVG(hex, id) {
    const g = `g${id}`;
    return `<svg viewBox="-60 -60 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".45"/>
          <stop offset=".55" stop-color="#fff" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".18"/>
        </linearGradient>
      </defs>
      <path d="M0 0L50 0A50 50 0 1 0 0 50Z" fill="${hex}"/>
      <path d="M0 0L50 0A50 50 0 1 0 0 50Z" fill="url(#${g})"/>
      <path d="M0 0L47 5Q45 38 5 47Z" fill="${hex}"/>
      <path d="M0 0L47 5Q45 38 5 47Z" fill="#000" fill-opacity=".32"/>
      <path d="M47 5Q45 38 5 47" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>
    </svg>`;
  }

  window.WIDGETS.hojki = function (root, project) {
    const { t, tx, bind, reduceMotion } = window.ZRN;
    const C = project.widgetData.colors;
    let current = C[0];
    let uid = 0;
    const MAX = 8, MIN = 1;

    const box = document.createElement("div");
    box.className = "widget glass";
    box.dataset.reveal = "";
    box.innerHTML = `
      <div class="section__head">
        <span class="eyebrow" data-i18n="w.hojki.eyebrow"></span>
        <h2 class="title" data-i18n-html="w.hojki.title"></h2>
      </div>
      <div class="widget__grid">
        <div class="stage hojki-stage" style="background:#0c0c0e"></div>
        <div>
          <span class="spec__label" data-i18n="w.hojki.colour"></span>
          <p class="color-name" aria-live="polite"></p>
          <p class="muted hojki-note" style="margin-top:6px;min-height:1.5em"></p>
          <div class="dots" role="radiogroup" data-i18n-attr="aria-label:w.hojki.pick"></div>
          <p class="muted" style="margin-top:var(--s-3)" data-i18n="w.hojki.inks"></p>
        </div>
      </div>
      <div style="margin-top:var(--s-5)">
        <h3 class="phase__name" data-i18n="w.hojki.wallTitle"></h3>
        <p class="hint" style="margin-top:6px" data-i18n="w.hojki.wallHint"></p>
        <div class="wall" role="group" data-i18n-attr="aria-label:w.hojki.wallTitle"></div>
        <div class="wall__tools">
          <button class="btn btn--ghost hojki-add" type="button">+ <span data-i18n="w.hojki.add"></span></button>
          <button class="btn btn--ghost hojki-remove" type="button">− <span data-i18n="w.hojki.remove"></span></button>
          <span class="wall__count" aria-live="polite"></span>
        </div>
      </div>`;
    root.append(box);

    const stage = box.querySelector(".hojki-stage");
    const nameEl = box.querySelector(".color-name");
    const note = box.querySelector(".hojki-note");
    const dots = box.querySelector(".dots");
    const wall = box.querySelector(".wall");
    const countEl = box.querySelector(".wall__count");
    const addBtn = box.querySelector(".hojki-add");
    const remBtn = box.querySelector(".hojki-remove");

    /* stage: una foto per colore, oppure la sagoma */
    const views = {};
    C.forEach((c) => {
      let v;
      if (c.img) {
        v = document.createElement("img");
        Object.assign(v, { src: c.img.src, width: c.img.w, height: c.img.h, loading: "lazy", decoding: "async" });
        bind(v, c.img.alt, "alt");
      } else {
        v = document.createElement("div");
        v.style.cssText = "position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(circle at 50% 80%, #4a4d55, #0c0c0e 70%);transition:opacity .4s, transform .4s";
        v.innerHTML = moduleSVG(c.hex, "stage");
        v.firstElementChild.style.cssText = "position:static;width:62%;height:auto";
        v.setAttribute("role", "img");
      }
      v.classList.add("is-off");
      stage.append(v);
      views[c.id] = v;
    });

    /* pallini */
    C.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "dot"; b.setAttribute("role", "radio");
      b.style.setProperty("--c", c.hex);
      bind(b, c.name, "aria-label");
      b.addEventListener("click", () => select(c));
      b.dataset.id = c.id;
      dots.append(b);
    });
    window.ZRN.radioKeys(dots);

    function texts() {
      nameEl.textContent = tx(current.name);
      note.textContent = current.img ? "" : t("w.hojki.svgNote");
      if (!current.img) views[current.id].setAttribute("aria-label", t("w.hojki.svgAlt", { name: tx(current.name) }));
    }
    function select(c) {
      current = c;
      dots.querySelectorAll(".dot").forEach((d) => d.setAttribute("aria-checked", String(d.dataset.id === c.id)));
      Object.entries(views).forEach(([id, v]) => v.classList.toggle("is-off", id !== c.id));
      texts();
    }

    /* parete: moduli in fila. Clic = colora col colore scelto; se è già quel colore, ruota */
    const modules = [];
    function renderModule(m, isNew) {
      const b = m.el || document.createElement("button");
      b.type = "button"; b.className = "module";
      const col = C.find((c) => c.id === m.color);
      b.innerHTML = moduleSVG(col.hex, `m${m.uid}`);
      b.style.setProperty("--rot", `${m.rot}deg`);
      b.setAttribute("aria-label", t("w.hojki.moduleLabel", { n: modules.indexOf(m) + 1, color: tx(col.name), deg: m.rot }));
      if (!m.el) {
        b.addEventListener("click", () => {
          if (m.color === current.id) m.rot = (m.rot + 90) % 360;
          else m.color = current.id;
          renderModule(m);
        });
        m.el = b;
      }
      if (isNew && !reduceMotion.matches) {
        b.classList.add("is-new");
        requestAnimationFrame(() => requestAnimationFrame(() => b.classList.remove("is-new")));
      }
      return b;
    }
    function updateTools() {
      countEl.textContent = t("w.hojki.count", { n: modules.length });
      addBtn.disabled = modules.length >= MAX;
      remBtn.disabled = modules.length <= MIN;
      addBtn.style.opacity = addBtn.disabled ? 0.4 : "";
      remBtn.style.opacity = remBtn.disabled ? 0.4 : "";
    }
    function add(color, rot, isNew) {
      if (modules.length >= MAX) return;
      const m = { uid: uid++, color, rot };
      modules.push(m);
      wall.append(renderModule(m, isNew));
      updateTools();
    }
    function remove() {
      if (modules.length <= MIN) return;
      const m = modules.pop();
      if (reduceMotion.matches) m.el.remove();
      else { m.el.classList.add("is-new"); setTimeout(() => m.el.remove(), 300); }
      updateTools();
    }
    addBtn.addEventListener("click", () => add(current.id, [0, 90, 180, 270][modules.length % 4], true));
    remBtn.addEventListener("click", remove);

    // configurazione iniziale "giocosa"
    [["ciano", 0], ["magenta", 90], ["giallo", 0], ["alluminio", 180]].forEach(([c, r]) => add(c, r, false));
    select(current);

    window.ZRN.onLang(() => { texts(); modules.forEach((m) => renderModule(m)); updateTools(); });
  };
})();

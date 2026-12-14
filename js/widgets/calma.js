/* =========================================================
   widgets/calma.js · selettore varianti + sagome in scala
   Dati in projects.js → widgetData.variants
   ========================================================= */
(function () {
  "use strict";
  window.WIDGETS = window.WIDGETS || {};

  /* Ciottoli presi dalle tavole tecniche: larghezza e altezza relative,
     spostamento laterale e piccola rotazione. Dal basso verso l'alto. */
  const STACKS = {
    large: [{ w: 0.84, h: 1, dx: 0.00, r: 0 }],
    mid: [
      { w: 0.70, h: 47, dx: 0.00, r: -2 }, { w: 0.46, h: 47, dx: 0.02, r: 3 },
      { w: 0.58, h: 40, dx: 0.00, r: 2 },  { w: 0.37, h: 52, dx: 0.01, r: -4 },
      { w: 0.54, h: 32, dx: -0.02, r: 2 }, { w: 0.54, h: 27, dx: 0.00, r: -2 }
    ],
    small: [
      { w: 0.81, h: 48, dx: -0.04, r: 3 }, { w: 0.67, h: 62, dx: 0.02, r: -4 },
      { w: 0.40, h: 42, dx: 0.02, r: 2 },  { w: 0.63, h: 58, dx: 0.00, r: 1 }
    ]
  };
  const FLOOR = 560, GLASS = 12, GAP = 190, SEAT = 420;

  function stackShapes(cx, v) {
    const parts = STACKS[v.id] || STACKS.mid;
    const avail = v.height - GLASS;
    const total = parts.reduce((s, p) => s + p.h, 0);
    let y = FLOOR;
    let out = "";
    parts.forEach((p) => {
      const h = (p.h / total) * avail * 1.12; // si sovrappongono un po', come pietre vere
      const rx = (p.w * v.diameter) / 2, ry = h / 2;
      const cy = y - ry * 0.9;
      const x = cx + p.dx * v.diameter;
      out += `<ellipse cx="${x.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${p.r} ${x.toFixed(1)} ${cy.toFixed(1)})"/>`;
      y -= (p.h / total) * avail;
    });
    out += `<rect x="${(cx - v.diameter / 2).toFixed(1)}" y="${FLOOR - v.height}" width="${v.diameter}" height="${GLASS}" rx="6"/>`;
    return out;
  }

  window.WIDGETS.calma = function (root, project) {
    const { t, tx, reduceMotion } = window.ZRN;
    const V = project.widgetData.variants;
    let current = V.find((v) => v.id === "mid") || V[0];

    const box = document.createElement("div");
    box.className = "widget glass";
    box.dataset.reveal = "";
    box.innerHTML = `
      <div class="section__head">
        <span class="eyebrow" data-i18n="w.calma.eyebrow"></span>
        <h2 class="title" data-i18n-html="w.calma.title"></h2>
      </div>
      <div class="widget__grid">
        <div class="stage" aria-live="polite"></div>
        <div>
          <div class="segmented" role="radiogroup" data-i18n-attr="aria-label:w.calma.pick"><span class="segmented__thumb" aria-hidden="true"></span></div>
          <p class="color-name calma-name"></p>
          <div class="specs" style="margin-top:var(--s-3);grid-template-columns:1fr 1fr">
            <div class="spec glass"><span class="spec__label" data-i18n="w.calma.finish"></span><span class="spec__value" data-k="finish"></span></div>
            <div class="spec glass"><span class="spec__label" data-i18n="w.calma.color"></span><span class="spec__value" data-k="color" style="font-size:clamp(22px,2.6vw,30px)"></span></div>
            <div class="spec glass"><span class="spec__label" data-i18n="w.calma.diameter"></span><span class="spec__value"><span data-k="d"></span><small>mm</small></span></div>
            <div class="spec glass"><span class="spec__label" data-i18n="w.calma.height"></span><span class="spec__value"><span data-k="h"></span><small>mm</small></span></div>
          </div>
        </div>
      </div>
      <figure class="scale" style="margin:var(--s-5) 0 0">
        <svg role="img" data-i18n-attr="aria-label:w.calma.scaleAria"></svg>
        <figcaption class="scale__caption" data-i18n="w.calma.caption"></figcaption>
      </figure>`;
    root.append(box);

    const stage = box.querySelector(".stage");
    const seg = box.querySelector(".segmented");
    const thumb = box.querySelector(".segmented__thumb");
    const nameEl = box.querySelector(".calma-name");
    const k = (key) => box.querySelector(`[data-k="${key}"]`);

    /* immagini: tutte nello stage, si accende quella scelta */
    const imgs = {};
    V.forEach((v) => {
      const img = document.createElement("img");
      Object.assign(img, { src: v.img.src, width: v.img.w, height: v.img.h, loading: "lazy", decoding: "async" });
      window.ZRN.bind(img, v.img.alt, "alt");
      img.classList.add("is-off");
      stage.append(img);
      imgs[v.id] = img;
    });

    /* bottoni */
    const btns = {};
    V.forEach((v) => {
      const b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "radio");
      b.textContent = v.name.replace("Calma ", "");
      b.addEventListener("click", () => select(v));
      seg.append(b); btns[v.id] = b;
    });
    window.ZRN.radioKeys(seg);

    /* sagome in scala reale tra loro */
    const svg = box.querySelector("svg");
    let x = 60;
    let items = "";
    V.forEach((v) => {
      const cx = x + v.diameter / 2;
      const top = FLOOR - v.height;
      const left = cx - v.diameter / 2;
      items += `
        <g class="scale__item" data-id="${v.id}">
          <g class="scale__lift">
            <g fill="none" stroke="currentColor" stroke-width="4">${stackShapes(cx, v)}</g>
            <g class="fill" fill="${v.hex}" stroke="rgba(0,0,0,.25)" stroke-width="3">${stackShapes(cx, v)}</g>
          </g>
          <g class="dims" stroke="currentColor" stroke-width="3">
            <path d="M${left} ${top - 40}h${v.diameter}M${left} ${top - 54}v28M${left + v.diameter} ${top - 54}v28"/>
            <text x="${cx}" y="${top - 62}" text-anchor="middle" stroke="none">Ø ${v.diameter}</text>
            <path d="M${left - 40} ${FLOOR}V${top}M${left - 54} ${FLOOR}h28M${left - 54} ${top}h28"/>
            <text x="${left - 62}" y="${(FLOOR + top) / 2}" text-anchor="middle" stroke="none" transform="rotate(-90 ${left - 62} ${(FLOOR + top) / 2})">${v.height}</text>
          </g>
          <text x="${cx}" y="${FLOOR + 60}" text-anchor="middle">${v.name}</text>
        </g>`;
      x += v.diameter + GAP;
    });
    const W = x - GAP + 60;
    svg.setAttribute("viewBox", `-20 0 ${W + 40} ${FLOOR + 90}`);
    svg.style.color = "var(--text-2)";
    svg.innerHTML = `
      <line x1="0" x2="${W}" y1="${FLOOR}" y2="${FLOOR}" stroke="currentColor" stroke-width="3"/>
      <line class="ref" x1="0" x2="${W}" y1="${FLOOR - SEAT}" y2="${FLOOR - SEAT}"/>
      <text class="ref-label seat-label" x="${W}" y="${FLOOR - SEAT - 16}" text-anchor="end"></text>
      ${items}`;
    const seatLabel = svg.querySelector(".seat-label");

    /* numeri che scorrono fino al nuovo valore */
    function count(elm, to) {
      const from = parseInt(elm.textContent, 10) || to;
      if (reduceMotion.matches || from === to) { elm.textContent = to; return; }
      const t0 = performance.now(), dur = 380;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        elm.textContent = Math.round(from + (to - from) * e);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    function moveThumb() {
      const b = btns[current.id];
      if (!b.offsetWidth) return;
      thumb.style.width = `${b.offsetWidth}px`;
      thumb.style.transform = `translateX(${b.offsetLeft}px)`;
    }

    function texts() {
      nameEl.innerHTML = "";
      nameEl.textContent = current.name;
      k("finish").textContent = tx(current.finish);
      k("color").innerHTML = `<span class="swatch" style="background:${current.hex}"></span>`;
      k("color").append(document.createTextNode(tx(current.color)));
      seatLabel.textContent = t("w.calma.seat");
    }

    function select(v, first) {
      current = v;
      Object.entries(btns).forEach(([id, b]) => b.setAttribute("aria-checked", String(id === v.id)));
      Object.entries(imgs).forEach(([id, img]) => img.classList.toggle("is-off", id !== v.id));
      svg.querySelectorAll(".scale__item").forEach((g) => {
        const on = g.dataset.id === v.id;
        g.classList.toggle("is-on", on);
        g.classList.remove("is-pop");
        if (on && !first) { void g.getBoundingClientRect(); g.classList.add("is-pop"); }
      });
      texts();
      if (first) { k("d").textContent = v.diameter; k("h").textContent = v.height; }
      else { count(k("d"), v.diameter); count(k("h"), v.height); }
      moveThumb();
    }

    select(current, true);
    window.ZRN.onLang(() => { texts(); requestAnimationFrame(moveThumb); });
    window.addEventListener("resize", moveThumb);
    if (document.fonts) document.fonts.ready.then(moveThumb);
    new ResizeObserver(moveThumb).observe(seg);
  };
})();

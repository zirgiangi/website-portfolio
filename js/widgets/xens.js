/* =========================================================
   widgets/xens.js · i 5 oggetti selezionabili + slider prima/dopo
   Dati in projects.js → widgetData (scene, objects, before, after)
   ========================================================= */
(function () {
  "use strict";
  window.WIDGETS = window.WIDGETS || {};

  window.WIDGETS.xens = function (root, project) {
    const { t, tx, bind, reduceMotion } = window.ZRN;
    const D = project.widgetData;
    let current = D.objects[0];

    /* ---------- 1. Scena con i cinque oggetti ---------- */
    const box = document.createElement("div");
    box.className = "widget glass";
    box.dataset.reveal = "";
    box.innerHTML = `
      <div class="section__head">
        <span class="eyebrow" data-i18n="w.xens.eyebrow"></span>
        <h2 class="title" data-i18n-html="w.xens.title"></h2>
      </div>
      <div class="scene"><span class="scene__shade" aria-hidden="true"></span></div>
      <div class="chips xens-chips" role="radiogroup" data-i18n-attr="aria-label:w.xens.pick"></div>
      <div class="pick" aria-live="polite">
        <div class="pick__img"><img alt="" loading="lazy" decoding="async"></div>
        <div class="pick__body"><p class="pick__name"></p><p class="pick__use"></p></div>
      </div>`;
    root.append(box);

    const scene = box.querySelector(".scene");
    const shade = box.querySelector(".scene__shade");
    const chips = box.querySelector(".xens-chips");
    const pick = box.querySelector(".pick");
    const pImg = pick.querySelector("img");
    const pName = pick.querySelector(".pick__name");
    const pUse = pick.querySelector(".pick__use");

    const sceneImg = document.createElement("img");
    Object.assign(sceneImg, { src: D.scene.src, width: D.scene.w, height: D.scene.h, loading: "lazy", decoding: "async" });
    bind(sceneImg, D.scene.alt, "alt");
    scene.prepend(sceneImg);

    // punti sulla foto (solo per mouse/touch: la tastiera usa i chip sotto, che fanno la stessa cosa)
    const spots = {}, chipEls = {};
    D.objects.forEach((o) => {
      const h = document.createElement("button");
      h.type = "button"; h.className = "hotspot"; h.tabIndex = -1;
      h.style.setProperty("--x", `${o.x}%`); h.style.setProperty("--y", `${o.y}%`);
      bind(h, o.name, "aria-label");
      h.setAttribute("aria-hidden", "true");
      h.addEventListener("click", () => select(o));
      scene.append(h); spots[o.id] = h;

      const c = document.createElement("button");
      c.type = "button"; c.className = "chip"; c.setAttribute("role", "radio");
      bind(c, o.name);
      c.addEventListener("click", () => select(o));
      chips.append(c); chipEls[o.id] = c;
    });
    window.ZRN.radioKeys(chips);

    function fill() {
      pImg.src = current.img.src; pImg.width = current.img.w; pImg.height = current.img.h;
      pImg.alt = tx(current.img.alt);
      pName.textContent = tx(current.name);
      pUse.textContent = tx(current.use);
    }
    function select(o, first) {
      current = o;
      Object.entries(chipEls).forEach(([id, c]) => c.setAttribute("aria-checked", String(id === o.id)));
      Object.entries(spots).forEach(([id, s]) => s.setAttribute("aria-pressed", String(id === o.id)));
      shade.style.setProperty("--x", `${o.x}%`); shade.style.setProperty("--y", `${o.y}%`);
      scene.classList.add("has-pick");
      if (first || reduceMotion.matches) { fill(); return; }
      pick.classList.add("is-swap");
      setTimeout(() => { fill(); pick.classList.remove("is-swap"); }, 180);
    }
    select(current, true);
    window.ZRN.onLang(fill);

    /* ---------- 2. Prima / dopo: lamiera piana → piegata ---------- */
    if (!D.before || !D.after) return;
    const cmp = document.createElement("div");
    cmp.className = "widget glass";
    cmp.dataset.reveal = "";
    cmp.innerHTML = `
      <div class="widget__grid">
        <div>
          <div class="section__head" style="margin-bottom:var(--s-3)">
            <span class="eyebrow" data-i18n="w.xens.cmpEyebrow"></span>
            <h2 class="title" data-i18n-html="w.xens.cmpTitle"></h2>
          </div>
          <p class="muted" data-i18n="w.xens.cmpText"></p>
          <p class="hint" style="margin-top:var(--s-2)" data-i18n="w.xens.cmpHint"></p>
        </div>
        <div>
          <div class="compare" style="--mix:0">
            <img class="compare__before" loading="lazy" decoding="async">
            <img class="compare__after" loading="lazy" decoding="async">
          </div>
          <label class="compare__range">
            <span class="is-on" data-k="flat" data-i18n="w.xens.flat"></span>
            <input type="range" min="0" max="100" value="0" step="1" data-i18n-attr="aria-label:w.xens.cmpAria">
            <span data-k="folded" data-i18n="w.xens.folded"></span>
          </label>
        </div>
      </div>`;
    root.append(cmp);
    const before = cmp.querySelector(".compare__before");
    const after = cmp.querySelector(".compare__after");
    // a sinistra la lamiera piana, a destra (rivelata dallo slider) quella piegata
    Object.assign(before, { src: D.before.src, width: D.before.w, height: D.before.h });
    Object.assign(after, { src: D.after.src, width: D.after.w, height: D.after.h });
    bind(before, D.before.alt, "alt");
    bind(after, D.after.alt, "alt");
    const wrap = cmp.querySelector(".compare");
    const range = cmp.querySelector("input");
    const lFlat = cmp.querySelector('[data-k="flat"]'), lFold = cmp.querySelector('[data-k="folded"]');
    // le due foto non hanno la stessa inquadratura: dissolvenza da una all'altra
    const setPos = () => {
      const v = Number(range.value);
      wrap.style.setProperty("--mix", (v / 100).toFixed(2));
      lFlat.classList.toggle("is-on", v < 50);
      lFold.classList.toggle("is-on", v >= 50);
      range.setAttribute("aria-valuetext", v < 50 ? t("w.xens.flat") : t("w.xens.folded"));
    };
    range.addEventListener("input", setPos);
    setPos();
  };
})();

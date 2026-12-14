/* =========================================================
   projects.js · i dati di tutti i progetti
   ---------------------------------------------------------
   Per aggiungere un progetto: copia un blocco { ... } dentro
   PROJECTS, cambia id, testi e immagini. Fine.
   - La prima immagine della galleria è la copertina,
     la seconda è quella che compare all'hover.
   - "widget" è facoltativo: collega le interazioni dedicate
     (js/widgets/<nome>.js). Se lo togli, la pagina funziona lo stesso.
   - Ogni testo è { it: "...", en: "..." }.
   ========================================================= */

/* Piccolo aiuto per le immagini: percorso, larghezza, altezza, alt IT, alt EN */
const IMG = (src, w, h, it, en) => ({ src, w, h, alt: { it, en } });

window.PROJECTS = [
  /* ------------------------------------------------------- */
  {
    id: "calma",
    name: "Calma Collection",
    category: { it: "Industrial Design", en: "Industrial Design" },
    date: "02/2025",
    year: 2025,
    tags: ["arredo", "isia"],
    note: { it: "Progetto fatto all'ISIA 🏫", en: "Made at ISIA 🏫" },
    tagline: { it: "Tavolini per Driade", en: "Coffee tables for Driade" },
    lead: {
      it: "Tre tavolini ispirati alla mindfulness: basi scultoree che sembrano ciottoli levigati, impilati uno sull'altro. Fanno quiete anche da spenti 😌",
      en: "Three coffee tables inspired by mindfulness: sculptural bases that look like smooth pebbles stacked on top of each other. Calming even when you're not using them 😌"
    },
    blocks: [
      {
        label: { it: "Brief", en: "Brief" },
        text: {
          it: "Scegliere la tipologia di prodotto, analizzare a fondo ogni aspetto di un'azienda (Driade) e progettare un oggetto su misura per quella realtà",
          en: "Pick the product type, study every corner of a company (Driade) and design an object made specifically for it"
        }
      },
      {
        label: { it: "Concept", en: "Concept" },
        text: {
          it: "Una collezione che trasmette quiete e armonia con basi scultoree e forme fluide simili a ciottoli levigati. Più che semplici arredi, strumenti di benessere visivo ed emotivo: candidati a nuovi classici del design contemplativo",
          en: "A collection that brings calm and harmony through sculptural bases and fluid shapes, like polished pebbles. More than furniture, they're tools for visual and emotional well-being: aspiring new classics of contemplative design"
        }
      },
      {
        label: { it: "Materiale", en: "Material" },
        text: {
          it: "Polimex: un composito innovativo usato soprattutto per la struttura degli imbottiti. Qui fa la parte strutturale dei tavolini",
          en: "Polimex: an innovative composite mostly used inside upholstered furniture. Here it does the structural work of the tables"
        }
      }
    ],
    specs: [
      { label: { it: "Per", en: "For" }, value: { it: "Driade", en: "Driade" } },
      { label: { it: "Varianti", en: "Variants" }, value: { it: "3", en: "3" } },
      { label: { it: "Struttura", en: "Structure" }, value: { it: "Polimex", en: "Polimex" } },
      { label: { it: "Prototipo", en: "Prototype" }, value: { it: "1:10", en: "1:10" } }
    ],
    widget: "calma",
    widgetData: {
      variants: [
        {
          id: "large", name: "Calma Large",
          finish: { it: "Materica", en: "Textured" },
          color: { it: "Materic Grey", en: "Materic Grey" }, hex: "#8b8c8f",
          diameter: 1150, height: 290,
          img: IMG("img/calma/calma-large.jpg", 480, 480, "Calma Large in Materic Grey: base bassa e larga sotto il vetro", "Calma Large in Materic Grey: a low, wide base under the glass")
        },
        {
          id: "mid", name: "Calma Mid",
          finish: { it: "Lucida", en: "Glossy" },
          color: { it: "Hard Blue", en: "Hard Blue" }, hex: "#1f6a80",
          diameter: 640, height: 470,
          img: IMG("img/calma/calma-mid.jpg", 480, 480, "Calma Mid in Hard Blue lucido: sei ciottoli impilati sotto il vetro", "Calma Mid in glossy Hard Blue: six stacked pebbles under the glass")
        },
        {
          id: "small", name: "Calma Small",
          finish: { it: "Lucida", en: "Glossy" },
          color: { it: "Clear Sand", en: "Clear Sand" }, hex: "#e4c891",
          diameter: 550, height: 380,
          img: IMG("img/calma/calma-small.jpg", 480, 480, "Calma Small in Clear Sand lucido: quattro ciottoli sotto il vetro", "Calma Small in glossy Clear Sand: four pebbles under the glass")
        }
      ]
    },
    gallery: [
      IMG("img/calma/calma-01.jpg", 1600, 900, "Calma Collection: ciottoli impilati sotto un vetro nero lucido", "Calma Collection: stacked pebbles under a glossy black glass"),
      IMG("img/calma/calma-02.jpg", 1600, 900, "Calma Large in salotto, davanti a un divano imbottito", "Calma Large in a living room, in front of a padded sofa"),
      IMG("img/calma/calma-03.jpg", 1600, 900, "Dettaglio di Calma Large: il vetro tondo appoggiato sul ciottolo", "Calma Large close-up: the round glass resting on the pebble"),
      IMG("img/calma/calma-04.jpg", 1600, 900, "La fresa a 5 assi che lavora il polistirolo del prototipo", "The 5-axis milling machine carving the polystyrene prototype"),
      IMG("img/calma/calma-05.jpg", 1600, 900, "Prototipo in scala 1:10: base blu stampata in 3D FDM e vetro in PETG", "1:10 prototype: blue FDM 3D-printed base and PETG glass"),
      IMG("img/calma/calma-06.jpg", 1600, 900, "Cartolina A5 della collezione con il logo Driade", "A5 postcard of the collection with the Driade logo"),
      IMG("img/calma/calma-mid.jpg", 480, 480, "Calma Mid in Hard Blue", "Calma Mid in Hard Blue"),
      IMG("img/calma/calma-small.jpg", 480, 480, "Calma Small in Clear Sand", "Calma Small in Clear Sand"),
      IMG("img/calma/calma-large.jpg", 480, 480, "Calma Large in Materic Grey", "Calma Large in Materic Grey")
    ],
    process: [
      { phase: "brief", images: [], text: { it: "Un'azienda da studiare a fondo (Driade) e un prodotto da inventare per lei", en: "A company to study inside out (Driade) and a product to invent for it" } },
      { phase: "concept", images: ["img/calma/calma-mid.jpg", "img/calma/calma-small.jpg", "img/calma/calma-large.jpg"], text: { it: "Ciottoli impilati in tre misure e tre finiture", en: "Stacked pebbles in three sizes and three finishes" } },
      { phase: "prototype", images: ["img/calma/calma-04.jpg", "img/calma/calma-05.jpg"], text: { it: "Polistirolo fresato a 5 assi, poi base in FDM e vetro in PETG in scala 1:10", en: "5-axis milled polystyrene, then an FDM base and PETG glass at 1:10 scale" } },
      { phase: "final", images: ["img/calma/calma-02.jpg", "img/calma/calma-03.jpg", "img/calma/calma-06.jpg"], text: { it: "Render in ambiente e una cartolina A5 per presentarla", en: "Renders in context and an A5 postcard to present it" } }
    ]
  },

  /* ------------------------------------------------------- */
  {
    id: "hojki",
    name: "Hojki",
    category: { it: "Industrial Design", en: "Industrial Design" },
    date: "01/2026",
    year: 2026,
    tags: ["lamiera", "concorso"],
    note: { it: "Call for designers di Design Wanted 👨🏻‍💻", en: "Design Wanted call for designers 👨🏻‍💻" },
    tagline: { it: "Appendiabiti minimal", en: "Minimal coat rack" },
    lead: {
      it: "Un appendiabiti ricavato da una lamiera di alluminio tagliata e curvata. Uno da solo è minimal, tanti insieme diventano un gioco",
      en: "A coat rack made from a sheet of aluminium, cut and bent. One on its own is minimal, a few together turn into a game"
    },
    blocks: [
      {
        label: { it: "Brief", en: "Brief" },
        text: {
          it: "Nasce dalla quarta call for designers di Design Wanted, che chiedeva un attaccapanni in metallo. Promosso da Ideas for Business",
          en: "It comes from Design Wanted's fourth call for designers, which asked for a metal coat rack. Promoted by Ideas for Business"
        }
      },
      {
        label: { it: "Forma", en: "Shape" },
        text: {
          it: "La forma è molto minimal: un disco con un taglio e una piega. Ogni configurazione risulta più simpatica e giocosa",
          en: "The shape is very minimal: a disc with one cut and one fold. Every configuration ends up friendlier and more playful"
        }
      },
      {
        label: { it: "Dettagli tecnici", en: "Technical details" },
        text: {
          it: "Lamiera anodizzata e curvata, Z-Clip come attacco a parete e un pezzo fresato come base del modulo. Colori ispirati agli inchiostri delle stampanti",
          en: "Anodised, bent sheet metal, Z-Clips as wall mounts and a milled piece as the module's base. Colours borrowed from printer inks"
        }
      }
    ],
    specs: [
      { label: { it: "Materiale", en: "Material" }, value: { it: "Alluminio", en: "Aluminium" } },
      { label: { it: "Colori", en: "Colours" }, value: { it: "4", en: "4" } },
      { label: { it: "Attacco", en: "Mount" }, value: { it: "Z-Clip", en: "Z-Clip" } },
      { label: { it: "Call", en: "Call" }, value: { it: "Nº 4", en: "No. 4" } }
    ],
    widget: "hojki",
    widgetData: {
      colors: [
        { id: "ciano",     name: { it: "Ciano", en: "Cyan" },       hex: "#00a3e0", img: IMG("img/hojki/hojki-ciano.jpg", 513, 576, "Hojki in ciano su sfondo scuro", "Hojki in cyan on a dark background") },
        { id: "magenta",   name: { it: "Magenta", en: "Magenta" },   hex: "#e0168c", img: IMG("img/hojki/hojki-magenta.jpg", 513, 576, "Hojki in magenta su sfondo scuro", "Hojki in magenta on a dark background") },
        { id: "giallo",    name: { it: "Giallo", en: "Yellow" },     hex: "#f4d21f", img: IMG("img/hojki/hojki-giallo.jpg", 513, 576, "Hojki in giallo su sfondo scuro", "Hojki in yellow on a dark background") },
        { id: "alluminio", name: { it: "Alluminio opaco", en: "Matte aluminium" }, hex: "#c3c6cb", img: null }
      ]
    },
    gallery: [
      IMG("img/hojki/hojki-01.jpg", 1600, 900, "Hojki blu con un cappotto appeso, una persona passa sullo sfondo", "Blue Hojki holding a coat, a person walks by in the background"),
      IMG("img/hojki/hojki-02.jpg", 1600, 900, "Due Hojki a parete, uno giallo e uno blu con un cappotto", "Two Hojki on the wall, a yellow one and a blue one with a coat"),
      IMG("img/hojki/hojki-03.jpg", 1600, 900, "Vista esplosa: Z-Clip a parete, base fresata e lamiera curvata", "Exploded view: wall Z-Clips, milled base and bent sheet"),
      IMG("img/hojki/hojki-04.jpg", 1600, 900, "Dettaglio della piega gialla di Hojki in controluce", "Close-up of Hojki's yellow fold against the light"),
      IMG("img/hojki/hojki-05.jpg", 1600, 900, "Sfondo astratto con i colori della collezione", "Abstract background in the collection's colours"),
      IMG("img/hojki/hojki-ciano.jpg", 513, 576, "Hojki in ciano", "Hojki in cyan"),
      IMG("img/hojki/hojki-magenta.jpg", 513, 576, "Hojki in magenta", "Hojki in magenta"),
      IMG("img/hojki/hojki-giallo.jpg", 513, 576, "Hojki in giallo", "Hojki in yellow"),
      IMG("img/hojki/ideas-for-business.png", 430, 287, "Logo di Ideas for Business, promotore della call", "Ideas for Business logo, promoter of the call")
    ],
    process: [
      { phase: "brief", images: ["img/hojki/ideas-for-business.png"], text: { it: "La call di Design Wanted: un attaccapanni in metallo", en: "Design Wanted's call: a metal coat rack" } },
      { phase: "concept", images: ["img/hojki/hojki-02.jpg", "img/hojki/hojki-04.jpg"], text: { it: "Un disco, un taglio, una piega. Il gancio è la lamiera stessa", en: "One disc, one cut, one fold. The hook is the sheet itself" } },
      { phase: "prototype", images: ["img/hojki/hojki-03.jpg"], text: { it: "Prototipo digitale: Z-Clip, base fresata e lamiera anodizzata", en: "Digital prototype: Z-Clips, milled base and anodised sheet" } },
      { phase: "final", images: ["img/hojki/hojki-01.jpg", "img/hojki/hojki-ciano.jpg", "img/hojki/hojki-magenta.jpg", "img/hojki/hojki-giallo.jpg"], text: { it: "Quattro colori da inchiostro di stampante", en: "Four printer-ink colours" } }
    ]
  },

  /* ------------------------------------------------------- */
  {
    id: "xens",
    name: "Xens",
    category: { it: "Industrial Design", en: "Industrial Design" },
    date: "09/2023",
    year: 2023,
    tags: ["lamiera"],
    note: { it: "Il mio primo progetto di Industrial Design", en: "My very first Industrial Design project" },
    tagline: { it: "Prodotti da scrivania", en: "Desk products" },
    lead: {
      it: "Cinque oggetti per tenere ordinata la scrivania, tutti ottenuti piegando una lamiera in acciaio inox. Lavorano insieme per ridurre le distrazioni",
      en: "Five objects to keep your desk tidy, all made by folding a stainless steel sheet. They work as a team to cut down distractions"
    },
    blocks: [
      {
        label: { it: "Idea", en: "Idea" },
        text: {
          it: "Riordinare la scrivania con oggetti ottenuti piegando una lamiera. Dal portapenne all'archivio, lavorano insieme per aumentare la produttività",
          en: "Tidy up the desk with objects made by folding a single sheet. From the pen holder to the archive, they work together to boost productivity"
        }
      },
      {
        label: { it: "Dettagli", en: "Details" },
        text: {
          it: "Taglio laser, finitura opaca e pezzi impilabili. Una sagoma piatta, qualche piega e l'oggetto è fatto",
          en: "Laser cutting, matte finish and stackable pieces. A flat outline, a few folds and the object is done"
        }
      },
      {
        label: { it: "Processo", en: "Process" },
        text: {
          it: "Primo prototipo, prove di curvatura e verniciatura a spray. Il primo progetto non si scorda mai",
          en: "First prototype, bending tests and a coat of spray paint. You never forget your first project"
        }
      }
    ],
    specs: [
      { label: { it: "Oggetti", en: "Objects" }, value: { it: "5", en: "5" } },
      { label: { it: "Materiale", en: "Material" }, value: { it: "Inox", en: "Stainless" } },
      { label: { it: "Taglio", en: "Cutting" }, value: { it: "Laser", en: "Laser" } },
      { label: { it: "Finitura", en: "Finish" }, value: { it: "Opaca", en: "Matte" } }
    ],
    widget: "xens",
    widgetData: {
      scene: IMG("img/xens/xens-01.jpg", 1600, 900, "I cinque oggetti Xens insieme su una scrivania scura", "The five Xens objects together on a dark desk"),
      /* x e y in percentuale sull'immagine della scena */
      objects: [
        { id: "a4", x: 30, y: 41, name: { it: "Porta A4", en: "A4 holder" },
          use: { it: "Vassoi impilabili per i fogli A4. Uno sull'altro occupano la metà dello spazio", en: "Stackable trays for A4 sheets. Piled up, they take half the space" },
          img: IMG("img/xens/xens-porta-a4.jpg", 513, 576, "Il porta A4 Xens su sfondo nero", "The Xens A4 holder on a black background") },
        { id: "penne", x: 46.5, y: 63, name: { it: "Portapenne", en: "Pen holder" },
          use: { it: "Una lamiera arrotolata su se stessa. Penne in piedi e sempre a portata di mano", en: "A sheet rolled onto itself. Pens stand up and stay within reach" },
          img: IMG("img/xens/xens-portapenne.jpg", 513, 576, "Il portapenne Xens su sfondo nero", "The Xens pen holder on a black background") },
        { id: "archivio", x: 76, y: 52, name: { it: "Archivio", en: "Archive" },
          use: { it: "Tiene in piedi quaderni, cartelline e riviste. La curva fa da fermalibri", en: "Keeps notebooks, folders and magazines upright. The curve doubles as a bookend" },
          img: IMG("img/xens/xens-archivio.jpg", 513, 576, "L'archivio Xens su sfondo nero", "The Xens archive on a black background") },
        { id: "scotch", x: 15, y: 59, name: { it: "Portascotch", en: "Tape dispenser" },
          use: { it: "Il nastro adesivo ha finalmente una casa. Il bordo seghettato lo taglia dritto", en: "Sticky tape finally has a home. The serrated edge cuts it straight" },
          img: IMG("img/xens/xens-portascotch.jpg", 370, 270, "Il portascotch Xens, ritagliato dal render", "The Xens tape dispenser, cropped from the render") },
        { id: "chiavi", x: 69.5, y: 78, name: { it: "Portachiavi", en: "Key tray" },
          use: { it: "Il pezzo più piccolo: tiene le chiavi in vista, così non le cerchi ogni mattina", en: "The smallest piece: keeps your keys in sight, so you stop hunting for them every morning" },
          img: IMG("img/xens/xens-portachiavi.jpg", 360, 120, "Il portachiavi Xens, ritagliato dal render", "The Xens key tray, cropped from the render") }
      ],
      before: IMG("img/xens/xens-lamiera-piana.jpg", 800, 600, "La lamiera piana appena tagliata al laser", "The flat sheet right after laser cutting"),
      after: IMG("img/xens/xens-lamiera-piegata.jpg", 800, 600, "La stessa lamiera piegata nell'oggetto finito", "The same sheet folded into the finished object")
    },
    gallery: [
      IMG("img/xens/xens-01.jpg", 1600, 900, "I cinque oggetti Xens su una scrivania scura", "The five Xens objects on a dark desk"),
      IMG("img/xens/xens-portapenne.jpg", 513, 576, "Il portapenne Xens", "The Xens pen holder"),
      IMG("img/xens/xens-archivio.jpg", 513, 576, "L'archivio Xens", "The Xens archive"),
      IMG("img/xens/xens-porta-a4.jpg", 513, 576, "Il porta A4 Xens, impilabile", "The stackable Xens A4 holder"),
      IMG("img/xens/xens-lamiera-piana.jpg", 800, 600, "Lamiera tagliata al laser, ancora piana", "Laser-cut sheet, still flat"),
      IMG("img/xens/xens-lamiera-piegata.jpg", 800, 600, "Lamiera piegata", "Folded sheet"),
      IMG("img/xens/xens-proto-1.jpg", 513, 576, "Primo prototipo verniciato a spray", "First spray-painted prototype"),
      IMG("img/xens/xens-proto-2.jpg", 513, 576, "Il primo prototipo dell'archivio pieno di fogli", "The first archive prototype full of paper"),
      IMG("img/xens/xens-proto-3.jpg", 513, 576, "Dettaglio della curvatura del prototipo", "Close-up of the prototype's bend"),
      IMG("img/xens/xens-03.jpg", 1600, 900, "Linee di luce su sfondo nero, copertina del progetto", "Light lines on black, the project's cover"),
      IMG("img/xens/xens-02.jpg", 1600, 900, "Tavola con portapenne, archivio e porta A4", "Board with pen holder, archive and A4 holder")
    ],
    process: [
      { phase: "brief", images: [], text: { it: "Primo progetto: una scrivania in disordine e una lamiera di inox", en: "First project: a messy desk and a sheet of stainless steel" } },
      { phase: "concept", images: ["img/xens/xens-lamiera-piana.jpg", "img/xens/xens-lamiera-piegata.jpg"], text: { it: "Una sagoma piatta tagliata al laser che, piegata, diventa oggetto", en: "A flat laser-cut outline that becomes an object once folded" } },
      { phase: "prototype", images: ["img/xens/xens-proto-1.jpg", "img/xens/xens-proto-2.jpg", "img/xens/xens-proto-3.jpg"], text: { it: "Primo prototipo, curvatura e verniciatura a spray", en: "First prototype, bending and spray paint" } },
      { phase: "final", images: ["img/xens/xens-01.jpg", "img/xens/xens-portapenne.jpg", "img/xens/xens-archivio.jpg", "img/xens/xens-porta-a4.jpg"], text: { it: "Cinque pezzi, una sola famiglia", en: "Five pieces, one family" } }
    ]
  }
];

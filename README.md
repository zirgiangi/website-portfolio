# Portfolio · Gian Gabriele Zironi

Sito statico bilingue (IT/EN) in HTML, CSS e JavaScript puro. Niente framework, niente build: si apre `index.html` e funziona.

## Struttura

```
index.html          hero, chi sono, progetti, percorso, skill, contatti
progetto.html       pagina progetto unica: progetto.html?id=calma
404.html            pagina "non trovata" di GitHub Pages
favicon.svg
.nojekyll           dice a GitHub Pages di non elaborare i file
css/style.css       tutto lo stile (colori e caratteri del sito di stampa 3D)
fonts/              Unbounded (titoli) e Inter (testi su Windows/Android)
js/i18n.js          tutti i testi dell'interfaccia, chiavi it / en, + percorso e skill
js/projects.js      i dati dei progetti (un blocco per progetto)
js/main.js          lingua, scroll, navigazione, toast, scorciatoie, transizioni
js/home.js          Memoji 3D, griglia con filtri, timeline, skill
js/project.js       costruisce la pagina progetto
js/lightbox.js      galleria a tutto schermo
js/widgets/         interazioni dedicate: calma.js, hojki.js, xens.js
img/<progetto>/     immagini (la prima della galleria è la copertina, la seconda l'hover)
img/me/             Memoji e reazioni
img/og/             anteprima per i link condivisi (1200×630)
```

## Pubblicare su GitHub Pages

1. Crea su GitHub un repository pubblico chiamato `website-portfolio`
2. Carica il **contenuto** di questa cartella nella radice del repo (Add file → Upload files, trascina tutto, Commit)
3. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, cartella `/ (root)` → Save
4. Dopo un paio di minuti il sito è su https://zirgiangi.github.io/website-portfolio/
5. Per l'anteprima dei link: incolla l'indirizzo in https://www.opengraph.xyz e controlla

## Aggiungere un progetto

1. Metti le immagini in `img/nomeprogetto/` (1600 px di larghezza bastano, JPG qualità 80)
2. In `js/projects.js` copia un blocco `{ id: ..., }` e cambia id, testi e immagini
3. Se non scrivi `widget`, la pagina si costruisce lo stesso (testo, spec, processo, galleria)
4. I filtri per anno e per tipo si aggiornano da soli (le etichette dei tipi stanno in `i18n.js`, chiavi `tag.*`)
5. Per collegarlo alle skill: aggiungi il suo id in `window.SKILLS` in fondo a `i18n.js`

## Provarlo sul computer

Serve un piccolo server locale (aprendo il file direttamente alcune cose del browser sono bloccate):

```
cd cartella-del-sito
python3 -m http.server
```

poi apri http://localhost:8000

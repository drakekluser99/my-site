# Portfolio di Y.C

Il portfolio di Yuri Copparini, in **Next.js 16** (App Router, JavaScript). La home, «Il Trattato», è scritta come il *Tractatus* di Wittgenstein: sette frasi su sette fogli di carta, intagliati dove la frase è vera. Al foglio 6 la carta sparisce e sotto c'è un PC in 3D che si smonta scorrendo.

## Come avviarlo in locale

```bash
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

## Come pubblicarlo

Il repository è collegato a Vercel: basta un `git push` su `main`. Ogni altro ramo riceve un'anteprima.

## Struttura del progetto

```
app/
  layout.js               ← metadata, JSON-LD
  page.js                 ← la home: caratteri e Trattato
  icon.svg                ← favicon
  globals.css             ← reset CSS usato dai prototipi
  _trattato/
    contenuti.js          ← TUTTI i testi della home: si modificano qui
    prezzi.js             ← prezzi della benzina, letti da Mercuriale
    Trattato.jsx          ← le sette sezioni
    Foglio.jsx            ← foglio, voci numerate, tavole di verità
    trattato.css          ← stili e colori dei fogli
    Motore.jsx            ← l'unico componente client: avvia motore.js
    motore.js             ← animazioni, comandi, scorrimento
    carta.js              ← shader WebGL della carta
    pc.js                 ← il PC in 3D (three.js), caricato solo quando serve
  _home-precedente/       ← la home di prima, conservata ma non pubblicata
  demo/                   ← i sei prototipi per i clienti (/demo/ristorante, ...)
public/
  og-image.jpg            ← immagine anteprima social
```

## Note tecniche

- **Contenuti**: sono componenti server, quindi il testo è già nell'HTML e si legge anche senza JavaScript. Il motore lo anima soltanto.
- **Prezzi**: arrivano dall'API pubblica di Mercuriale e si rinnovano al massimo ogni 12 ore. Se il servizio non risponde, la pagina usa l'ultima rilevazione controllata a mano, scritta in `prezzi.js`. La quota di imposte non è nell'API: va aggiornata lì, insieme alla sua data.
- **Senza WebGL** la carta diventa un motivo in SVG e il PC un elenco dei sei pezzi. Con il movimento ridotto si vede subito il risultato finale.
- **Caratteri**: Wittgenstein e Sometype Mono, serviti dal sito stesso con `next/font`.
- **Librerie**: anime.js e Motion per le animazioni, three.js per il PC.

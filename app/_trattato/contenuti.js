// Tutti i testi italiani stanno qui; quelli inglesi in `contenuti.en.js`, con la stessa forma.
// Ogni voce ha il testo che si legge e il `codice` che lo sostituisce quando si preme «Codice».
import foto from './img/foto.jpg';
import bluebee from './img/bluebee.jpg';
import easy from './img/easy.jpg';
import master from './img/master.jpg';
import italia from './img/italia.jpg';

export const EMAIL = 'y.copparini.bluebee@gmail.com';
const MERCURIALE = 'https://mercuriale.vercel.app/';

export const sito = {
  lingua: 'it',
  formato: 'it-IT', // date e numeri: 21 dicembre 2026, 1,868
  og: 'it_IT',
  indirizzo: '/',
  titolo: 'Y.C, tra la filosofia e i computer',
  descrizione:
    'Portfolio di Yuri Copparini: siti in WordPress, progetti in Next.js come Mercuriale e Mezase, marketing e una laurea in Filosofia. Sette frasi su sette fogli di carta.',
  anteprima: { url: '/og-image.jpg', alt: 'La prima pagina del portfolio di Y.C' },
};

export const INDICE = ['Chi sono', 'Siti', 'Progetti', 'Lavoro', 'Linguaggi', 'PC', 'Contatti'];

export const comandi = {
  salta: 'Salta al testo',
  inizio: 'Y.C, torna all’inizio',
  barra: 'Come leggere',
  fino: 'Leggi fino a',
  livelli: ['Solo le sette frasi', 'Anche le spiegazioni', 'Tutto'],
  codice: 'Codice',
  indice: 'Proposizioni',
  lingua: { href: '/en', lingua: 'en', sigla: 'EN', nome: 'EN, English version' },
  scrivimi: 'Scrivimi',
  apri: 'Apri',
};

// falso e vero, come si scrivono nelle tavole
export const LETTERE = ['F', 'V'];

// Le sedici funzioni di verità di p (filosofia) e q (computer), nell'ordine del Tractatus.
export const FUNZIONI = [
  ['1111', 'sempre vera'],
  ['0111', 'non tutte e due insieme'],
  ['1011', 'se computer, allora filosofia'],
  ['1101', 'se filosofia, allora computer'],
  ['1110', 'filosofia o computer'],
  ['0011', 'non computer'],
  ['0101', 'non filosofia'],
  ['0110', 'o filosofia o computer, mai insieme'],
  ['1001', 'o insieme, o niente'],
  ['1010', 'filosofia'],
  ['1100', 'computer'],
  ['0001', 'né filosofia né computer'],
  ['0010', 'filosofia, senza computer'],
  ['0100', 'computer, senza filosofia'],
  ['1000', 'filosofia e computer'],
  ['0000', 'mai vera'],
];
export const CASI = [
  'filosofia sì, computer sì: vera',
  'filosofia no, computer sì: vera',
  'filosofia sì, computer no: vera',
  'filosofia no, computer no: vera',
];
export const tavola = {
  titolo: 'Tavola di verità della proposizione 1',
  p: 'filosofia',
  q: 'computer',
  frase: 'la frase 1',
  funzioni: 'Le sedici funzioni di verità',
};
export const scheda = { numero: 'Numero', fonte: 'Fonte', data: 'Data', limiti: 'Limiti' };

export const chiSono = {
  titolo: 'Sono ciò che accade tra la filosofia e i computer.',
  codice: '<main id="chi-sono">',
  attacco:
    'Lavoro nel marketing di una scuola di formazione ad Ancona e ne curo i siti. Nel tempo libero costruisco strumenti miei, come Mercuriale. Cerco un ruolo junior nello sviluppo web o nel marketing.',
  progetti: 'Guarda i progetti',
  spiegazione:
    'Wittgenstein scriveva le frasi così: V dove sono vere, F dove sono false. Il cerchio è la filosofia, il quadrato sono i computer, e la carta si apre dove la frase è vera. Cambia una lettera e guarda.',
  voci: [
    {
      testo: 'Filosofia: una laurea triennale all’Università di Macerata.',
      codice: '<section class="studi">',
      righe: [
        ['Da settembre 2020 a novembre 2024.', '<time datetime="2020-09/2024-11">'],
        ['Un percorso umanistico, con l’informatica sempre accanto.', '<p>'],
      ],
    },
    {
      testo: 'Computer: ci sono arrivato da solo, un passo alla volta.',
      codice: '<section class="passione">',
      righe: [
        [
          'Nel marketing mi trovavo spesso a un passo dal codice: un sito da modificare, un layout da sistemare, qualcosa che si rompeva.',
          '<p>',
        ],
        ['Ho smesso di fermarmi un passo prima.', '<strong>'],
      ],
    },
    {
      testo: 'L’immagine è un modello della realtà.',
      codice: '<figure>',
      figura: {
        img: foto,
        alt: 'Ritratto in bianco e nero di Y.C in giacca e cravatta, sguardo basso e una mano tra i capelli',
        quadra: true,
      },
    },
  ],
};

export const siti = {
  titolo: 'Un sito è un fatto: si apre, e funziona.',
  codice: '<section id="siti">',
  perche: 'Questi tre sono online adesso: puoi controllare.',
  voci: [
    {
      testo: 'Blue Bee Group',
      codice: '<article id="bluebeegroup">',
      dominio: 'bluebeegroup.com',
      figura: { img: bluebee, alt: 'La home di bluebeegroup.com' },
      righe: [
        [
          'L’azienda aveva un sito da rinnovare. L’ho rifatto da zero, perché dicesse «professionisti» dal primo sguardo.',
          '<p class="sfida">',
        ],
        ['Struttura delle pagine, tema WordPress, testi e basi SEO.', '<p class="cosa-ho-fatto">'],
        ['In azienda lo usano ogni giorno con clienti e partner.', '<p class="risultato">'],
      ],
    },
    {
      testo: 'Easy Training',
      codice: '<article id="easy-training">',
      dominio: 'easy-training.it',
      figura: { img: easy, alt: 'La home di easy-training.it' },
      righe: [
        [
          'Chi cerca un corso professionalizzante deve trovarlo in fretta: la struttura parte da lì.',
          '<p class="sfida">',
        ],
        [
          'Architettura delle pagine, tema personalizzato, stessa cura su computer e telefono.',
          '<p class="cosa-ho-fatto">',
        ],
        ['È fatto per essere aggiornato senza di me.', '<p class="risultato">'],
      ],
    },
    {
      testo: 'Master Generation',
      codice: '<article id="master-generation">',
      dominio: 'mastergeneration.it',
      figura: { img: master, alt: 'La home di mastergeneration.it' },
      righe: [
        ['Il sito c’era già, ma alcune pagine non spiegavano bene i master.', '<p class="sfida">'],
        ['Ho rivisto layout e testi, e aggiunto la pagina «Chi siamo».', '<p class="cosa-ho-fatto">'],
        [
          'Ora i docenti si filtrano per master, e una barra fissa porta al modulo per chiedere informazioni.',
          '<p class="risultato">',
        ],
      ],
    },
  ],
};

export const progetti = {
  titolo: 'Nessun numero senza fonte, data e limiti dichiarati.',
  codice: '<section id="progetti">',
  attacco:
    'È la regola di Mercuriale, il sito a cui lavoro nel tempo libero. Ecco un numero che la rispetta: scegli un paese.',
  fonte: 'Commissione Europea, bollettino petrolifero settimanale',
  limiti: 'Media nazionale: il distributore sotto casa può costare di più o di meno',
  gruppo: 'Un litro di benzina, paese per paese',
  // il nome del paese e come sta nella frase; {prezzo}, {dove}, {imposte} e {data} li riempie la pagina
  paesi: {
    Italy: ['Italia', 'in Italia'],
    France: ['Francia', 'in Francia'],
    Germany: ['Germania', 'in Germania'],
    Spain: ['Spagna', 'in Spagna'],
    Poland: ['Polonia', 'in Polonia'],
    Netherlands: ['Paesi Bassi', 'nei Paesi Bassi'],
  },
  prezzo: '{prezzo}\u00a0€',
  frase: 'per un litro di benzina {dove}. Il {imposte}% sono imposte: è la parte rossa della barra.',
  fraseDatata:
    'per un litro di benzina {dove}. Al {data} il {imposte}% erano imposte: è la parte rossa della barra.',
  voci: [
    {
      testo: 'Mercuriale riunisce i prezzi che paghiamo ogni giorno.',
      codice: '<article id="mercuriale">',
      righe: [
        [
          'Carburanti, luce e gas, inflazione, navi negli stretti: sono dati pubblici, ma sparsi tra enti, formati e lingue diverse.',
          '<p>',
        ],
        ['Il sito interroga le fonti da solo e tiene un registro pubblico di ogni aggiornamento.', '<p>'],
        ['Quando un dato è vecchio, lo dice.', '<strong>'],
      ],
      link: [
        [MERCURIALE, 'Apri Mercuriale'],
        ['https://github.com/drakekluser99/Mercuriale', 'Leggi il codice'],
      ],
    },
    {
      testo: 'La sua mappa apre 107 province, comune per comune.',
      codice: '<canvas id="italia">',
      num: '107|mappa',
      figura: {
        img: italia,
        alt: 'La mappa 3D di Mercuriale: le province italiane in rilievo, colorate secondo il prezzo della benzina',
      },
      righe: [
        [
          'Benzina e gasolio, self e servito: sono i prezzi che ogni distributore comunica al Ministero.',
          '<p>',
        ],
        ['È fatta con Next.js e TypeScript, su un database Postgres.', '<script type="module">'],
      ],
      link: [[MERCURIALE + 'italia', 'Apri la mappa']],
    },
    {
      testo: 'Mezase tiene il conto dei crediti ECM.',
      codice: '<article id="mezase">',
      num: '44|corsi',
      righe: [
        [
          'È un’app per i professionisti sanitari: registra i corsi fatti, dice quanti crediti mancano e trova corsi gratuiti.',
          '<p>',
        ],
        ['Niente account e niente pubblicità: i dati restano sul telefono.', '<p>'],
      ],
      scheda: {
        numero: ['44', ' corsi gratuiti nel catalogo'],
        fonte: 'I siti ufficiali di chi li organizza, letti uno per uno',
        giorno: '2026-12-20',
        limiti: 'Date e posti cambiano: prima di iscriversi si ricontrolla',
      },
      link: [
        ['https://drakekluser99.github.io/mezase/', 'Apri Mezase'],
        ['https://github.com/drakekluser99/mezase-catalogo', 'Guarda il catalogo'],
      ],
    },
  ],
};

export const lavoro = {
  titolo: 'Il mio lavoro è rendere chiare le cose.',
  codice: '<section id="lavoro">',
  perche: 'Mettere in ordine le idee viene prima degli strumenti.',
  // anni in decimali: 2020.67 è settembre 2020. La barra senza fine arriva a oggi.
  tempo: {
    alt: 'Linea del tempo: laurea da settembre 2020 a novembre 2024, master da maggio a novembre 2025, Blue Bee Group da maggio 2025 a oggi.',
    anni: [2021, 2022, 2023, 2024, 2025, 2026, 2027],
    corsie: [
      { nome: 'Laurea in Filosofia', classe: 'laurea', dentro: true, da: 2020.67, a: 2024.88 },
      { nome: 'Master', classe: 'master', da: 2025.33, a: 2025.88 },
      { nome: 'Blue Bee Group', classe: 'lavoro', da: 2025.33 },
    ],
  },
  voci: [
    {
      testo: 'Junior Marketing & Communication, Blue Bee Group.',
      codice: '<article class="ruolo">',
      righe: [
        ['Da maggio 2025 a oggi.', '<time datetime="2025-05">'],
        [
          'Contenuti per i social, campagne Google e Meta con le loro landing page, siti in WordPress.',
          '<ul>',
        ],
        ['L’area riservata della business school: WordPress dietro, Next.js davanti.', '<li>'],
        ['HubSpot, collegato alla Conversions API di Meta.', '<li>'],
      ],
    },
    {
      testo: 'Master in Web Marketing, Master Generation.',
      codice: '<article class="formazione">',
      righe: [['Da maggio a novembre 2025, in parallelo al lavoro.', '<time datetime="2025-05/2025-11">']],
    },
    {
      testo: 'Laurea triennale in Filosofia.',
      codice: '<article class="formazione">',
      righe: [
        [
          'Da settembre 2020 a novembre 2024, Università degli Studi di Macerata.',
          '<time datetime="2020-09/2024-11">',
        ],
      ],
    },
  ],
};

export const linguaggi = {
  titolo: 'I limiti del mio linguaggio sono i limiti del mio mondo. Li\u00a0sto\u00a0spostando.',
  codice: '<section id="linguaggi">',
  perche: 'Per allargare il mondo ne basta una. Io le uso tutte e due.',
  voci: [
    {
      testo: 'Con due parole si possono dire sedici cose diverse, non una di più.',
      codice: '<fieldset>',
      laboratorio: ['Eccole tutte. Toccane una: il foglio la dice in carta.', '<legend>'],
    },
    {
      testo: 'WordPress: ci costruisco siti che altri usano ogni giorno.',
      codice: '<li class="solido">',
      righe: [['Struttura, tema, contenuti, basi SEO, messa online.', '<p>']],
    },
    {
      testo: 'HTML, CSS e JavaScript: li studio, con le certificazioni in vista.',
      codice: '<li class="in-corso">',
      righe: [['Questa pagina è un elenco annidato. Premi Codice, in alto, e lo vedi.', '<ol>']],
    },
    {
      testo: 'Next.js e TypeScript: ci gira Mercuriale.',
      codice: '<li class="adesso">',
      righe: [['Adesso approfondisco rendering, caching e Server Actions.', '<script type="module">']],
    },
    {
      testo: 'Sicurezza informatica: mi alleno su TryHackMe.',
      codice: '<li class="poi">',
      righe: [['L’obiettivo è la certificazione CompTIA Security+.', '<input type="password">']],
    },
  ],
};

export const pc = {
  titolo: 'La forma generale di un PC è questa.',
  codice: '<section id="pc">',
  attacco: [
    'Il mio l’ho montato io, pezzo per pezzo. Qui la carta non basta più',
    ': scorri, e si apre',
    '.',
  ],
  alt: 'Modello in tre dimensioni del PC che si smonta: processore, disco, scheda video, memoria, alimentatore e scheda madre',
  nota: 'Mi ha insegnato più cose pratiche di qualsiasi corso: capire come comunicano i componenti, risolvere i problemi da solo, non avere paura di aprire la scatola nera.',
  tasto: { spento: 'Rimonta e accendi', acceso: 'Spegni e smonta' },
  serigrafia: 'Montato a mano, Y.C',
  // `id` è il nome che il modello 3D usa per lo stesso pezzo
  pezzi: [
    {
      id: 'cpu',
      lato: 'sin',
      nome: 'AMD Ryzen 5 5600X',
      cosa: 'Il processore. Tutti i calcoli passano di qui.',
    },
    {
      id: 'ssd',
      lato: 'sin',
      nome: 'SK Hynix NVMe, 1\u00a0TB',
      cosa: 'Il disco: sistema, file e programmi in una scheda lunga un dito.',
    },
    {
      id: 'gpu',
      lato: 'sin',
      nome: 'AMD Radeon RX 6650 XT',
      cosa: 'La scheda video, tre ventole. Serve anche quando lavoro con immagini e siti.',
    },
    {
      id: 'ram',
      lato: 'des',
      nome: 'Kingston Fury, 16\u00a0GB DDR4',
      cosa: 'La memoria, a 3600\u00a0MHz: più ce n’è, più programmi restano aperti.',
    },
    {
      id: 'motherboard',
      lato: 'des',
      nome: 'ASUS TUF B550M\u2060-\u2060Plus',
      cosa: 'La scheda madre: è lei che fa parlare tutti gli altri.',
    },
    {
      id: 'psu',
      lato: 'des',
      nome: 'Sharkoon Gold, 650\u00a0W',
      cosa: 'L’alimentatore: entra la corrente di casa, esce energia stabile.',
    },
  ],
};

export const contatti = {
  titolo: 'Su ciò di cui qui non si è potuto parlare, si deve scrivere.',
  codice: '<a href="mailto:">',
  attacco:
    'Cerco un ruolo junior nello sviluppo web o nel marketing digitale, meglio ancora se sta a metà strada. Prendo anche piccoli lavori da freelance: siti WordPress e landing page. Di solito rispondo entro 24\u00a0ore.',
  perche: 'Il resto ce lo diciamo a voce.',
  profili: [
    ['https://www.linkedin.com/in/yuri-copparini/', 'LinkedIn'],
    ['https://github.com/drakekluser99', 'GitHub'],
  ],
  nota: 'La numerazione e le tavole di verità vengono dal Tractatus logico-philosophicus di Ludwig Wittgenstein, 1921. Anche il carattere si chiama Wittgenstein: lo ha disegnato Jörg Drees.',
};

// I testi inglesi, pubblicati su /en. Stessa forma di `contenuti.js`: se cambi una frase lì, cambiala anche qui.
import foto from './img/foto.jpg';
import bluebee from './img/bluebee.jpg';
import easy from './img/easy.jpg';
import master from './img/master.jpg';
import italia from './img/italia.jpg';

export { EMAIL } from './contenuti';
const MERCURIALE = 'https://mercuriale.vercel.app/';

export const sito = {
  lingua: 'en',
  formato: 'en-GB', // date e numeri: 21 December 2026, 1.868
  og: 'en_GB',
  indirizzo: '/en',
  titolo: 'Y.C, between philosophy and computers',
  descrizione:
    'Yuri Copparini’s portfolio: WordPress websites, Next.js projects such as Mercuriale and Mezase, marketing and a degree in Philosophy. Seven sentences on seven sheets of paper.',
  anteprima: { url: '/og-image-en.jpg', alt: 'The first page of Y.C’s portfolio' },
};

export const INDICE = ['About', 'Websites', 'Projects', 'Work', 'Languages', 'PC', 'Contact'];

export const comandi = {
  salta: 'Skip to the text',
  inizio: 'Y.C, back to the start',
  barra: 'How to read',
  fino: 'Read down to',
  livelli: ['Only the seven sentences', 'The explanations too', 'Everything'],
  codice: 'Code',
  indice: 'Propositions',
  lingua: { href: '/', lingua: 'it', sigla: 'IT', nome: 'IT, versione italiana' },
  scrivimi: 'Email me',
  apri: 'Open',
};

// falso e vero, come si scrivono nelle tavole
export const LETTERE = ['F', 'T'];

// Le sedici funzioni di verità di p (filosofia) e q (computer), nell'ordine del Tractatus.
export const FUNZIONI = [
  ['1111', 'always true'],
  ['0111', 'not both at once'],
  ['1011', 'if computers, then philosophy'],
  ['1101', 'if philosophy, then computers'],
  ['1110', 'philosophy or computers'],
  ['0011', 'no computers'],
  ['0101', 'no philosophy'],
  ['0110', 'either philosophy or computers, never both'],
  ['1001', 'both, or neither'],
  ['1010', 'philosophy'],
  ['1100', 'computers'],
  ['0001', 'neither philosophy nor computers'],
  ['0010', 'philosophy, without computers'],
  ['0100', 'computers, without philosophy'],
  ['1000', 'philosophy and computers'],
  ['0000', 'never true'],
];
export const CASI = [
  'philosophy yes, computers yes: true',
  'philosophy no, computers yes: true',
  'philosophy yes, computers no: true',
  'philosophy no, computers no: true',
];
export const tavola = {
  titolo: 'Truth table of proposition 1',
  p: 'philosophy',
  q: 'computers',
  frase: 'sentence 1',
  funzioni: 'The sixteen truth functions',
};
export const scheda = { numero: 'Number', fonte: 'Source', data: 'Date', limiti: 'Limits' };

export const chiSono = {
  titolo: 'I am all that is the case between philosophy and computers.',
  codice: '<main id="about">',
  attacco:
    'I work in marketing for a training school in Ancona, Italy, and I look after its websites. In my free time I build tools of my own, like Mercuriale. I’m looking for a junior role in web development or marketing.',
  progetti: 'See the projects',
  spiegazione:
    'Wittgenstein wrote sentences like this: T where they are true, F where they are false. The circle is philosophy, the square is computers, and the paper opens where the sentence is true. Change a letter and watch.',
  voci: [
    {
      testo: 'Philosophy: a bachelor’s degree from the University of Macerata.',
      codice: '<section class="studies">',
      righe: [
        ['From September 2020 to November 2024.', '<time datetime="2020-09/2024-11">'],
        ['A path in the humanities, with computers always close by.', '<p>'],
      ],
    },
    {
      testo: 'Computers: I got there on my own, one step at a time.',
      codice: '<section class="passion">',
      righe: [
        [
          'In marketing I often found myself one step away from the code: a site to edit, a layout to fix, something that broke.',
          '<p>',
        ],
        ['I stopped stopping one step short.', '<strong>'],
      ],
    },
    {
      testo: 'A picture is a model of reality.',
      codice: '<figure>',
      figura: {
        img: foto,
        alt: 'Black and white portrait of Y.C in a jacket and tie, eyes lowered and one hand in the hair',
        quadra: true,
      },
    },
  ],
};

export const siti = {
  titolo: 'A website is a fact: it opens, and it works.',
  codice: '<section id="websites">',
  perche: 'These three are online right now, in Italian: you can check.',
  voci: [
    {
      testo: 'Blue Bee Group',
      codice: '<article id="bluebeegroup">',
      dominio: 'bluebeegroup.com',
      figura: { img: bluebee, alt: 'The home page of bluebeegroup.com' },
      righe: [
        [
          'The company’s website needed renewing. I rebuilt it from scratch, so that it would say “professionals” at first glance.',
          '<p class="challenge">',
        ],
        ['Page structure, WordPress theme, copy and basic SEO.', '<p class="what-i-did">'],
        ['The company uses it every day with clients and partners.', '<p class="result">'],
      ],
    },
    {
      testo: 'Easy Training',
      codice: '<article id="easy-training">',
      dominio: 'easy-training.it',
      figura: { img: easy, alt: 'The home page of easy-training.it' },
      righe: [
        [
          'Anyone looking for a vocational course should find it quickly: the structure starts from there.',
          '<p class="challenge">',
        ],
        [
          'Page architecture, a customised theme, the same care on computers and phones.',
          '<p class="what-i-did">',
        ],
        ['It is made to be updated without me.', '<p class="result">'],
      ],
    },
    {
      testo: 'Master Generation',
      codice: '<article id="master-generation">',
      dominio: 'mastergeneration.it',
      figura: { img: master, alt: 'The home page of mastergeneration.it' },
      righe: [
        [
          'The site was already there, but some pages didn’t explain the programmes well.',
          '<p class="challenge">',
        ],
        ['I reworked layout and copy, and added the “About us” page.', '<p class="what-i-did">'],
        [
          'Now teachers can be filtered by programme, and a fixed bar leads to the form for asking about a course.',
          '<p class="result">',
        ],
      ],
    },
  ],
};

export const progetti = {
  titolo: 'No number without a source, a date and stated limits.',
  codice: '<section id="projects">',
  attacco:
    'That is the rule of Mercuriale, the site I work on in my free time. Here is a number that follows it: pick a country.',
  fonte: 'European Commission, Weekly Oil Bulletin',
  limiti: 'National average: the station round the corner may charge more or less',
  gruppo: 'A litre of petrol, country by country',
  // il nome del paese e come sta nella frase; {prezzo}, {dove}, {imposte} e {data} li riempie la pagina
  paesi: {
    Italy: ['Italy', 'in Italy'],
    France: ['France', 'in France'],
    Germany: ['Germany', 'in Germany'],
    Spain: ['Spain', 'in Spain'],
    Poland: ['Poland', 'in Poland'],
    Netherlands: ['Netherlands', 'in the Netherlands'],
  },
  prezzo: '€{prezzo}',
  frase: 'for a litre of petrol {dove}. {imposte}% of it is tax: the red part of the bar.',
  fraseDatata:
    'for a litre of petrol {dove}. On {data}, {imposte}% of the price was tax: the red part of the bar.',
  voci: [
    {
      testo: 'Mercuriale brings together the prices we pay every day.',
      codice: '<article id="mercuriale">',
      righe: [
        [
          'Fuel, electricity and gas, inflation, ships in the straits: the data is public, but scattered across agencies, formats and languages.',
          '<p>',
        ],
        ['The site queries its sources on its own and keeps a public log of every update.', '<p>'],
        ['When a figure is old, it says so.', '<strong>'],
      ],
      link: [
        [MERCURIALE, 'Open Mercuriale (in Italian)'],
        ['https://github.com/drakekluser99/Mercuriale', 'Read the code'],
      ],
    },
    {
      testo: 'Its map opens up Italy’s 107 provinces, town by town.',
      codice: '<canvas id="italy">',
      num: '107|mappa',
      figura: {
        img: italia,
        alt: 'Mercuriale’s 3D map: the Italian provinces in relief, coloured by the price of petrol',
      },
      righe: [
        [
          'Petrol and diesel, self-service and attended: these are the prices every station reports to the Italian government.',
          '<p>',
        ],
        ['It is built with Next.js and TypeScript, on a Postgres database.', '<script type="module">'],
      ],
      link: [[MERCURIALE + 'italia', 'Open the map']],
    },
    {
      testo: 'Mezase keeps count of CME credits.',
      codice: '<article id="mezase">',
      num: '44|corsi',
      righe: [
        [
          'It is an app for healthcare professionals in Italy, who must keep training: it records the courses they’ve taken, says how many credits are missing and finds free courses.',
          '<p>',
        ],
        ['No account and no ads: the data stays on the phone.', '<p>'],
      ],
      scheda: {
        numero: ['44', ' free courses in the catalogue'],
        fonte: 'The official websites of the organisers, read one by one',
        giorno: '2026-12-20',
        limiti: 'Dates and places change: check again before signing up',
      },
      link: [
        ['https://drakekluser99.github.io/mezase/', 'Open Mezase (in Italian)'],
        ['https://github.com/drakekluser99/mezase-catalogo', 'See the catalogue'],
      ],
    },
  ],
};

export const lavoro = {
  titolo: 'My work is making things clear.',
  codice: '<section id="work">',
  perche: 'Putting ideas in order comes before the tools.',
  // anni in decimali: 2020.67 è settembre 2020. La barra senza fine arriva a oggi.
  tempo: {
    alt: 'Timeline: degree from September 2020 to November 2024, Master from May to November 2025, Blue Bee Group from May 2025 to today.',
    anni: [2021, 2022, 2023, 2024, 2025, 2026, 2027],
    corsie: [
      { nome: 'Philosophy degree', classe: 'laurea', dentro: true, da: 2020.67, a: 2024.88 },
      { nome: 'Master', classe: 'master', da: 2025.33, a: 2025.88 },
      { nome: 'Blue Bee Group', classe: 'lavoro', da: 2025.33 },
    ],
  },
  voci: [
    {
      testo: 'Junior Marketing & Communication, Blue Bee Group.',
      codice: '<article class="role">',
      righe: [
        ['From May 2025 to today.', '<time datetime="2025-05">'],
        [
          'Social media content, Google and Meta campaigns with their landing pages, WordPress websites.',
          '<ul>',
        ],
        ['The business school’s members’ area: WordPress behind, Next.js in front.', '<li>'],
        ['HubSpot, connected to Meta’s Conversions API.', '<li>'],
      ],
    },
    {
      testo: 'Master in Web Marketing, a specialisation programme at Master Generation.',
      codice: '<article class="education">',
      righe: [['From May to November 2025, alongside work.', '<time datetime="2025-05/2025-11">']],
    },
    {
      testo: 'Bachelor’s degree in Philosophy.',
      codice: '<article class="education">',
      righe: [
        [
          'From September 2020 to November 2024, University of Macerata.',
          '<time datetime="2020-09/2024-11">',
        ],
      ],
    },
  ],
};

export const linguaggi = {
  titolo: 'The limits of my language mean the limits of my world. I\u00a0am\u00a0moving\u00a0them.',
  codice: '<section id="languages">',
  perche: 'Either one is enough to widen the world. I use both.',
  voci: [
    {
      testo: 'With two words you can say sixteen different things, and not one more.',
      codice: '<fieldset>',
      laboratorio: ['Here they all are. Touch one: the sheet says it in paper.', '<legend>'],
    },
    {
      testo: 'WordPress: I build sites with it that other people use every day.',
      codice: '<li class="solid">',
      righe: [['Structure, theme, content, basic SEO, going live.', '<p>']],
    },
    {
      testo: 'HTML, CSS and JavaScript: I’m studying them, with certifications in sight.',
      codice: '<li class="in-progress">',
      righe: [['This page is a nested list. Press Code, at the top, and you’ll see it.', '<ol>']],
    },
    {
      testo: 'Next.js and TypeScript: Mercuriale runs on them.',
      codice: '<li class="now">',
      righe: [
        ['Right now I’m going deeper into rendering, caching and Server Actions.', '<script type="module">'],
      ],
    },
    {
      testo: 'Cybersecurity: I train on TryHackMe.',
      codice: '<li class="next">',
      righe: [['The goal is the CompTIA Security+ certification.', '<input type="password">']],
    },
  ],
};

export const pc = {
  titolo: 'The general form of a PC is this.',
  codice: '<section id="pc">',
  attacco: [
    'I built mine myself, piece by piece. Here paper is no longer enough',
    ': scroll, and it opens',
    '.',
  ],
  alt: 'Three-dimensional model of the PC coming apart: processor, drive, graphics card, memory, power supply and motherboard',
  nota: 'It taught me more practical things than any course: understanding how components talk to each other, solving problems on my own, not being afraid to open the black box.',
  tasto: { spento: 'Rebuild and power on', acceso: 'Power off and take apart' },
  serigrafia: 'Built by hand, Y.C',
  // `id` è il nome che il modello 3D usa per lo stesso pezzo
  pezzi: [
    {
      id: 'cpu',
      lato: 'sin',
      nome: 'AMD Ryzen 5 5600X',
      cosa: 'The processor. Every calculation passes through here.',
    },
    {
      id: 'ssd',
      lato: 'sin',
      nome: 'SK Hynix NVMe, 1\u00a0TB',
      cosa: 'The drive: system, files and programs on a card as long as a finger.',
    },
    {
      id: 'gpu',
      lato: 'sin',
      nome: 'AMD Radeon RX 6650 XT',
      cosa: 'The graphics card, three fans. It also helps when I work with images and websites.',
    },
    {
      id: 'ram',
      lato: 'des',
      nome: 'Kingston Fury, 16\u00a0GB DDR4',
      cosa: 'The memory, at 3600\u00a0MHz: the more there is, the more programs stay open.',
    },
    {
      id: 'motherboard',
      lato: 'des',
      nome: 'ASUS TUF B550M\u2060-\u2060Plus',
      cosa: 'The motherboard: it lets all the others talk to each other.',
    },
    {
      id: 'psu',
      lato: 'des',
      nome: 'Sharkoon Gold, 650\u00a0W',
      cosa: 'The power supply: mains current goes in, stable power comes out.',
    },
  ],
};

export const contatti = {
  titolo: 'What we could not speak about here, we must write about.',
  codice: '<a href="mailto:">',
  attacco:
    'I’m looking for a junior role in web development or digital marketing, better still one halfway between the two. I also take on small freelance jobs: WordPress sites and landing pages. I usually reply within 24\u00a0hours.',
  perche: 'The rest we can talk about.',
  profili: [
    ['https://www.linkedin.com/in/yuri-copparini/', 'LinkedIn'],
    ['https://github.com/drakekluser99', 'GitHub'],
  ],
  nota: 'The numbering and the truth tables come from Ludwig Wittgenstein’s Tractatus Logico-Philosophicus, 1921. The typeface is called Wittgenstein too: Jörg Drees designed it.',
};

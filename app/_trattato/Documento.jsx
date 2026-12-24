// Quello che le due lingue hanno in comune fuori dalla pagina: <html>, metadata e dati strutturati.
const SITO = 'https://yuricopparini.vercel.app/';

export const metadatiDi = ({ og, indirizzo, titolo, descrizione, anteprima }) => ({
  metadataBase: new URL(SITO),
  title: titolo,
  description: descrizione,
  openGraph: {
    type: 'website',
    locale: og,
    url: new URL(indirizzo, SITO).href,
    title: titolo,
    description: descrizione,
    images: [{ ...anteprima, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: titolo,
    description: descrizione,
    images: [anteprima.url],
  },
});

// Solo per le due home: dice ai motori di ricerca che sono la stessa pagina in due lingue.
export const traduzioniDi = ({ indirizzo }) => ({
  alternates: { canonical: indirizzo, languages: { it: '/', en: '/en', 'x-default': '/en' } },
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yuri Copparini',
  alternateName: 'Y.C',
  url: SITO,
  jobTitle: 'Junior Marketing & Communication / Web Developer in training',
  worksFor: { '@type': 'Organization', name: 'Blue Bee Group' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Università degli Studi di Macerata' },
  knowsAbout: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Next.js', 'Vercel'],
  sameAs: [
    'https://github.com/drakekluser99',
    'https://github.com/ycopparinibluebee',
    'https://www.linkedin.com/in/yuri-copparini/',
  ],
};

export default function Documento({ lingua, children }) {
  return (
    <html lang={lingua}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

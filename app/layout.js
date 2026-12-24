const SITO = 'https://yuricopparini.vercel.app/';
const TITOLO = 'Y.C, tra la filosofia e i computer';
const DESCRIZIONE =
  'Portfolio di Yuri Copparini: siti in WordPress, progetti in Next.js come Mercuriale e Mezase, marketing e una laurea in Filosofia. Sette frasi su sette fogli di carta.';

export const metadata = {
  metadataBase: new URL(SITO),
  title: TITOLO,
  description: DESCRIZIONE,
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: SITO,
    title: TITOLO,
    description: DESCRIZIONE,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'La prima pagina del portfolio di Y.C' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITOLO,
    description: DESCRIZIONE,
    images: ['/og-image.jpg'],
  },
};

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

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

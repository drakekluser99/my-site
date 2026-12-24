import { Sometype_Mono, Wittgenstein } from 'next/font/google';
import Trattato from './_trattato/Trattato';
import './_trattato/trattato.css';

const testo = Wittgenstein({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--testo' });
const mono = Sometype_Mono({ subsets: ['latin'], variable: '--mono', preload: false });

export const viewport = { themeColor: '#ffd21a' };

export default function Home() {
  return (
    <div className={`trattato ${testo.variable} ${mono.variable}`}>
      <Trattato />
    </div>
  );
}

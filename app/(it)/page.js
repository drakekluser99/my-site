import * as italiano from '../_trattato/contenuti';
import { traduzioniDi } from '../_trattato/Documento';
import Trattato from '../_trattato/Trattato';

export const metadata = traduzioniDi(italiano.sito);
export const viewport = { themeColor: '#ffd21a' };

export default function Home() {
  return <Trattato c={italiano} />;
}

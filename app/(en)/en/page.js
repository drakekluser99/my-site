import * as inglese from '../../_trattato/contenuti.en';
import { traduzioniDi } from '../../_trattato/Documento';
import Trattato from '../../_trattato/Trattato';

export const metadata = traduzioniDi(inglese.sito);
export const viewport = { themeColor: '#ffd21a' };

export default function HomeInglese() {
  return <Trattato c={inglese} />;
}

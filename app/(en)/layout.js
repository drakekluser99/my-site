import { sito } from '../_trattato/contenuti.en';
import Documento, { metadatiDi } from '../_trattato/Documento';

export const metadata = metadatiDi(sito);

export default function LayoutInglese({ children }) {
  return <Documento lingua="en">{children}</Documento>;
}

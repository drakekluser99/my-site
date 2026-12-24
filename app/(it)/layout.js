import { sito } from '../_trattato/contenuti';
import Documento, { metadatiDi } from '../_trattato/Documento';

export const metadata = metadatiDi(sito);

export default function LayoutItaliano({ children }) {
  return <Documento lingua="it">{children}</Documento>;
}

'use client';

import { useEffect } from 'react';
import { avvia } from './motore';

// Il testo lo scrive il server. Dopo l'idratazione il motore prende in mano la pagina:
// disegna la carta, muove i titoli e risponde ai comandi. React non la ridisegna più.
export default function Motore({ lettere }) {
  useEffect(() => {
    const controllo = new AbortController();
    avvia(controllo.signal, lettere);
    return () => controllo.abort();
  }, [lettere]);
  return null;
}

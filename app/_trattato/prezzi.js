// I prezzi della benzina arrivano da Mercuriale e si aggiornano da soli, al massimo due volte al giorno.
// Se il servizio non risponde, o manda qualcosa di strano, la pagina usa l'ultima rilevazione controllata a mano.
const FONTE = 'https://mercuriale.vercel.app/api/data';

// La quota di imposte non è nell'API: resta quella letta su Mercuriale, con la sua data.
export const RILEVAZIONE = '2026-12-21';
const PAESI = [
  { chiave: 'Italy', prezzo: 1.868, imposte: 54.1 },
  { chiave: 'France', prezzo: 1.934, imposte: 52.3 },
  { chiave: 'Germany', prezzo: 1.904, imposte: 50.8 },
  { chiave: 'Spain', prezzo: 1.428, imposte: 36.5 },
  { chiave: 'Poland', prezzo: 1.311, imposte: 33.8 },
  { chiave: 'Netherlands', prezzo: 2.088, imposte: 58 },
];

// `formato` è la lingua di numeri e date: 'it-IT' o 'en-GB'
export const dataLunga = (giorno, formato) =>
  new Intl.DateTimeFormat(formato, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(giorno));
export const conDecimali = (numero, formato, minimo, massimo = minimo) =>
  new Intl.NumberFormat(formato, { minimumFractionDigits: minimo, maximumFractionDigits: massimo }).format(
    numero,
  );

const pronti = (giorno, prezzi) => ({
  giorno,
  paesi: PAESI.map((p, i) => ({ chiave: p.chiave, prezzo: prezzi[i], imposte: p.imposte })),
});

export async function leggiPrezzi() {
  const riserva = pronti(
    RILEVAZIONE,
    PAESI.map((p) => p.prezzo),
  );
  try {
    const risposta = await fetch(FONTE, { next: { revalidate: 43200 }, signal: AbortSignal.timeout(6000) });
    if (!risposta.ok) return riserva;
    const { fuelPrices } = await risposta.json();
    const righe = PAESI.map((p) => fuelPrices.find((r) => r.region === p.chiave && r.fuelType === 'petrol'));
    // servono tutti e sei, in euro, plausibili e della stessa settimana
    const giorno = righe[0]?.recordedAt?.slice(0, 10);
    const buone = righe.every(
      (r) => r?.currency === 'EUR' && r.price > 0.5 && r.price < 5 && r.recordedAt.slice(0, 10) === giorno,
    );
    return buone && giorno >= RILEVAZIONE
      ? pronti(
          giorno,
          righe.map((r) => r.price),
        )
      : riserva;
  } catch {
    return riserva;
  }
}

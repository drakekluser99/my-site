// I prezzi della benzina arrivano da Mercuriale e si aggiornano da soli, al massimo due volte al giorno.
// Se il servizio non risponde, o manda qualcosa di strano, la pagina usa l'ultima rilevazione controllata a mano.
const FONTE = 'https://mercuriale.vercel.app/api/data';

// La quota di imposte non è nell'API: resta quella letta su Mercuriale, con la sua data.
export const RILEVAZIONE = '2026-12-21';
const PAESI = [
  { nome: 'Italia', dove: 'in Italia', chiave: 'Italy', prezzo: 1.868, imposte: 54.1 },
  { nome: 'Francia', dove: 'in Francia', chiave: 'France', prezzo: 1.934, imposte: 52.3 },
  { nome: 'Germania', dove: 'in Germania', chiave: 'Germany', prezzo: 1.904, imposte: 50.8 },
  { nome: 'Spagna', dove: 'in Spagna', chiave: 'Spain', prezzo: 1.428, imposte: 36.5 },
  { nome: 'Polonia', dove: 'in Polonia', chiave: 'Poland', prezzo: 1.311, imposte: 33.8 },
  { nome: 'Paesi Bassi', dove: 'nei Paesi Bassi', chiave: 'Netherlands', prezzo: 2.088, imposte: 58 },
];

const tre = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const uno = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 });
const lungo = new Intl.DateTimeFormat('it-IT', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
export const dataLunga = (giorno) => lungo.format(new Date(giorno));

const pronti = (giorno, prezzi) => ({
  giorno,
  paesi: PAESI.map((p, i) => ({
    nome: p.nome,
    dove: p.dove,
    prezzo: tre.format(prezzi[i]),
    imposte: uno.format(p.imposte),
    quota: p.imposte / 100,
  })),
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

import { Sometype_Mono, Wittgenstein } from 'next/font/google';
import { Esterno, Foglio, Funzione, Laboratorio, Scheda, Tavola, Testo, Voce, nomeDi } from './Foglio';
import Motore from './Motore';
import { RILEVAZIONE, conDecimali, dataLunga, leggiPrezzi } from './prezzi';
import './trattato.css';

const testo = Wittgenstein({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--testo' });
const mono = Sometype_Mono({ subsets: ['latin'], variable: '--mono', preload: false });

// `c` sono i testi della lingua scelta: `contenuti.js` per la home, `contenuti.en.js` per /en
export default async function Trattato({ c }) {
  const prezzi = await leggiPrezzi();
  return (
    <div className={`trattato ${testo.variable} ${mono.variable}`}>
      <canvas id="tela" aria-hidden="true" />
      <Comandi c={c} />
      <main>
        <ChiSono c={c} />
        <Siti c={c} />
        <Progetti c={c} {...prezzi} />
        <Lavoro c={c} />
        <Linguaggi c={c} />
        <Computer c={c} />
        <Contatti c={c} />
      </main>
      <Motore lettere={c.LETTERE} />
    </div>
  );
}

function Comandi({ c }) {
  const { salta, inizio, barra, fino, livelli, codice, indice, lingua } = c.comandi;
  return (
    <>
      <a className="salta" href="#p1">
        {salta}
      </a>
      <a className="firma" href="#p1" aria-label={inizio}>
        Y.C
      </a>
      <div className="barra" role="group" aria-label={barra}>
        <fieldset>
          <legend>{fino}</legend>
          {['1', '1.1', '1.11'].map((segno, i) => (
            <label key={segno}>
              <input
                type="radio"
                name="prof"
                value={i + 1}
                defaultChecked={i === 2}
                aria-label={livelli[i]}
              />
              <span>{segno}</span>
            </label>
          ))}
        </fieldset>
        <button type="button" id="codice" aria-pressed="false">
          {codice}
        </button>
        {/* cambia il layout radice, quindi la pagina si ricarica comunque; il motore aggiunge la sezione (#p3) */}
        <a
          className="lingua"
          href={lingua.href}
          hrefLang={lingua.lingua}
          lang={lingua.lingua}
          aria-label={lingua.nome}
        >
          {lingua.sigla}
        </a>
      </div>
      <nav className="indice" aria-label={indice}>
        <i className="quadrato" aria-hidden="true" />
        {c.INDICE.map((nome, i) => (
          <a href={`#p${i + 1}`} key={nome}>
            <b>{i + 1}</b>
            <span>{nome}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

function ChiSono({ c }) {
  const s = c.chiSono;
  return (
    <Foglio
      n={1}
      f="1000"
      sezione={s}
      col={4}
      colm={5}
      capo={
        <>
          <p className="attacco">{s.attacco}</p>
          <div className="azioni">
            <a className="bottone pieno" href="#p3">
              {s.progetti}
            </a>
            <a className="bottone" href="#p7">
              {c.comandi.scrivimi}
            </a>
          </div>
          <div className="spiega">
            <Tavola c={c} f="1000" />
            <div>
              <p>
                <output className="nome">{nomeDi(c, '1000')}</output>
              </p>
              <p>{s.spiegazione}</p>
            </div>
          </div>
        </>
      }
    >
      {s.voci.map((v, i) => (
        <Voce c={c} key={i} n={`1.${i + 1}`} voce={v} passo={v.figura && 'passo'} img={v.figura && 0} />
      ))}
    </Foglio>
  );
}

function Siti({ c }) {
  const s = c.siti;
  return (
    <Foglio
      n={2}
      f="1111"
      sezione={s}
      col={4}
      colm={5}
      sim
      capo={<Funzione c={c} f="1111" perche={s.perche} />}
    >
      {s.voci.map((v, i) => (
        <Voce
          c={c}
          key={v.dominio}
          n={`2.${i + 1}`}
          voce={{ ...v, link: [[`https://${v.dominio}`, `${c.comandi.apri} ${v.dominio}`]] }}
          passo="passo alto"
          img={i + 1}
        />
      ))}
    </Foglio>
  );
}

function Progetti({ c, giorno, paesi }) {
  const s = c.progetti;
  const { formato } = c.sito;
  const pronti = paesi.map(({ chiave, prezzo, imposte }) => {
    const [nome, dove] = s.paesi[chiave];
    const inPrezzo = conDecimali(prezzo, formato, 3);
    return {
      nome,
      dove,
      prezzo: inPrezzo,
      imposte: conDecimali(imposte, formato, 0, 1),
      inciso: `${inPrezzo}|${(imposte / 100).toFixed(3)}`,
    };
  });
  const [primo] = pronti;
  const valori = { ...primo, data: dataLunga(RILEVAZIONE, formato) };
  return (
    <Foglio
      n={3}
      f="1101"
      sezione={s}
      col={20}
      colm={20}
      capo={
        <>
          <p className="attacco">{s.attacco}</p>
          <div className="paesi" role="group" aria-label={s.gruppo}>
            {pronti.map((p) => (
              <button
                type="button"
                className="paese"
                key={p.nome}
                data-num={p.inciso}
                data-prezzo={p.prezzo}
                data-dove={p.dove}
                data-imposte={p.imposte}
                aria-pressed={p === primo}
              >
                {p.nome}
              </button>
            ))}
          </div>
          <Scheda c={c} fonte={s.fonte} giorno={giorno} limiti={s.limiti}>
            <output className="prezzo">
              <b>
                <Frase modello={s.prezzo} valori={valori} />
              </b>{' '}
              <Frase modello={giorno === RILEVAZIONE ? s.frase : s.fraseDatata} valori={valori} />
            </output>
          </Scheda>
        </>
      }
    >
      {s.voci.map((v, i) => (
        <Voce
          c={c}
          key={i}
          n={`3.${i + 1}`}
          voce={v}
          passo="passo alto"
          num={i === 0 ? primo.inciso : undefined}
          img={v.figura && 4}
        />
      ))}
    </Foglio>
  );
}

// Riempie i {campi} di una frase. Il motore li riscrive quando si sceglie un altro paese.
function Frase({ modello, valori }) {
  return modello.split(/\{(\w+)\}/).map((pezzo, i) =>
    i % 2 ? (
      <span key={i} data-campo={pezzo}>
        {valori[pezzo]}
      </span>
    ) : (
      pezzo
    ),
  );
}

function Lavoro({ c }) {
  const s = c.lavoro;
  const { alt, corsie, anni } = s.tempo;
  return (
    <Foglio
      n={4}
      f="1010"
      sezione={s}
      col={3}
      colm={6}
      capo={
        <>
          <Funzione c={c} f="1010" perche={s.perche} />
          <div className="tempo" role="img" aria-label={alt}>
            {corsie.map((b) => (
              <div className="corsia" key={b.nome}>
                {/* la barra di oggi viene allungata dal motore, con la data del visitatore */}
                <b
                  className={b.classe}
                  id={b.a ? undefined : 'oggi'}
                  style={{ '--a': b.da, '--b': b.a ?? 2026.98 }}
                >
                  {b.dentro ? b.nome : <span>{b.nome}</span>}
                </b>
              </div>
            ))}
            <div className="anni">
              {anni.map((a) => (
                <span key={a} style={{ '--a': a }}>
                  {a}
                </span>
              ))}
            </div>
          </div>
        </>
      }
    >
      {s.voci.map((v, i) => (
        <Voce c={c} key={i} n={`4.${i + 1}`} voce={v} />
      ))}
    </Foglio>
  );
}

function Linguaggi({ c }) {
  const s = c.linguaggi;
  return (
    <Foglio
      n={5}
      f="1110"
      sezione={s}
      col={4}
      colm={5}
      sim
      capo={<Funzione c={c} f="1110" perche={s.perche} />}
    >
      {s.voci.map((v, i) => (
        <Voce c={c} key={i} n={`5.${i + 1}`} voce={v}>
          {v.laboratorio && <Laboratorio c={c} scelta="1110" />}
        </Voce>
      ))}
    </Foglio>
  );
}

// Qui la carta sparisce: il modello 3D lo disegna `pc.js`, caricato solo quando ci si avvicina.
function Computer({ c }) {
  const s = c.pc;
  return (
    <section
      className="foglio macchina"
      id="p6"
      data-f="1100"
      data-col={1}
      data-colm={1}
      tabIndex={-1}
      aria-labelledby="t6"
    >
      <div className="finestra" hidden />
      <div className="palco">
        <div className="testa6">
          <h2 className="tesi" id="t6">
            <span className="n">6</span>
            <Testo codice={s.codice}>{s.titolo}</Testo>
          </h2>
          <div className="resto">
            <p className="attacco">
              {s.attacco[0]}
              <span className="mosso">{s.attacco[1]}</span>
              {s.attacco[2]}
            </p>
          </div>
        </div>
        <div className="scena">
          <canvas id="pc" role="img" aria-label={s.alt} data-serigrafia={s.serigrafia} />
          <svg className="fili" aria-hidden="true">
            {s.pezzi.map((p) => (
              <path key={p.id} pathLength="1" strokeDasharray="1" />
            ))}
          </svg>
          <ol className="lista pezzi">
            {s.pezzi.map((p, i) => (
              <li key={p.id} id={`p6-${i + 1}`} className={p.lato} data-pezzo={p.id}>
                <h3>
                  <Testo codice={`<${p.id}>`}>{p.nome}</Testo>
                </h3>
                <p>{p.cosa}</p>
              </li>
            ))}
          </ol>
          <div className="nota">
            <p>{s.nota}</p>
            <button type="button" className="bottone pieno accendi" aria-pressed="false">
              <span className="stato" data-acceso={s.tasto.acceso} data-spento={s.tasto.spento}>
                {s.tasto.spento}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contatti({ c }) {
  const s = c.contatti;
  return (
    <Foglio
      n={7}
      f="0001"
      sezione={s}
      col={10}
      colm={5}
      sim
      capo={
        <>
          <p className="attacco">{s.attacco}</p>
          <div className="azioni">
            <a className="bottone pieno" href={`mailto:${c.EMAIL}`}>
              {c.comandi.scrivimi}
            </a>
            {s.profili.map(([href, nome]) => (
              <Esterno key={nome} href={href} className="bottone">
                {nome}
              </Esterno>
            ))}
          </div>
          <Funzione c={c} f="0001" perche={s.perche} />
        </>
      }
      dopo={
        <footer>
          <p>{s.nota}</p>
        </footer>
      }
    />
  );
}

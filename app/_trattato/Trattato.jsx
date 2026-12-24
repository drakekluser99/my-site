import * as C from './contenuti';
import { Esterno, Foglio, Funzione, Laboratorio, Scheda, Tavola, Testo, Voce, nomeDi } from './Foglio';
import Motore from './Motore';
import { RILEVAZIONE, dataLunga, leggiPrezzi } from './prezzi';

export default async function Trattato() {
  const prezzi = await leggiPrezzi();
  return (
    <>
      <canvas id="tela" aria-hidden="true" />
      <Comandi />
      <main>
        <ChiSono />
        <Siti />
        <Progetti {...prezzi} />
        <Lavoro />
        <Linguaggi />
        <Computer />
        <Contatti />
      </main>
      <Motore />
    </>
  );
}

function Comandi() {
  const livelli = [
    ['1', 'Solo le sette frasi', '1'],
    ['2', 'Anche le spiegazioni', '1.1'],
    ['3', 'Tutto', '1.11'],
  ];
  return (
    <>
      <a className="salta" href="#p1">
        Salta al testo
      </a>
      <a className="firma" href="#p1" aria-label="Y.C, torna all’inizio">
        Y.C
      </a>
      <div className="barra" role="group" aria-label="Come leggere">
        <fieldset>
          <legend>Leggi fino a</legend>
          {livelli.map(([valore, nome, segno]) => (
            <label key={valore}>
              <input
                type="radio"
                name="prof"
                value={valore}
                defaultChecked={valore === '3'}
                aria-label={nome}
              />
              <span>{segno}</span>
            </label>
          ))}
        </fieldset>
        <button type="button" id="codice" aria-pressed="false">
          Codice
        </button>
      </div>
      <nav className="indice" aria-label="Proposizioni">
        <i className="quadrato" aria-hidden="true" />
        {C.INDICE.map((nome, i) => (
          <a href={`#p${i + 1}`} key={nome}>
            <b>{i + 1}</b>
            <span>{nome}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

function ChiSono() {
  const s = C.chiSono;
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
              Guarda i progetti
            </a>
            <a className="bottone" href="#p7">
              Scrivimi
            </a>
          </div>
          <div className="spiega">
            <Tavola f="1000" />
            <div>
              <p>
                <output className="nome">{nomeDi('1000')}</output>
              </p>
              <p>{s.spiegazione}</p>
            </div>
          </div>
        </>
      }
    >
      {s.voci.map((v, i) => (
        <Voce key={i} n={`1.${i + 1}`} voce={v} passo={v.figura && 'passo'} img={v.figura && 0} />
      ))}
    </Foglio>
  );
}

function Siti() {
  const s = C.siti;
  return (
    <Foglio n={2} f="1111" sezione={s} col={4} colm={5} sim capo={<Funzione f="1111" perche={s.perche} />}>
      {s.voci.map((v, i) => (
        <Voce
          key={v.dominio}
          n={`2.${i + 1}`}
          voce={{ ...v, link: [[`https://${v.dominio}`, `Apri ${v.dominio}`]] }}
          passo="passo alto"
          img={i + 1}
        />
      ))}
    </Foglio>
  );
}

function Progetti({ giorno, paesi }) {
  const s = C.progetti;
  const inciso = (p) => `${p.prezzo}|${p.quota.toFixed(3)}`;
  const [primo] = paesi;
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
          <div className="paesi" role="group" aria-label="Un litro di benzina, paese per paese">
            {paesi.map((p) => (
              <button
                type="button"
                className="paese"
                key={p.nome}
                data-num={inciso(p)}
                data-prezzo={p.prezzo}
                data-dove={p.dove}
                data-imposte={p.imposte}
                aria-pressed={p === primo}
              >
                {p.nome}
              </button>
            ))}
          </div>
          <Scheda fonte={s.fonte} giorno={giorno} limiti={s.limiti}>
            <output className="prezzo">
              <b>
                <span data-campo="prezzo">{primo.prezzo}</span>&nbsp;€
              </b>{' '}
              per un litro di benzina <span data-campo="dove">{primo.dove}</span>.{' '}
              {giorno === RILEVAZIONE ? 'Il ' : `Al ${dataLunga(RILEVAZIONE)} il `}
              <span data-campo="imposte">{primo.imposte}</span>%{' '}
              {giorno === RILEVAZIONE ? 'sono imposte' : 'erano imposte'}: è la parte rossa della barra.
            </output>
          </Scheda>
        </>
      }
    >
      {s.voci.map((v, i) => (
        <Voce
          key={i}
          n={`3.${i + 1}`}
          voce={v}
          passo="passo alto"
          num={i === 0 ? inciso(primo) : undefined}
          img={v.figura && 4}
        />
      ))}
    </Foglio>
  );
}

function Lavoro() {
  const s = C.lavoro;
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
          <Funzione f="1010" perche={s.perche} />
          <div className="tempo" role="img" aria-label={alt}>
            {corsie.map((c) => (
              <div className="corsia" key={c.nome}>
                {/* la barra di oggi viene allungata dal motore, con la data del visitatore */}
                <b
                  className={c.classe}
                  id={c.a ? undefined : 'oggi'}
                  style={{ '--a': c.da, '--b': c.a ?? 2026.98 }}
                >
                  {c.dentro ? c.nome : <span>{c.nome}</span>}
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
        <Voce key={i} n={`4.${i + 1}`} voce={v} />
      ))}
    </Foglio>
  );
}

function Linguaggi() {
  const s = C.linguaggi;
  return (
    <Foglio n={5} f="1110" sezione={s} col={4} colm={5} sim capo={<Funzione f="1110" perche={s.perche} />}>
      {s.voci.map((v, i) => (
        <Voce key={i} n={`5.${i + 1}`} voce={v}>
          {v.laboratorio && <Laboratorio scelta="1110" />}
        </Voce>
      ))}
    </Foglio>
  );
}

// Qui la carta sparisce: il modello 3D lo disegna `pc.js`, caricato solo quando ci si avvicina.
function Computer() {
  const s = C.pc;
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
          <canvas id="pc" role="img" aria-label={s.alt} />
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
              <span className="stato">Rimonta e accendi</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contatti() {
  const s = C.contatti;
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
            <a className="bottone pieno" href={`mailto:${C.EMAIL}`}>
              Scrivimi
            </a>
            {s.profili.map(([href, nome]) => (
              <Esterno key={nome} href={href} className="bottone">
                {nome}
              </Esterno>
            ))}
          </div>
          <Funzione f="0001" perche={s.perche} />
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

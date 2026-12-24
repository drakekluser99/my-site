// I mattoni della pagina: un foglio per proposizione, con le voci numerate e le tavole di verità.
// Sono componenti server: il testo è già tutto nell'HTML, `motore.js` lo anima soltanto.
// `c` sono i testi della lingua della pagina: `contenuti.js` o `contenuti.en.js`.
import { Fragment } from 'react';
import { dataLunga } from './prezzi';

export function Testo({ codice, children }) {
  return (
    <span className="t" data-c={codice}>
      {children}
    </span>
  );
}

// Il primo titolo sale parola per parola già in CSS, senza aspettare il JavaScript.
function Parole({ testo }) {
  return testo.split(' ').map((parola, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="w">
        <i style={{ '--i': i }}>{parola}</i>
      </span>
    </Fragment>
  ));
}

export function Foglio({ n, f, sezione, col, colm, sim, capo, dopo, children }) {
  const Titolo = n === 1 ? 'h1' : 'h2';
  return (
    <section
      className="foglio"
      id={`p${n}`}
      data-f={f}
      data-col={col}
      data-colm={colm}
      data-sim={sim ? '' : undefined}
      tabIndex={-1}
      aria-labelledby={`t${n}`}
    >
      <div className="finestra" aria-hidden="true" />
      <div className="colonna">
        <Titolo className="tesi" id={`t${n}`}>
          <span className="n">{n}</span>
          <Testo codice={sezione.codice}>
            {n === 1 ? <Parole testo={sezione.titolo} /> : sezione.titolo}
          </Testo>
        </Titolo>
        <div className="resto">{capo}</div>
        {children && <ol className="lista">{children}</ol>}
      </div>
      {dopo}
    </section>
  );
}

export function Voce({ c, n, voce, passo, num, img, children }) {
  const id = `p${n.replace('.', '-')}`;
  const { testo, codice, righe, laboratorio, figura, scheda, link } = voce;
  const righeNumerate = laboratorio
    ? [
        [
          `${n}01`,
          <>
            <Testo codice={laboratorio[1]}>{laboratorio[0]}</Testo>
            {children}
          </>,
        ],
      ]
    : righe?.map(([frase, tag], i) => [
        `${n}${i + 1}`,
        <Testo key={i} codice={tag}>
          {frase}
        </Testo>,
      ]);
  return (
    <li className={`l2 ${passo ?? ''}`.trim()} id={id} data-img={img} data-num={num ?? voce.num}>
      <span className="n">{n}</span>
      <div className="v">
        <h3>
          {righeNumerate ? (
            <button type="button" className="apri" aria-expanded="true" aria-controls={`${id}s`}>
              <Testo codice={codice}>{testo}</Testo>
              <i className="piu" aria-hidden="true" />
            </button>
          ) : (
            <Testo codice={codice}>{testo}</Testo>
          )}
        </h3>
        {figura && <Figura {...figura} />}
        {righeNumerate && (
          <div className="sotto" id={`${id}s`}>
            <ol>
              {righeNumerate.map(([numero, corpo]) => (
                <li className="l3" key={numero}>
                  <span className="n">{numero}</span>
                  <div>{corpo}</div>
                </li>
              ))}
            </ol>
          </div>
        )}
        {scheda && (
          <Scheda c={c} stretta fonte={scheda.fonte} giorno={scheda.giorno} limiti={scheda.limiti}>
            <b>{scheda.numero[0]}</b>
            {scheda.numero[1]}
          </Scheda>
        )}
        {link && (
          <p className="vai">
            {link.map(([href, nome], i) => (
              <Fragment key={href}>
                {i > 0 && ' '}
                <Esterno href={href}>{nome}</Esterno>
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

export function Esterno({ href, className, children }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function Figura({ img, alt, quadra }) {
  return (
    <span className={quadra ? 'fig quadra' : 'fig'}>
      {/* <img> semplice, non next/image: lo stesso file diventa anche la texture della carta */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img.src} alt={alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
    </span>
  );
}

export function Scheda({ c, stretta, fonte, giorno, limiti, children }) {
  return (
    <dl className={stretta ? 'scheda stretta' : 'scheda'}>
      <div>
        <dt>{c.scheda.numero}</dt>
        <dd>{children}</dd>
      </div>
      <div>
        <dt>{c.scheda.fonte}</dt>
        <dd>{fonte}</dd>
      </div>
      <div>
        <dt>{c.scheda.data}</dt>
        <dd>
          <time dateTime={giorno}>{dataLunga(giorno, c.sito.formato)}</time>
        </dd>
      </div>
      <div>
        <dt>{c.scheda.limiti}</dt>
        <dd>{limiti}</dd>
      </div>
    </dl>
  );
}

/* ---------- le tavole di verità ---------- */
const lettere = (c, f) =>
  [...f].map((v, i) => (
    <button type="button" className="vf" key={i} data-i={i} aria-pressed={v === '1'} aria-label={c.CASI[i]}>
      {c.LETTERE[v]}
    </button>
  ));

export function Funzione({ c, f, perche }) {
  return (
    <div className="funzione">
      <div className="formula">
        <span className="par">(</span>
        {lettere(c, f)}
        <span className="par">)</span>
        <span className="pq" aria-hidden="true">
          (<i>p</i>, <i>q</i>)
        </span>
      </div>
      <p>
        <output className="nome">{nomeDi(c, f)}</output>
        <span className="perche">{perche}</span>
      </p>
    </div>
  );
}

export function Tavola({ c, f }) {
  const riga = (valori) => [...valori].map((v, i) => <td key={i}>{c.LETTERE[v]}</td>);
  return (
    <table className="tavola">
      <caption>{c.tavola.titolo}</caption>
      <tbody>
        <tr>
          <th scope="row">
            <i className="segno tondo" aria-hidden="true" />
            <i>p</i> {c.tavola.p}
          </th>
          {riga('1010')}
        </tr>
        <tr>
          <th scope="row">
            <i className="segno" aria-hidden="true" />
            <i>q</i> {c.tavola.q}
          </th>
          {riga('1100')}
        </tr>
        <tr className="esito">
          <th scope="row">{c.tavola.frase}</th>
          {lettere(c, f).map((b, i) => (
            <td key={i}>{b}</td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}

export const nomeDi = (c, f) => c.FUNZIONI.find(([g]) => g === f)[1];

export function Laboratorio({ c, scelta }) {
  return (
    <div className="lab" role="group" aria-label={c.tavola.funzioni}>
      {c.FUNZIONI.map(([f, nome]) => (
        <button type="button" className="gl" key={f} data-f={f} aria-pressed={f === scelta} aria-label={nome}>
          <Glifo f={f} />
        </button>
      ))}
    </div>
  );
}

function Glifo({ f }) {
  const [tutti, soloQ, soloP, nessuno] = [...f].map((v) => (v === '1' ? 'currentColor' : 'var(--sotto)'));
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path fill={nessuno} d="M4 4h92v92H4z" />
      <circle cx="40" cy="40" r="34.5" fill={soloP} />
      <path fill={soloQ} d="M30 30h61v61H30z" />
      <path fill={tutti} d="M30 30h43.02A34.5 34.5 0 0 1 30 73.02z" />
      <g fill="none" stroke="var(--sotto)" strokeWidth="3">
        <circle cx="40" cy="40" r="34.5" />
        <path d="M30 30h61v61H30z" />
      </g>
    </svg>
  );
}

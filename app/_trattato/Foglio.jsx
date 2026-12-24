// I mattoni della pagina: un foglio per proposizione, con le voci numerate e le tavole di verità.
// Sono componenti server: il testo è già tutto nell'HTML, `motore.js` lo anima soltanto.
import { Fragment } from 'react';
import { CASI, FUNZIONI } from './contenuti';
import { dataLunga } from './prezzi';

const NOMI = Object.fromEntries(FUNZIONI);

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

export function Voce({ n, voce, passo, num, img, children }) {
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
          <Scheda stretta fonte={scheda.fonte} giorno={scheda.giorno} limiti={scheda.limiti}>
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

export function Scheda({ stretta, fonte, giorno, limiti, children }) {
  return (
    <dl className={stretta ? 'scheda stretta' : 'scheda'}>
      <div>
        <dt>Numero</dt>
        <dd>{children}</dd>
      </div>
      <div>
        <dt>Fonte</dt>
        <dd>{fonte}</dd>
      </div>
      <div>
        <dt>Data</dt>
        <dd>
          <time dateTime={giorno}>{dataLunga(giorno)}</time>
        </dd>
      </div>
      <div>
        <dt>Limiti</dt>
        <dd>{limiti}</dd>
      </div>
    </dl>
  );
}

/* ---------- le tavole di verità ---------- */
const lettere = (f) =>
  [...f].map((v, i) => (
    <button
      type="button"
      className="vf"
      key={i}
      data-i={i}
      aria-pressed={v === '1'}
      aria-label={`${CASI[i]}: vera`}
    >
      {v === '1' ? 'V' : 'F'}
    </button>
  ));

export function Funzione({ f, perche }) {
  return (
    <div className="funzione">
      <div className="formula">
        <span className="par">(</span>
        {lettere(f)}
        <span className="par">)</span>
        <span className="pq" aria-hidden="true">
          (<i>p</i>, <i>q</i>)
        </span>
      </div>
      <p>
        <output className="nome">{NOMI[f]}</output>
        <span className="perche">{perche}</span>
      </p>
    </div>
  );
}

export function Tavola({ f }) {
  return (
    <table className="tavola">
      <caption>Tavola di verità della proposizione 1</caption>
      <tbody>
        <tr>
          <th scope="row">
            <i className="segno tondo" aria-hidden="true" />
            <i>p</i> filosofia
          </th>
          {['V', 'F', 'V', 'F'].map((v, i) => (
            <td key={i}>{v}</td>
          ))}
        </tr>
        <tr>
          <th scope="row">
            <i className="segno" aria-hidden="true" />
            <i>q</i> computer
          </th>
          {['V', 'V', 'F', 'F'].map((v, i) => (
            <td key={i}>{v}</td>
          ))}
        </tr>
        <tr className="esito">
          <th scope="row">la frase 1</th>
          {lettere(f).map((b, i) => (
            <td key={i}>{b}</td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}

export const nomeDi = (f) => NOMI[f];

export function Laboratorio({ scelta }) {
  return (
    <div className="lab" role="group" aria-label="Le sedici funzioni di verità">
      {FUNZIONI.map(([f, nome]) => (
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

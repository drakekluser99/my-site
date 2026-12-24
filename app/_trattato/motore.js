// Il motore della pagina. Trova nell'HTML quello che gli serve, disegna solo quando qualcosa cambia
// e si ferma del tutto quando `signal` viene interrotto. `lettere` sono falso e vero: F e V, o F e T in inglese.
import { animate as anima, remove as ferma, scrambleText as rimescola, stagger as sfalsa } from 'animejs';
import { animate as muovi, stagger as scala } from 'motion';
import { FS, VS } from './carta';

export function avvia(signal, lettere) {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const su = (el, tipo, fn, opz) => el.addEventListener(tipo, fn, { signal, ...opz });
  const osserva = (fn, opz) => {
    const o = new IntersectionObserver(fn, opz);
    signal.addEventListener('abort', () => o.disconnect());
    return o;
  };
  const radice = document.documentElement,
    calmo = matchMedia('(prefers-reduced-motion: reduce)'),
    stretto = matchMedia('(max-width: 900px)');
  const NOMI = Object.fromEntries($$('.gl[data-f]').map((b) => [b.dataset.f, b.ariaLabel]));

  /* ---------- i fogli ---------- */
  const MAX = 32,
    ALTO = 32; // al massimo 32 x 32 tessere per foglio
  const F = $$('.foglio').map((el, i) => ({
    i,
    el,
    fin: $('.finestra', el),
    f: [...el.dataset.f].map(Number),
    sim: 'sim' in el.dataset,
    v: new Float32Array(MAX * ALTO * 8),
    g: new Float32Array(MAX * ALTO * 8),
    pronto: new Float64Array(MAX * ALTO),
    inv: new Set(),
    cols: 0,
    righe: 0,
    T: 1,
    reg: [0, 0, 0, 0],
    A: 0,
    B: 0,
    img: null,
    num: null,
    vista: false,
    col: [],
    y0: 0,
    y1: 0,
    win: [0, 0, 0, 0],
  }));
  const NULLA = [0, 0, 0, 0];
  /* i numeri si intagliano a tratti, come le cifre dei prezzi alla pompa.
   ogni tessera ha un livello: 1 finestrella, 2-4 tutta aperta in una delle tinte */
  const TRATTI = {
    0: 'abcdef',
    1: 'bc',
    2: 'abged',
    3: 'abgcd',
    4: 'fgbc',
    5: 'afgcd',
    6: 'afgedc',
    7: 'abc',
    8: 'abcdefg',
    9: 'abcdfg',
  };
  function numero(s) {
    const [testo, resto] = s.num.split('|'),
      m = new Map(),
      corsi = resto === 'corsi',
      mappa = resto === 'mappa',
      x2 = corsi ? 2 : 1,
      n = corsi ? 1 : mappa ? 2 : Math.max(1, Math.min(5, Math.floor((s.righe - 8) / 2))),
      H = 2 * n + 3;
    const tot = H * x2 + (corsi ? 5 : 3),
      r0 = mappa ? s.reg[1] - 8 : Math.max(0, Math.floor((s.fin.clientHeight / s.T - tot) / 2)),
      dai = (c, r, l) => m.set((r0 + r) * MAX + 1 + c, l);
    let x = 0;
    const punto = (c, r) => {
      for (let i = 0; i < x2; i++) for (let j = 0; j < x2; j++) dai(c * x2 + i, r * x2 + j, 2);
    };
    for (const ch of testo) {
      if (ch === ',' || ch === '.') {
        punto(x, H - 1);
        if (ch === ',') punto(x, H); // la virgola scende sotto la riga, il punto inglese no
        x += 2;
        continue;
      }
      const t = TRATTI[ch],
        w = ch === '1' ? 0 : 2;
      for (const q of t) {
        if ('agd'.includes(q))
          for (let i = 0; i <= w; i++) punto(x + i, q === 'a' ? 0 : q === 'g' ? n + 1 : H - 1);
        else {
          const alto = q === 'b' || q === 'f';
          for (let r = alto ? 0 : n + 1; r <= (alto ? n + 1 : H - 1); r++)
            punto(x + (q === 'b' || q === 'c' ? w : 0), r);
        }
      }
      x += w + 2;
    }
    if (corsi) for (let i = 0; i < +testo; i++) dai(i % 18, H * 2 + 2 + Math.floor(i / 18), 1);
    else if (!mappa) for (let i = 0; i < 18; i++) dai(i, H + 2, i < Math.round(18 * resto) ? 3 : 4);
    return m;
  }
  const caso = (c, r) => {
    const x = Math.sin(c * 12.98 + r * 78.23) * 43758.5;
    return x - Math.floor(x);
  };

  function misura() {
    for (const s of F) {
      const w = s.fin.clientWidth,
        h = s.fin.clientHeight,
        cols = +(stretto.matches ? s.el.dataset.colm : s.el.dataset.col);
      const T = Math.max(1, w / cols),
        righe = Math.min(ALTO, Math.ceil(h / T - 0.02));
      const nuovo = cols !== s.cols || righe !== s.righe;
      s.cols = cols;
      s.righe = righe;
      s.T = T;
      const quad = s.i === 0,
        fine = s.i === 2,
        nc = quad ? 3 : fine ? 18 : 4,
        nr = quad ? 3 : fine ? 9 : 2;
      s.reg = [quad || fine ? 1 : 0, Math.max(0, Math.round((h / T - nr) / 2) + (fine ? 4 : 0)), nc, nr];
      if (nuovo) {
        s.v.fill(0);
        for (let k = 0; k < MAX * ALTO; k++) {
          s.v[k * 8 + 4] = s.g[k * 8 + 4] = Math.floor(caso(k % MAX, k >> 5) * 4) / 4;
          s.v[k * 8 + 5] = s.g[k * 8 + 5] = 0.5;
        }
        if (s.vista) imposta(s);
      }
    }
    chiedi();
  }
  // dà a ogni tessera la sua meta; l'onda parte da un punto e si allarga
  function imposta(s, da) {
    const ora = performance.now(),
      [c0, r0, nc, nr] = s.reg,
      cifre = s.num ? numero(s) : null;
    da ??= [s.i === 2 ? s.cols : 0, s.righe * 0.5];
    for (let r = 0; r < s.righe; r++)
      for (let c = 0; c < s.cols; c++) {
        const k = r * MAX + c,
          j = k * 8;
        let f = s.f;
        const liv = (s.vista && cifre?.get(k)) || 0;
        if (cifre) f = NULLA;
        if (!s.vista) f = NULLA;
        const giu = s.inv.has(k);
        let cambia = false;
        for (let i = 0; i < 4; i++) {
          const x = giu ? 1 - f[i] : f[i];
          if (s.g[j + i] !== x) {
            s.g[j + i] = x;
            cambia = true;
          }
        }
        if (cambia) {
          s.g[j + 4] += caso(c + r, r - c) > 0.5 ? 0.25 : -0.25;
          s.g[j + 5] = [0.5, 0.5, 0.34, 0.66][Math.floor(caso(r, c + s.g[j + 4]) * 4)];
        }
        s.g[j + 6] =
          (s.vista &&
            s.img != null &&
            (prontiF >> s.img) & 1 &&
            c >= c0 &&
            c < c0 + nc &&
            r >= r0 &&
            r < r0 + nr) ||
          liv > 1
            ? 1
            : liv
              ? 0.74
              : 0;
        if (liv) {
          const l = Math.max(2, liv);
          if (s.v[j + 6] < 0.05) s.v[j + 7] = l;
          s.g[j + 7] = l;
        } else if (s.g[j + 6] && s.g[j + 7] > 1) {
          if (s.v[j + 6] < 0.05) s.v[j + 7] = 1;
          s.g[j + 7] = 1;
        }
        s.pronto[k] = calmo.matches ? 0 : ora + Math.hypot(c - da[0], r - da[1]) * (s.cols > 6 ? 34 : 62);
      }
    chiedi();
  }
  function mostra(s, img, num = null) {
    if (s.img === img && s.num === num) return;
    if (s.num !== num) s.inv.clear();
    s.num = num;
    if (img != null) {
      if (s.img != null) {
        s.A = s.B;
        s.B = img;
        const [c0, r0, nc, nr] = s.reg;
        for (let r = r0; r < r0 + nr; r++)
          for (let c = c0; c < c0 + nc; c++) {
            const j = (r * MAX + c) * 8 + 7;
            s.v[j] = 0;
            s.g[j] = 1;
          }
      } else s.A = s.B = img;
    }
    s.img = img;
    imposta(s);
  }
  const VEL = [8, 8, 8, 8, 6, 6, 6.5, 5.5];
  function avanza(s, dt, ora) {
    let vivo = false;
    const q = VEL.map((k) => (calmo.matches ? 1 : 1 - Math.exp(-dt * k)));
    for (let r = 0; r < s.righe; r++)
      for (let c = 0; c < s.cols; c++) {
        const k = r * MAX + c;
        if (ora < s.pronto[k]) {
          vivo = true;
          continue;
        }
        for (let i = 0, j = k * 8; i < 8; i++, j++) {
          const d = s.g[j] - s.v[j];
          if (d === 0) continue;
          if (Math.abs(d) < 0.0015) s.v[j] = s.g[j];
          else {
            s.v[j] += d * q[i];
            vivo = true;
          }
        }
      }
    return vivo;
  }

  /* ---------- la carta ---------- */
  const tela = $('#tela');
  let gl,
    U,
    texA,
    texB,
    texF,
    prontiF = 0;
  const bufA = new Float32Array(MAX * ALTO * 3 * 4),
    bufB = new Float32Array(MAX * ALTO * 3 * 4);
  function accendi() {
    gl = tela.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return false;
    const pr = gl.createProgram();
    for (const [t, s] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, FS],
    ]) {
      const x = gl.createShader(t);
      gl.shaderSource(x, s);
      gl.compileShader(x);
      gl.attachShader(pr, x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(x));
        return false;
      }
    }
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(pr));
      return false;
    }
    gl.useProgram(pr);
    U = new Proxy({}, { get: (o, n) => (o[n] ??= gl.getUniformLocation(pr, n)) });
    gl.bindVertexArray(gl.createVertexArray());
    const dati = (u) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + u);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, MAX, ALTO * 3);
      for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
        gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST);
      return t;
    };
    texA = dati(0);
    texB = dati(1);
    texF = gl.createTexture();
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, texF);
    gl.texStorage3D(
      gl.TEXTURE_2D_ARRAY,
      stretto.matches ? 1 : 9,
      gl.RGBA8,
      stretto.matches ? 4 : 1200,
      stretto.matches ? 4 : 600,
      5,
    );
    gl.texParameteri(
      gl.TEXTURE_2D_ARRAY,
      gl.TEXTURE_MIN_FILTER,
      stretto.matches ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR,
    );
    for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, p, gl.CLAMP_TO_EDGE);
    gl.uniform1i(U.uA, 0);
    gl.uniform1i(U.uB, 1);
    gl.uniform1i(U.uF, 2);
    return true;
  }
  // le schermate sono le stesse immagini dell'HTML, caricate dopo il primo disegno
  async function carica() {
    if (stretto.matches || !gl) return;
    const c = Object.assign(document.createElement('canvas'), { width: 1200, height: 600 }),
      x = c.getContext('2d');
    await Promise.all(
      $$('.fig img')
        .map(async ({ src }, i) => {
          const m = new Image();
          for (let k = 0; ; k++) {
            m.src = src + (k ? '?' + k : '');
            try {
              await m.decode();
              break;
            } catch {
              if (k > 1) return;
              await new Promise((r) => setTimeout(r, 900 * (k + 1)));
            }
          }
          x.drawImage(m, 0, 0, 1200, 600);
          gl.activeTexture(gl.TEXTURE2);
          gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, 1200, 600, 1, gl.RGBA, gl.UNSIGNED_BYTE, c);
          prontiF |= 1 << i;
          gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
          for (const s of F) if (s.img === i) imposta(s);
          chiedi();
        })
        .map((p) => p.catch(() => {})),
    );
    if (prontiF !== 31) radice.classList.add('figure');
  }
  const rgb = (h) => {
    h = h.trim().slice(1);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  };
  function colori() {
    for (const s of F) {
      const c = getComputedStyle(s.el);
      s.carta = c.getPropertyValue('--carta').trim();
      s.ink = c.getPropertyValue('--ink').trim();
      s.col = ['--carta', '--a', '--q', '--p', '--n', '--fondo'].flatMap((v) => rgb(c.getPropertyValue(v)));
    }
  }

  /* ---------- ogni fotogramma parte solo se serve ---------- */
  let raf = 0,
    prima = 0,
    corrente = -1,
    lenti = 0,
    nitido = 1;
  const chiedi = () => {
    if (!signal.aborted) raf ||= requestAnimationFrame(disegna);
  };
  function disegna(ora) {
    // se la scheda grafica non tiene il passo, la carta perde un po' di nitidezza
    raf = 0;
    const df = ora - prima;
    if (df > 24 && df < 70) {
      if (++lenti > 14 && nitido > 0.5) {
        nitido *= 0.8;
        lenti = 0;
      }
    } else if (lenti) lenti--;
    const dt = Math.min(0.05, Math.max(0.001, (ora - prima) / 1000));
    prima = ora;
    const H = innerHeight,
      vis = [];
    let vivo = false,
      qui = 0;
    for (const s of F) {
      const r = s.el.getBoundingClientRect();
      s.y0 = r.top;
      s.y1 = r.bottom;
      if (r.top < H * 0.5) qui = s.i;
      if (r.bottom > 0 && r.top < tela.clientHeight) {
        vis.push(s);
        const w = s.fin.getBoundingClientRect();
        s.win = [w.left, w.top, w.width, w.height];
        if (!s.vista && w.top < H * (s.i === 6 ? 0.95 : 0.72) && w.bottom > 0) {
          s.vista = true;
          imposta(s);
        }
      }
    }
    passi(vis, H);
    segna(qui, H);
    const coperto = buco(H);
    for (const s of vis) vivo = avanza(s, dt, ora) || vivo;
    if (gl && !coperto && !gl.isContextLost()) {
      const d = Math.min(devicePixelRatio || 1, stretto.matches ? 2 : 1.6) * nitido,
        W = tela.clientWidth,
        HH = tela.clientHeight,
        pw = Math.round(W * d),
        ph = Math.round(HH * d);
      if (tela.width !== pw || tela.height !== ph) {
        tela.width = pw;
        tela.height = ph;
      }
      gl.viewport(0, 0, pw, ph);
      const n = Math.min(3, vis.length);
      for (let q = 0; q < n; q++) {
        const s = vis[q];
        for (let r = 0; r < s.righe; r++)
          for (let c = 0; c < s.cols; c++) {
            const j = (r * MAX + c) * 8,
              o = ((q * ALTO + r) * MAX + c) * 4;
            for (let i = 0; i < 4; i++) {
              bufA[o + i] = s.v[j + i];
              bufB[o + i] = s.v[j + 4 + i];
            }
          }
      }
      gl.activeTexture(gl.TEXTURE0);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, MAX, ALTO * 3, gl.RGBA, gl.FLOAT, bufA);
      gl.activeTexture(gl.TEXTURE1);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, MAX, ALTO * 3, gl.RGBA, gl.FLOAT, bufB);
      const v = vis.slice(0, n),
        riempi = (a, l) => {
          while (a.length < l) a.push(0);
          return a;
        };
      gl.uniform2f(U.uR, W, ph / d);
      gl.uniform1f(U.uD, d);
      gl.uniform1i(U.uN, n);
      gl.uniform4fv(
        U.uS,
        riempi(
          v.flatMap((s) => [
            s.y0,
            s.y1,
            s.el.dataset.col >= 20 ? -1 : +s.sim,
            (prontiF >> s.B) & 1 && (prontiF >> s.A) & 1 ? 1 : 0,
          ]),
          12,
        ),
      );
      gl.uniform4fv(
        U.uW,
        riempi(
          v.flatMap((s) => s.win),
          12,
        ),
      );
      gl.uniform1fv(
        U.uT,
        riempi(
          v.map((s) => s.T),
          3,
        ),
      );
      gl.uniform4fv(
        U.uI,
        riempi(
          v.flatMap((s) => s.reg),
          12,
        ),
      );
      gl.uniform2fv(
        U.uL,
        riempi(
          v.flatMap((s) => [s.A, s.B]),
          6,
        ),
      );
      gl.uniform3fv(
        U.uC,
        riempi(
          v.flatMap((s) => s.col),
          54,
        ),
      );
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (vivo) chiedi();
  }
  // scorrendo, il foglio mostra la figura della proposizione che stai leggendo
  const PASSI = F.map((s) => $$('.passo', s.el));
  function passi(vis, H) {
    if (stretto.matches) return;
    for (const s of vis) {
      if (!PASSI[s.i].length) continue;
      let a = s.i === 2 ? PASSI[2][0].dataset : null;
      for (const p of PASSI[s.i])
        if (p.offsetParent && p.getBoundingClientRect().top < H * 0.56) a = p.dataset;
      if (s.y1 < H * 0.35 && s.i === 0) a = null;
      mostra(s, a?.img ? +a.img : null, a?.num ?? null);
    }
  }
  /* ---------- il foro quadrato si allarga finché la carta sparisce ---------- */
  const palco = $('.palco'),
    testa6 = $('.testa6');
  let pc = null,
    foro = '';
  function buco(H) {
    if (!radice.classList.contains('tre')) return false;
    const s = F[5],
      W = palco.clientWidth,
      m = stretto.matches,
      t = Math.min(1, Math.max(0, -s.y0 / (s.y1 - s.y0 - H))),
      k0 = Math.min(1, Math.max(0, (t - 0.03) / 0.2)),
      k = k0 * k0 * (3 - 2 * k0);
    const su = m ? testa6.offsetHeight : Math.max(84, (H - Math.min(W * 0.42, H - 168)) / 2),
      l = m ? Math.min(W - 32, H - su - 68) : Math.min(W * 0.42, H - 168),
      x = m ? (W - l) / 2 : W - l - W * 0.045,
      q = 1 - k;
    const n = [su * q, (W - x - l) * q, (H - su - l) * q, x * q].map((v) => v.toFixed(1) + 'px');
    if (n.join() !== foro) {
      foro = n.join();
      ['--t', '--r', '--b', '--l'].forEach((v, i) => palco.style.setProperty(v, n[i]));
      palco.style.setProperty('--o', Math.min(1, q * 6).toFixed(3));
    }
    pc?.passo(t, { x: x + l / 2, y: su + l / 2, l, k });
    return k === 1 && s.y0 <= 0 && s.y1 >= H;
  }

  /* ---------- indice ---------- */
  const voci = $$('.indice a'),
    firma = $('.firma'),
    quadro = $('.quadrato'),
    barra = $('.barra'),
    lingua = $('.lingua');
  let giro = 0,
    rullo,
    sinistra = false;
  const foglioA = (y) => F.findLast((s) => s.y0 <= y) || F[0];
  function segna(qui, H) {
    if (!stretto.matches) {
      const h = voci[0].offsetHeight,
        y0 = H / 2 - h * 3.5;
      voci.forEach((a, i) => {
        const s = foglioA(y0 + h * (i + 0.5));
        a.style.color = s.ink;
        a.firstChild.style.color = i === qui ? s.carta : '';
      });
      firma.style.color = foglioA(32).ink;
      quadro.style.background = foglioA(y0 + h * (qui + 0.5)).ink;
    } else voci.forEach((a) => (a.firstChild.style.color = ''));
    // la barra si sposta sempre sopra la carta intagliata, mai sopra il testo
    const lato = !stretto.matches && foglioA(40).i === 2;
    if (lato !== sinistra) {
      sinistra = lato;
      const x = lato ? 88 + 16 - barra.offsetLeft : 0;
      if (calmo.matches) barra.style.transform = `translateX(${x}px)`;
      else muovi(barra, { x }, { type: 'spring', visualDuration: 0.45, bounce: 0 });
    }
    if (qui === corrente) return;
    const da = corrente;
    corrente = qui;
    voci.forEach((a, i) =>
      i === qui ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
    );
    $('meta[name=theme-color]').content = F[qui].carta;
    lingua.hash = qui ? F[qui].el.id : ''; // l'altra lingua si apre alla stessa sezione
    posa(da < 0);
  }
  // il quadrato rotola fino al numero nuovo
  function posa(subito) {
    if (corrente < 0) return;
    quadro.style.visibility = 'visible';
    const a = voci[corrente],
      b = a.firstChild,
      x = stretto.matches ? a.offsetLeft + a.offsetWidth / 2 - 16 : 0,
      y = stretto.matches ? 0 : a.offsetTop + b.offsetTop - 1;
    const v = quadro.dataset.p?.split(',').map(Number) || [x, y];
    quadro.dataset.p = [x, y];
    giro += Math.sign(x - v[0] || y - v[1]) * 90;
    rullo?.stop();
    if (subito || calmo.matches) quadro.style.transform = `translate(${x}px,${y}px)`;
    else rullo = muovi(quadro, { x, y, rotate: giro }, { type: 'spring', visualDuration: 0.4, bounce: 0.18 });
  }

  /* ---------- le lettere del vero e del falso ---------- */
  const cifra = (s) => s.f.join('');
  function scrivi(s, da) {
    const c = cifra(s);
    $$('.vf', s.el).forEach((b, i) => {
      b.setAttribute('aria-pressed', !!s.f[i]);
      b.textContent = lettere[s.f[i]];
    });
    $$('.gl', s.el).forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === c));
    const o = $('.nome', s.el);
    if (o && o.textContent !== NOMI[c]) {
      o.textContent = NOMI[c];
      if (!calmo.matches)
        muovi(o, { y: [14, 0], opacity: [0, 1] }, { duration: 0.35, ease: [0.16, 1, 0.3, 1] });
    }
    s.inv.clear();
    imposta(s, da);
  }
  for (const s of F) {
    $$('.vf', s.el).forEach((b, i) =>
      su(b, 'click', () => {
        s.f[i] = +!s.f[i];
        scrivi(s, [s.i === 2 ? s.cols : 0, s.righe * 0.8]);
      }),
    );
    $$('.gl', s.el).forEach((b, i) =>
      su(b, 'click', () => {
        s.f = [...b.dataset.f].map(Number);
        scrivi(s, [0, s.righe * 0.6]);
      }),
    );
    // sotto il puntatore le tessere girano; con un clic una si ribalta
    let ultima = -1;
    const dove = (e) => {
      const r = s.fin.getBoundingClientRect(),
        c = Math.floor((e.clientX - r.left) / s.T),
        q = Math.floor((e.clientY - r.top) / s.T);
      return c >= 0 && q >= 0 && c < s.cols && q < s.righe ? q * MAX + c : -1;
    };
    su(
      s.fin,
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || calmo.matches) return;
        const k = dove(e);
        if (k < 0 || k === ultima) return;
        ultima = k;
        s.g[k * 8 + 4] += 0.25;
        s.pronto[k] = 0;
        chiedi();
      },
      { passive: true },
    );
    su(s.fin, 'pointerleave', () => (ultima = -1));
    su(s.fin, 'click', (e) => {
      const k = dove(e);
      if (k < 0) return;
      s.inv.has(k) ? s.inv.delete(k) : s.inv.add(k);
      imposta(s, [k % MAX, k >> 5]);
    });
  }
  // un paese alla volta: il prezzo si intaglia nel foglio, la scheda dice da dove viene
  const paesi = $$('.paese'),
    prezzo = $('.prezzo');
  paesi.forEach((b) =>
    su(b, 'click', () => {
      paesi.forEach((p) => p.setAttribute('aria-pressed', p === b));
      const d = b.dataset;
      $$('[data-campo]', prezzo).forEach((c) => (c.textContent = d[c.dataset.campo]));
      PASSI[2][0].dataset.num = d.num;
      mostra(F[2], null, d.num);
      chiedi();
    }),
  );

  /* ---------- quanto leggere ---------- */
  const apri = $$('.apri'),
    liste = $$('.lista'),
    corse = new WeakMap(),
    CERCA = 'onbeforematch' in HTMLElement.prototype;
  const chiudi = (p) => {
    if (CERCA) p.setAttribute('hidden', 'until-found');
    else p.hidden = true;
  };
  function piega(b, su, subito) {
    const p = document.getElementById(b.getAttribute('aria-controls'));
    if ((b.getAttribute('aria-expanded') === 'true') === su) return;
    b.setAttribute('aria-expanded', su);
    corse.get(p)?.stop();
    const da = p.hasAttribute('hidden') ? 0 : p.offsetHeight;
    p.removeAttribute('hidden');
    p.style.height = '';
    if (subito || calmo.matches) {
      if (!su) chiudi(p);
      return;
    }
    const a = su ? p.offsetHeight : 0,
      m = muovi(
        p,
        { height: [da + 'px', a + 'px'] },
        { type: 'spring', visualDuration: su ? 0.42 : 0.28, bounce: 0 },
      );
    corse.set(p, m);
    m.finished
      .then(() => {
        if (corse.get(p) !== m) return;
        p.style.height = '';
        if (!su) chiudi(p);
      })
      .catch(() => {});
  }
  function profondita(n) {
    const s = F[Math.max(0, corrente)],
      sopra = s.el.getBoundingClientRect().top < -40;
    liste.forEach((l) => (n === 1 ? chiudi(l) : l.removeAttribute('hidden')));
    apri.forEach((b) => piega(b, n === 3, true));
    if (sopra) s.el.scrollIntoView({ behavior: 'instant' });
    misura();
  }
  const stato = () => {
    const a = apri.filter((b) => b.getAttribute('aria-expanded') === 'true').length,
      n = liste[0].hasAttribute('hidden') ? 1 : a === apri.length ? 3 : a ? 0 : 2;
    $$('[name=prof]').forEach((r) => (r.checked = +r.value === n));
  };
  su($('.barra fieldset'), 'change', (e) => profondita(+e.target.value));
  apri.forEach((b) =>
    su(b, 'click', () => {
      piega(b, b.getAttribute('aria-expanded') !== 'true');
      stato();
    }),
  );
  su(
    window,
    'beforematch',
    (e) => {
      const b = $(`[aria-controls="${e.target.id}"]`);
      b?.setAttribute('aria-expanded', 'true');
      if (!b) liste.forEach((l) => l.removeAttribute('hidden'));
      setTimeout(stato);
    },
    { capture: true },
  );

  /* ---------- Testo e Codice ---------- */
  const testi = $$('.t');
  testi.forEach((t) => (t.dataset.t = t.textContent));
  function leggi(codice) {
    finiti.forEach((f) => f());
    radice.classList.toggle('codice', codice);
    colori();
    for (const t of testi) {
      const nuovo = codice ? t.dataset.c : t.dataset.t;
      t.classList.toggle('tag', codice);
      const b = t.getBoundingClientRect();
      ferma(t);
      if (calmo.matches || !t.offsetParent || b.bottom < 0 || b.top > innerHeight) {
        t.textContent = nuovo;
        continue;
      }
      anima(t, {
        textContent: rimescola({ text: nuovo, chars: codice ? '<>/="a-z' : 'a-z', from: 'left' }),
        duration: 620,
        delay: 120 + Math.min(300, Math.max(0, b.top) * 0.35),
        ease: 'out(2)',
        onComplete: () => (t.textContent = nuovo),
      });
    }
    cancelAnimationFrame(raf);
    raf = 0;
    disegna(performance.now());
    pc?.codice(codice);
  }
  let tenda;
  su($('#codice'), 'click', (e) => {
    const b = e.currentTarget,
      su = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', su);
    if (calmo.matches || !document.startViewTransition) {
      leggi(su);
      return;
    }
    tenda?.skipTransition();
    radice.dataset.tenda = su ? 'va' : 'torna';
    const t = (tenda = document.startViewTransition(() => leggi(su)));
    t.ready.catch(() => {});
    t.finished.finally(() => {
      if (t === tenda) delete radice.dataset.tenda;
    });
  });

  /* ---------- i titoli salgono dal taglio, parola per parola ---------- */
  const finiti = new Set();
  function sali(h) {
    const t = $('.t', h),
      testo = t.textContent;
    t.replaceChildren(
      ...testo.split(' ').flatMap((p, i) => {
        const w = document.createElement('span'),
          x = document.createElement('i');
        w.className = 'w';
        x.textContent = p;
        w.append(x);
        return i ? [' ', w] : [w];
      }),
    );
    const fine = () => {
      if (!finiti.delete(fine)) return;
      a.pause();
      t.textContent = testo;
    };
    finiti.add(fine);
    const a = anima($$('.w i', t), {
      translateY: ['112%', '0%'],
      duration: 820,
      delay: sfalsa(42),
      ease: 'outExpo',
      onComplete: fine,
    });
  }
  if (!calmo.matches) {
    // l'apertura dice la frase coi fogli: filosofia, computer, quello che hanno in comune
    const s = F[0];
    if (scrollY < 60) {
      let k = 0;
      s.f = [1, 0, 1, 0];
      const via = () => {
        clearInterval(t);
        ['pointerdown', 'keydown'].forEach((e) => removeEventListener(e, via, { capture: true }));
        s.f = [...s.el.dataset.f].map(Number);
        imposta(s, [0, s.righe * 0.4]);
      };
      const t = setInterval(() => {
        if (++k === 1) {
          s.f = [1, 1, 0, 0];
          imposta(s, [s.cols, 0]);
        } else via();
      }, 1500);
      ['pointerdown', 'keydown'].forEach((e) => su(window, e, via, { capture: true }));
    }
    const oc = osserva(
      (v) =>
        v.forEach((e) => {
          if (!e.isIntersecting) return;
          oc.unobserve(e.target);
          if (!radice.classList.contains('codice')) sali(e.target);
        }),
      { rootMargin: '0px 0px -12% 0px' },
    );
    $$('h2.tesi').forEach((h) => oc.observe(h));
    const ot = osserva(
      (v) => {
        if (!v[0].isIntersecting) return;
        ot.disconnect();
        muovi(
          '.corsia b',
          { scaleX: [0, 1] },
          { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: scala(0.12) },
        );
      },
      { threshold: 0.4 },
    );
    ot.observe($('.tempo'));
  }

  /* ---------- avvio ---------- */
  // sul telefono il foglio intagliato sta accanto a ciò che lo comanda
  function colloca() {
    for (const s of F) {
      if (s.i > 4) continue;
      const m = stretto.matches;
      if (!m) s.el.prepend(s.fin);
      else if (s.i === 0) $('.spiega', s.el).before(s.fin);
      else if (s.i === 2) $('.scheda', s.el).before(s.fin);
      else if (s.i === 4) $('.lab', s.el).before(s.fin);
      else $('.resto', s.el).after(s.fin);
    }
  }
  const oggi = new Date();
  $('#oggi').style.setProperty(
    '--b',
    Math.min(2027.4, oggi.getFullYear() + oggi.getMonth() / 12 + oggi.getDate() / 365).toFixed(2),
  );
  colloca();
  colori();
  if (accendi()) {
    radice.classList.add('gl');
    su(tela, 'webglcontextlost', (e) => {
      e.preventDefault();
      radice.classList.remove('gl');
    });
  } else
    $$('.foglio').forEach((el) => {
      const b = $(`.gl[data-f="${el.dataset.f}"] svg`).cloneNode(true),
        c = getComputedStyle(el);
      b.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      $('.finestra', el).style.setProperty(
        '--glifo',
        `url("data:image/svg+xml,${encodeURIComponent(b.outerHTML.replaceAll('currentColor', c.getPropertyValue('--a')).replaceAll('var(--sotto)', c.getPropertyValue('--carta')))}")`,
      );
    });
  /* la scena del PC arriva quando si legge la sezione prima; se non parte, i sei pezzi restano un elenco */
  const scenaPC = () => {
    const c = radice.classList;
    c.toggle('tre', c.contains('d3') && !calmo.matches);
    foro = '';
    if (!c.contains('tre')) ['--t', '--r', '--b', '--l', '--o'].forEach((v) => palco.style.removeProperty(v));
    if (!c.contains('tre')) pc?.passo(1, { x: 0, y: 0, l: 1, k: 1 });
  };
  if (gl) {
    radice.classList.add('d3');
    scenaPC();
    su(calmo, 'change', () => {
      scenaPC();
      chiedi();
    });
    const op = osserva(
      (v) => {
        if (!v.some((e) => e.isIntersecting)) return;
        op.disconnect();
        import('./pc')
          .then((m) => m.macchina({ sezione: F[5].el, calmo, stretto, luce: '#a9dcf4', signal }))
          .then((p) => {
            if (signal.aborted) return;
            pc = p;
            pc.codice(radice.classList.contains('codice'));
            scenaPC();
            chiedi();
          })
          .catch((e) => {
            console.warn('PC in 3D non disponibile:', e.message);
            radice.classList.remove('d3', 'tre');
            chiedi();
          });
      },
      { rootMargin: '60% 0px' },
    );
    op.observe(F[4].el);
    op.observe(F[5].el);
  }
  su($('.accendi'), 'focus', () => {
    if (!radice.classList.contains('tre')) return;
    const r = F[5].el.getBoundingClientRect(),
      y = scrollY + r.top + (r.height - innerHeight) * 0.94;
    if (scrollY < y - innerHeight * 0.2 || scrollY > y + innerHeight * 0.2)
      scrollTo({ top: y, behavior: 'instant' });
  });
  F[2].num = PASSI[2][0].dataset.num;
  misura();
  /* intagliati, i fogli diventano più lunghi: chi arriva a un indirizzo come /en#p3 va riportato lì,
     finché non comincia a muoversi da solo. Se la pagina è ricaricata, la posizione la rimette il browser */
  let meta =
    performance.getEntriesByType('navigation')[0]?.type === 'navigate' &&
    /^#p\d/.test(location.hash) &&
    document.getElementById(location.hash.slice(1));
  const raggiungi = () => meta && meta.scrollIntoView({ behavior: 'instant' });
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((e) =>
    su(window, e, () => (meta = null), { passive: true, capture: true }),
  );
  raggiungi();
  carica();
  let att;
  su(window, 'resize', () => {
    clearTimeout(att);
    att = setTimeout(() => {
      misura();
      posa(true);
      pc?.misura();
    }, 120);
    chiedi();
  });
  su(stretto, 'change', () => {
    colloca();
    for (const s of F) mostra(s, null, s.i === 2 ? PASSI[2][0].dataset.num : null);
    misura();
    posa(true);
    pc?.misura();
  });
  const or = new ResizeObserver(chiedi);
  or.observe($('main'));
  su(window, 'scroll', chiedi, { passive: true });
  document.fonts.ready.then(() => {
    misura();
    raggiungi();
    meta = null;
    posa(true);
  });
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(raf);
    clearTimeout(att);
    or.disconnect();
    finiti.forEach((f) => f());
    radice.classList.remove('gl', 'd3', 'tre', 'codice', 'figure');
  });
}

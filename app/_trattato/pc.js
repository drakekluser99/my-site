// La sezione 6: il PC vero, in tre dimensioni. Si carica solo quando ci si avvicina.
import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export async function macchina({ sezione, calmo, stretto, luce, signal }) {
  const ascolta = (el, tipo, fn, opz) => el.addEventListener(tipo, fn, { signal, ...opz });
  const $ = (s, r = sezione) => r.querySelector(s),
    $$ = (s, r = sezione) => [...r.querySelectorAll(s)];
  const quadroEl = $('.scena'),
    tela = $('#pc'),
    fili = $('.fili'),
    lista = $('.pezzi'),
    voci = $$('.pezzi li'),
    nota = $('.nota'),
    tasto = $('.accendi');
  // next/font dà al carattere un nome suo: lo si legge dal CSS
  const MONO = getComputedStyle(sezione).getPropertyValue('--mono') + ',Consolas,monospace';
  await Promise.race([
    document.fonts.load('600 40px ' + MONO),
    new Promise((r) => setTimeout(r, 2000)),
  ]).catch(() => {});

  // costruire la scena richiede circa un secondo: a ogni tappa si restituisce il turno alla pagina
  let limite = performance.now() + 50;
  const cedi = async () => {
    if (performance.now() < limite) return;
    await (globalThis.scheduler?.yield ? scheduler.yield() : new Promise((r) => setTimeout(r)));
    limite = performance.now() + 50;
  };

  /* ---------- studio: luce morbida, fondo chiaro ---------- */
  const scena = new T.Scene(),
    R = new T.WebGLRenderer({
      canvas: tela,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  R.setClearColor(0, 0);
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFShadowMap;
  await cedi();
  scena.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;
  scena.environmentIntensity = 0.85;
  await cedi();
  const cam = new T.PerspectiveCamera(26, 1, 1, 500);
  scena.add(new T.HemisphereLight('#ffffff', '#aeb4ae', 0.9));
  const sole = new T.DirectionalLight('#fff3dd', 2.7);
  sole.position.set(-18, 44, 24);
  sole.castShadow = true;
  sole.shadow.mapSize.set(2048, 2048);
  Object.assign(sole.shadow.camera, { left: -46, right: 50, top: 44, bottom: -44, near: 5, far: 120 });
  sole.shadow.bias = -0.0006;
  sole.shadow.normalBias = 0.05;
  scena.add(sole);
  const mat = (c, r = 0.55, m = 0.1) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const nero = mat('#17191b', 0.5, 0.25),
    nero2 = mat('#2a2e31', 0.42, 0.45),
    plastica = mat('#101214', 0.7, 0),
    alu = mat('#cfd4d6', 0.28, 0.9),
    oro = mat('#e8b23c', 0.3, 0.9),
    grigio = mat('#6a7276', 0.4, 0.7),
    lama = mat('#454c50', 0.35, 0.35);
  const metti = (g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.rotation.set(rx, ry, rz);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    return o;
  };
  const scat = (w, h, d, r = 0.12) =>
      new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)),
    cil = (r, h, s = 28) => new T.CylinderGeometry(r, r, h, s);
  const disegno = (w, h, f) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    f(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const targa = (g, w, d, px, f, x, y, z, rx = -Math.PI / 2, ry = 0, rz = 0) => {
    const o = metti(
      g,
      new T.PlaneGeometry(w, d),
      new T.MeshStandardMaterial({
        map: disegno(px, Math.round((px * d) / w), f),
        transparent: true,
        roughness: 0.5,
      }),
      x,
      y,
      z,
      rx,
      ry,
      rz,
    );
    o.castShadow = false;
    return o;
  };

  // le piste della scheda madre, in centimetri: servono al disegno e agli impulsi
  const PISTE = [];
  const fascio = (pts, n, passo) => {
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * passo;
      PISTE.push(pts.map(([x, z, nx, nz]) => [x + o * nx, z + o * nz]));
    }
  };
  fascio(
    [
      [1.3, -7.4, 0, 1],
      [3.2, -7.4, 0.4, 1],
      [4.1, -8.3, 0.4, 1],
      [8.6, -8.3, 0, 1],
    ],
    9,
    0.17,
  );
  fascio(
    [
      [1.3, -4.2, 0, 1],
      [2.8, -4.2, -0.4, 1],
      [3.8, -3.2, -0.4, 1],
      [8.6, -3.2, 0, 1],
    ],
    9,
    0.17,
  );
  fascio(
    [
      [-3.2, -2.7, 1, 0],
      [-3.2, -0.9, 1, -0.4],
      [-4.2, 0.1, 1, -0.4],
      [-4.2, 3.4, 1, 0],
    ],
    8,
    0.18,
  );
  fascio(
    [
      [-0.4, -2.7, 1, 0],
      [-0.4, -1.2, 1, 0.4],
      [0.6, -0.2, 1, 0.4],
      [0.6, 3.4, 1, 0],
    ],
    7,
    0.18,
  );
  fascio(
    [
      [1.8, -2.7, 1, 0],
      [1.8, 1.6, 1, 0.4],
      [4.8, 4.6, 1, 0.4],
      [4.8, 6.2, 1, 0],
    ],
    6,
    0.2,
  );
  fascio(
    [
      [2.6, 1.2, 0, 1],
      [5.4, 1.2, 0.4, 1],
      [7, 2.8, 0.4, 1],
      [7, 4.2, 1, 0],
    ],
    5,
    0.2,
  );
  fascio(
    [
      [9.2, 6.4, 0, 1],
      [10.2, 6.4, 0, 1],
      [11, 7.2, 0.4, 1],
      [11, 10, 1, 0],
    ],
    4,
    0.2,
  );
  fascio(
    [
      [5, 8, 0, -1],
      [2.6, 8, 0.4, -1],
      [1, 9.6, 0.4, -1],
      [-8, 9.6, 0, -1],
    ],
    7,
    0.2,
  );
  fascio(
    [
      [-9.2, 1.4, 0, 1],
      [-7.4, 1.4, 0.4, 1],
      [-6.2, 2.6, 0.4, 1],
      [-6.2, 9, 1, 0],
    ],
    6,
    0.2,
  );
  fascio(
    [
      [10.6, -1.4, 1, 0],
      [10.6, 0.6, 1, 0.4],
      [8.6, 2.6, 1, 0.4],
      [8.6, 4.2, 1, 0],
    ],
    5,
    0.2,
  );
  const stampa = disegno(2048, 2048, (c, w) => {
    const k = w / 24.4,
      X = (x) => (x + 12.2) * k;
    c.fillStyle = '#1b1f22';
    c.fillRect(0, 0, w, w);
    c.lineJoin = c.lineCap = 'round';
    c.strokeStyle = '#39424a';
    c.lineWidth = 0.075 * k;
    PISTE.forEach((p) => {
      c.beginPath();
      p.forEach(([x, z], i) => c[i ? 'lineTo' : 'moveTo'](X(x), X(z)));
      c.stroke();
      [p[0], p.at(-1)].forEach(([x, z]) => {
        c.fillStyle = '#e8b23c';
        c.beginPath();
        c.arc(X(x), X(z), 0.065 * k, 0, 7);
        c.fill();
      });
    });
    let s = 7;
    const cas = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 420; i++) {
      const x = X(cas() * 23.6 - 11.8),
        y = X(cas() * 23.6 - 11.8);
      c.fillStyle = '#c79a3a';
      c.beginPath();
      c.arc(x, y, 0.05 * k, 0, 7);
      c.fill();
    }
    for (const [x, z] of [
      [-11.2, -11.2],
      [11.2, -11.2],
      [-11.2, 11.2],
      [11.2, 11.2],
      [3.4, 11.2],
      [3.4, -11.2],
    ]) {
      c.fillStyle = '#d9dedf';
      c.beginPath();
      c.arc(X(x), X(z), 0.5 * k, 0, 7);
      c.fill();
      c.fillStyle = '#0c0e0f';
      c.beginPath();
      c.arc(X(x), X(z), 0.26 * k, 0, 7);
      c.fill();
    }
    c.strokeStyle = c.fillStyle = '#e9edee';
    c.lineWidth = 0.055 * k;
    const riq = (x, z, a, b) => c.strokeRect(X(x - a / 2), X(z - b / 2), a * k, b * k);
    riq(-1.5, -5.5, 6.2, 6.2);
    riq(6.3, -5.5, 5.6, 14.4);
    riq(-1.4, 1.2, 9.4, 2.7);
    riq(7, 6.6, 5.4, 5.4);
    riq(-3, 4.4, 11, 1.4);
    const T1 = (t, x, z, d = 0.6, p = 600) => {
      c.font = `${p} ${d * k}px ${MONO}`;
      c.fillText(t, X(x), X(z));
    };
    T1('CPU', -4.5, -2);
    T1('DDR4', 3.6, 2.4);
    T1('M.2 NVMe', -6, 3.2);
    T1('PCIEX16', -8.4, 5.9);
    T1('ATX', 8.6, 1);
    c.fillStyle = '#e8b23c';
    T1('TUF B550M-PLUS', -7.6, 7.9, 1);
    c.fillStyle = '#e9edee';
    T1(tela.dataset.serigrafia, -7.6, 10.9, 0.62);
  });
  await cedi();
  const tutto = new T.Group();
  scena.add(tutto);
  const scheda = new T.Group();
  tutto.add(scheda);
  const bordo = mat('#0f1113', 0.7);
  metti(
    scheda,
    new T.BoxGeometry(24.4, 0.32, 24.4),
    [
      bordo,
      bordo,
      new T.MeshStandardMaterial({ map: stampa, roughness: 0.5, metalness: 0.12 }),
      bordo,
      bordo,
      bordo,
    ],
    0,
    -0.16,
    0,
  );
  const ombra = new T.Mesh(
    new T.PlaneGeometry(320, 320),
    new T.ShadowMaterial({ color: '#2a3136', opacity: 0.3 }),
  );
  ombra.rotation.x = -Math.PI / 2;
  ombra.position.y = -1.3;
  ombra.receiveShadow = true;
  scena.add(ombra);
  {
    const g = scheda; // ciò che resta saldato sulla scheda
    metti(g, scat(2.7, 3.2, 12.6, 0.25), nero2, -10.7, 1.6, -5.4);
    for (let i = 0; i < 9; i++)
      metti(g, scat(9.4, 2.2 - (i % 2) * 0.25, 0.16, 0.05), nero2, -1.5, 1.1, -11.3 + i * 0.22);
    for (let i = 0; i < 11; i++)
      metti(g, scat(0.16, 2.2 - (i % 2) * 0.25, 8.6, 0.05), nero2, -7.7 + i * 0.22, 1.1, -5.4);
    for (let i = 0; i < 8; i++) {
      metti(g, scat(0.85, 0.75, 0.85, 0.1), grigio, -4.8 + i * 0.98, 0.38, -9.05);
      if (i < 7) metti(g, cil(0.28, 0.95), alu, -4.6 + i * 0.98, 0.48, -9.75);
    }
    for (let i = 0; i < 7; i++) metti(g, scat(0.85, 0.75, 0.85, 0.1), grigio, -5.05, 0.38, -8 + i * 0.98);
    metti(g, scat(5.4, 0.5, 5.4, 0.1), mat('#d8d4c8', 0.6, 0), -1.5, 0.25, -5.5);
    metti(g, scat(3.9, 0.08, 3.9, 0.02), oro, -1.5, 0.5, -5.5);
    for (const x of [4.2, 5.4, 6.6, 7.8]) {
      metti(g, scat(0.62, 0.75, 13.6, 0.06), plastica, x, 0.38, -5.5);
      metti(g, scat(0.62, 1.3, 0.5, 0.06), grigio, x, 0.65, -12.1);
    }
    metti(g, scat(1, 1.3, 5.4, 0.08), plastica, 11.2, 0.65, -3.8);
    for (let i = 0; i < 12; i++)
      for (const a of [-0.22, 0.22])
        metti(g, scat(0.26, 0.1, 0.3, 0.02), oro, 11.2 + a, 1.31, -6.2 + i * 0.436);
    metti(g, scat(9, 1.05, 0.75, 0.06), plastica, -3, 0.52, 4.4);
    metti(g, scat(4.6, 1.05, 0.6, 0.06), plastica, -5.2, 0.52, 8.3);
    metti(g, scat(4.6, 0.9, 4.6, 0.3), nero2, 7, 0.45, 6.6);
    targa(
      g,
      3.6,
      1.2,
      512,
      (c, w, h) => {
        c.fillStyle = '#e8b23c';
        c.font = `600 118px ${MONO}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('B550', w / 2, h / 2 + 6);
      },
      7,
      0.915,
      6.6,
    );
    metti(g, cil(1, 0.34), alu, 2.4, 0.2, 8.9);
    for (let i = 0; i < 4; i++) metti(g, scat(1.5, 0.9, 0.8, 0.05), plastica, 11.3, 0.45, 3.6 + i * 1.05);
    for (let i = 0; i < 34; i++) {
      const a = ((i * 61) % 100) / 100,
        b = ((i * 37) % 100) / 100;
      metti(g, scat(0.34, 0.16, 0.2, 0.02), i % 3 ? grigio : oro, -9 + a * 19, 0.08, 0.4 + b * 11);
    }
    for (const [x, z] of [
      [2.3, -2],
      [3, -1.3],
      [-7, 0.2],
      [-8, 0.2],
      [9.6, 8.8],
      [9.6, 9.8],
      [0, 10.4],
      [1, 10.4],
    ])
      (metti(g, cil(0.32, 1.05), nero, x, 0.52, z), metti(g, cil(0.3, 0.02), alu, x, 1.06, z));
  }
  const G = {};
  const pezzo = (k, x, y, z) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.userData = { k, x, y, z };
    tutto.add(g);
    return (G[k] = g);
  };
  await cedi();
  {
    const g = pezzo('cpu', -1.5, 0.6, -5.5);
    metti(g, scat(4, 0.18, 4, 0.03), mat('#1f6b52', 0.5, 0.1), 0, 0.12, 0);
    metti(g, scat(3.6, 0.42, 3.6, 0.32), alu, 0, 0.4, 0);
    for (let i = 0; i < 10; i++)
      for (let j = 0; j < 10; j++)
        if (i < 1 || j < 1 || i > 8 || j > 8 || (i + j) % 2)
          metti(
            g,
            new T.BoxGeometry(0.07, 0.28, 0.07),
            oro,
            -1.7 + i * 0.378,
            -0.08,
            -1.7 + j * 0.378,
          ).castShadow = false;
    targa(
      g,
      3.1,
      3.1,
      512,
      (c, w) => {
        c.fillStyle = '#3a4246';
        c.textAlign = 'center';
        c.font = `600 84px ${MONO}`;
        c.fillText('RYZEN 5', w / 2, 200);
        c.font = `600 132px ${MONO}`;
        c.fillText('5600X', w / 2, 326);
        c.font = `400 42px ${MONO}`;
        c.fillText('AMD', w / 2, 410);
      },
      0,
      0.62,
      0,
    );
  }
  await cedi();
  {
    const g = pezzo('ssd', -1.4, 0.45, 1.2);
    metti(g, scat(8, 0.16, 2.2, 0.04), mat('#123528', 0.5, 0.1), 0, 0, 0);
    for (const [x, w] of [
      [-1.9, 1.5],
      [-0.1, 1.5],
      [1.9, 1.1],
    ])
      metti(g, scat(w, 0.16, 1.5, 0.03), nero, x, 0.15, 0);
    metti(g, scat(0.5, 0.06, 1.9, 0.01), oro, 3.85, 0.09, 0);
    metti(g, cil(0.32, 0.2), alu, -4, 0.12, 0);
    targa(
      g,
      5.4,
      1.55,
      1024,
      (c, w, h) => {
        c.fillStyle = '#f4f5f2';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#14171a';
        c.font = `600 128px ${MONO}`;
        c.fillText('NVMe 1 TB', 44, 150);
        c.font = `400 62px ${MONO}`;
        c.fillText('SK hynix', 48, 240);
        c.fillStyle = '#e0492e';
        c.fillRect(w - 130, 0, 130, h);
      },
      -0.5,
      0.24,
      0,
    );
  }
  await cedi();
  [0, 1].forEach((i) => {
    const g = pezzo('ram' + i, i ? 7.8 : 5.4, 0.55, -5.5);
    metti(g, scat(0.14, 3.1, 13.3, 0.03), mat('#1b2a24', 0.5, 0.1), 0, 1.55, 0);
    metti(g, scat(0.62, 2.9, 13.3, 0.1), nero2, 0, 1.95, 0);
    for (let k = 0; k < 13; k++)
      metti(g, scat(0.5, 0.5, 0.72, 0.08), nero, 0, 3.45 + (k % 2) * 0.12, -5.9 + k * 0.98);
    metti(g, scat(0.16, 0.35, 12.6, 0.02), oro, 0, 0.15, 0);
    targa(
      g,
      9.6,
      1.7,
      1024,
      (c, w, h) => {
        c.fillStyle = '#f4f5f2';
        c.font = `600 118px ${MONO}`;
        c.fillText('FURY', 20, 132);
        c.fillStyle = '#e0492e';
        c.font = `600 56px ${MONO}`;
        c.textAlign = 'right';
        c.fillText('DDR4 3600', w - 20, 128);
      },
      0.32,
      2,
      0,
      0,
      Math.PI / 2,
      0,
    );
  });
  const ventole = [];
  const ventola = (g, r, m, n) => {
    const v = new T.Group(),
      s = new T.Shape();
    s.moveTo(r * 0.26, -r * 0.1);
    s.quadraticCurveTo(r * 0.7, -r * 0.42, r * 0.95, -r * 0.2);
    s.quadraticCurveTo(r * 0.98, r * 0.06, r * 0.9, r * 0.22);
    s.quadraticCurveTo(r * 0.6, -0.02 * r, r * 0.26, r * 0.16);
    s.closePath();
    const geo = new T.ExtrudeGeometry(s, { depth: 0.09, bevelEnabled: false });
    for (let i = 0; i < n; i++) {
      const p = new T.Group();
      p.rotation.z = (i / n) * Math.PI * 2;
      metti(p, geo, m, 0, 0, 0, 0.38, 0, 0);
      v.add(p);
    }
    metti(v, cil(r * 0.3, 0.5), nero2, 0, 0, 0.1, Math.PI / 2);
    metti(v, cil(r * 0.17, 0.06), alu, 0, 0, 0.37, Math.PI / 2);
    g.add(v);
    ventole.push(v);
    return v;
  };
  await cedi();
  {
    const g = pezzo('gpu', -0.6, 1.1, 4.4),
      L = 25,
      H = 11.4; // tre ventole, rivolte a chi guarda
    metti(g, scat(L, H, 2.6, 0.35), nero, 0, H / 2 + 0.6, 1.7);
    metti(g, scat(L - 0.4, H - 0.4, 0.16, 0.05), nero2, 0, H / 2 + 0.6, 0.3);
    const s = new T.Shape();
    s.moveTo(-L / 2 + 1.4, 0);
    s.lineTo(L / 2 - 2.6, 0);
    s.lineTo(L / 2, 2.6);
    s.lineTo(L / 2, H - 1.2);
    s.lineTo(L / 2 - 1.2, H);
    s.lineTo(-L / 2 + 2.6, H);
    s.lineTo(-L / 2, H - 2.6);
    s.lineTo(-L / 2, 1.4);
    s.closePath();
    [-8.1, 0, 8.1].forEach((x) => {
      const p = new T.Path();
      p.absarc(x, H / 2, 3.85, 0, Math.PI * 2, true);
      s.holes.push(p);
    });
    await cedi();
    metti(
      g,
      new T.ExtrudeGeometry(s, {
        depth: 0.9,
        bevelEnabled: true,
        bevelSize: 0.12,
        bevelThickness: 0.12,
        bevelSegments: 2,
        curveSegments: 40,
      }),
      nero2,
      0,
      0.6,
      3.05,
    );
    for (const x of [-8.1, 0, 8.1]) {
      await cedi();
      const v = ventola(g, 3.7, lama, 11);
      v.position.set(x, H / 2 + 0.6, 3.3);
      v.userData.verso = x ? 1 : -1;
      metti(g, new T.TorusGeometry(3.86, 0.07, 8, 56), alu, x, H / 2 + 0.6, 4.08);
    }
    metti(g, scat(8.6, 0.7, 0.16, 0.02), oro, -2.4, 0.2, 0.3);
    metti(g, scat(0.18, 12.4, 4.4, 0.03), alu, -12.8, 6, 2);
    targa(
      g,
      9,
      1.3,
      1024,
      (c, w, h) => {
        c.fillStyle = '#f4f5f2';
        c.font = `600 100px ${MONO}`;
        c.textBaseline = 'middle';
        c.textAlign = 'center';
        c.fillText('RADEON RX 6650 XT', w / 2, h / 2 + 6);
      },
      0,
      H + 0.66,
      1.8,
    );
  }
  await cedi();
  {
    const g = pezzo('psu', 24, -1.2, 2);
    metti(g, scat(15, 8.6, 14, 0.3), nero, 0, 4.3, 0);
    metti(g, cil(5.7, 0.12, 48), plastica, 0, 8.62, 0);
    const h = new T.Group();
    h.position.set(0, 8.35, 0);
    h.rotation.x = -Math.PI / 2;
    g.add(h);
    ventola(h, 5.4, lama, 9).userData.verso = 1;
    for (const r of [1.6, 3, 4.4, 5.7])
      metti(g, new T.TorusGeometry(r, 0.07, 6, 48), grigio, 0, 8.85, 0, Math.PI / 2);
    for (let i = 0; i < 4; i++)
      metti(g, cil(0.07, 11.4, 8), grigio, 0, 8.85, 0, Math.PI / 2, 0, (i * Math.PI) / 4);
    targa(
      g,
      9,
      3.4,
      1024,
      (c, w, H) => {
        c.fillStyle = '#e8b23c';
        c.font = `600 210px ${MONO}`;
        c.textAlign = 'center';
        c.fillText('650 W', w / 2, H * 0.5);
        c.fillStyle = '#e9edee';
        c.font = `400 84px ${MONO}`;
        c.fillText('SHARKOON GOLD', w / 2, H * 0.78);
      },
      0,
      4.4,
      7.02,
      0,
      0,
      0,
    );
    const guaina = mat('#1f2426', 0.8, 0),
      gialla = mat('#e8b23c', 0.6, 0.1); // i cavi restano attaccati all'alimentatore
    for (let i = 0; i < 8; i++) {
      const o = (i - 3.5) * 0.52,
        v = (x, y, z) => new T.Vector3(x - 24, y + 1.2, z - 2),
        c = new T.CatmullRomCurve3([
          v(11.2, 1.4, -3.8 + o),
          v(11.4, 4.6, -3.8 + o),
          v(14, 6.4 + Math.abs(o) * 0.2, -3.4 + o * 0.9),
          v(16.4, 4.6, -1.4 + o * 0.7),
          v(17.2, 2.6, 0.4 + o * 0.55),
        ]);
      metti(g, new T.TubeGeometry(c, 36, 0.2, 8), i % 4 === 1 ? gialla : guaina);
    }
  }
  await cedi();
  // guide sottili: dal pezzo sollevato al suo posto
  const guida = new T.MeshBasicMaterial({ color: '#e0492e' }),
    GUIDE = [];
  const guidaPer = (k, x, z, base) => {
    const o = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 1, 6), guida);
    o.visible = false;
    tutto.add(o);
    GUIDE.push({ o, k, x, z, base });
  };
  for (const [x, z] of [
    [-1.7, -1.7],
    [1.7, 1.7],
    [-1.7, 1.7],
    [1.7, -1.7],
  ])
    guidaPer('cpu', x, z, 0.6);
  for (const x of [-3.6, 3.6]) guidaPer('ssd', x, 0, 0.4);
  for (const k of ['ram0', 'ram1']) for (const z of [-6.2, 6.2]) guidaPer(k, 0, z, 0.8);

  // gli impulsi corrono sulle piste quando il PC è acceso
  const NI = 64,
    imp = new T.InstancedMesh(
      new T.BoxGeometry(0.6, 0.06, 0.14),
      new T.MeshBasicMaterial({ color: '#ffd21a' }),
      NI,
    ),
    fant = new T.Object3D();
  imp.frustumCulled = false;
  imp.visible = false;
  scheda.add(imp);
  const corsie = PISTE.map((p) => {
    let l = 0;
    const s = p.slice(1).map((b, i) => {
      const a = p[i],
        d = Math.hypot(b[0] - a[0], b[1] - a[1]),
        r = { a, b, d, l };
      l += d;
      return r;
    });
    return { s, l };
  });
  const giri = Array.from({ length: NI }, (_, i) => ({
    c: (i * 17) % corsie.length,
    p: (i * 0.37) % 1,
    v: 3.2 + (i % 5),
  }));

  /* ---------- smontaggio: ogni pezzo ha la sua finestra di scorrimento ---------- */
  const ORDINE = ['gpu', 'ram', 'cpu', 'ssd', 'psu', 'motherboard'],
    E = {},
    Q = {},
    voce = (k) => voci[ORDINE_V.indexOf(k)],
    ORDINE_V = voci.map((v) => v.dataset.pezzo);
  ORDINE.forEach((k) => {
    E[k] = 0;
    Q[k] = 0;
  });
  const liscio = (x, a, b) => {
    x = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  let meta = 0,
    ora = 0,
    m = 0,
    mMeta = 0,
    acceso = false,
    vel = 0,
    sopra = null,
    W = 1,
    H = 1,
    buca = { x: 0, y: 0, l: 1, k: 0 },
    visibile = true,
    raf = 0,
    prima = 0,
    attivo = -1,
    codice = false,
    sporco = true;
  const giraU = { y: 0, p: 0, vy: 0 };
  function tempi(t) {
    if (stretto.matches && !calmo.matches) {
      const passo = 0.7 / 7,
        i = Math.floor((t - 0.28) / passo);
      attivo = Math.min(6, i);
      ORDINE.forEach((k, n) => (E[k] = liscio(t, 0.28 + n * passo - 0.02, 0.28 + n * passo + passo * 0.55)));
    } else {
      attivo = -1;
      ORDINE.forEach((k, n) => (E[k] = liscio(t, 0.27 + n * 0.075, 0.27 + n * 0.075 + 0.15)));
    }
  }
  const f = (k) => E[k] * (1 - liscio(m, ORDINE.indexOf(k) * 0.06, 0.7 + ORDINE.indexOf(k) * 0.06));
  function posa() {
    const c = G.cpu,
      s = G.ssd,
      g = G.gpu,
      a = G.ram0,
      b = G.ram1,
      p = G.psu,
      u = (o) => o.userData,
      e = {};
    ORDINE.forEach((k) => (e[k] = f(k)));
    c.position.y = u(c).y + e.cpu * 11 + Q.cpu * 1.4;
    c.rotation.set(e.cpu * 0.16 + Q.cpu * 0.2, Q.cpu * -0.4, 0);
    s.position.set(u(s).x - e.ssd * 3, u(s).y + e.ssd * 5.4 + Q.ssd * 1.2, u(s).z + e.ssd * 1);
    s.rotation.set(e.ssd * 0.2 + Q.ssd * 0.25, Q.ssd * -0.2, 0);
    a.position.set(u(a).x + e.ram * 1.4, u(a).y + e.ram * 8 + Q.ram * 1.2, u(a).z);
    b.position.set(u(b).x + e.ram * 3.6, u(b).y + e.ram * 10.5 + Q.ram * 1.6, u(b).z);
    g.position.set(
      u(g).x + e.gpu * 0.6,
      u(g).y - e.gpu * 1.6 + Math.sin(Math.min(1, e.gpu) * Math.PI) * 7 + Q.gpu * 0.8,
      u(g).z + e.gpu * 19,
    );
    g.rotation.set(-e.gpu * 0.1, Q.gpu * 0.12, 0);
    p.position.set(u(p).x - e.psu * 4, u(p).y + Q.psu * 1, u(p).z + e.psu * 10);
    p.rotation.y = e.psu * 0.12 - Q.psu * 0.12;
    for (const q of GUIDE) {
      const o = G[q.k],
        y0 = q.base,
        y1 = o.position.y - 0.1,
        su = y1 - y0 > 0.5;
      q.o.visible = su && !codice;
      if (su) {
        const x = q.k === 'ssd' ? (o.position.x + u(o).x) / 2 + q.x : o.position.x + q.x;
        q.o.position.set(q.k.startsWith('ram') ? o.position.x : x, (y0 + y1) / 2, u(o).z + q.z);
        q.o.scale.y = y1 - y0;
        if (q.k === 'ssd') {
          q.o.position.x = o.position.x + q.x;
        }
      }
    }
  }
  const mira = new T.Vector3(),
    pv = new T.Vector3();
  function inquadra() {
    // dentro il foro si vede il PC montato; quando la carta sparisce la camera si allontana
    const mob = stretto.matches,
      k = buca.k,
      e = liscio(ora, 0.19, 0.46) * (1 - liscio(m, 0.25, 1));
    const largo = mob ? W - 12 : W - 88 - 20 - 36 - 2 * Math.max(206, Math.min(270, W * 0.185)) - 24,
      u0 = buca.l / (mob ? 32 : 35),
      u1 = mob ? largo / 44 : Math.min((W - 240) / 60, (H - 300) / 22),
      u2 = mob ? largo / 48 : Math.min(largo / 49, (H - 220) / 30);
    const u = u0 + (u1 + (u2 - u1) * e - u0) * k,
      d = H / (2 * Math.tan((cam.fov * Math.PI) / 360) * u),
      yaw =
        ((-24 + Math.min(ora, 0.2) * 30 + e * 54 + (ora > 0.46 ? (ora - 0.46) * 8 : 0)) * Math.PI) / 180 +
        giraU.y,
      pit = ((26 + e * 7 + (mob ? 5 : 0)) * Math.PI) / 180 + giraU.p;
    const tx = 1 + e * 2.4 + k * (1 - e) * (mob ? 5 : 7.5),
      ty = 5 + e * 1.2,
      tz = e * 8;
    cam.position.set(
      tx + Math.sin(yaw) * Math.cos(pit) * d,
      ty + Math.sin(pit) * d,
      tz + Math.cos(yaw) * Math.cos(pit) * d,
    );
    cam.lookAt(mira.set(tx, ty, tz));
    const cx = buca.x + (W / 2 + (mob ? 6 : 44) - buca.x) * k,
      cy = buca.y + ((mob ? H * 0.42 : H * (0.45 - 0.03 * (1 - e))) - buca.y) * k;
    cam.aspect = W / H;
    cam.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H);
    cam.updateProjectionMatrix();
  }
  const APPIGLI = {
    cpu: ['cpu', -1.9, 0.6, 1.2],
    ssd: ['ssd', -3.6, 0.2, 0.8],
    gpu: ['gpu', -12.4, 3, 3.4],
    ram: ['ram1', 0.3, 3.4, -5.6],
    motherboard: ['', 12, 0, -8.8],
    psu: ['psu', 5.5, 8.4, 4],
  };
  function etichette() {
    const mob = stretto.matches,
      fuori = lista.hasAttribute('hidden'),
      fermo = calmo.matches;
    voci.forEach((v, i) => {
      const k = v.dataset.pezzo,
        n = ORDINE.indexOf(k),
        o = mob && fermo ? 1 : mob ? (attivo === n ? liscio(f(k), 0.1, 0.5) : 0) : liscio(f(k), 0.55, 0.95);
      v.style.opacity = o;
      v.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      const p = fili.children[i];
      if (mob || fuori || o <= 0.01) {
        p.style.visibility = 'hidden';
        return;
      }
      const [g, x, y, z] = APPIGLI[k];
      pv.set(x, y, z)
        .applyMatrix4((g ? G[g] : scheda).matrixWorld)
        .project(cam);
      const px = ((pv.x + 1) / 2) * W,
        py = ((1 - pv.y) / 2) * H,
        sin = v.classList.contains('sin'),
        vx = v.offsetLeft,
        vy = v.offsetTop + 13,
        x0 = sin ? vx + v.firstElementChild.offsetWidth + 12 : vx - 12,
        x1 = sin ? x0 + 22 : x0 - 22;
      p.style.visibility = 'visible';
      p.setAttribute('d', `M${x0.toFixed(1)} ${vy}H${x1.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}`);
      p.setAttribute('stroke-dashoffset', 1 - o);
    });
    const fine = fermo ? 1 : mob ? (attivo >= 6 ? 1 : 0) : liscio(ora, 0.8, 0.88);
    nota.style.opacity = fine;
    nota.classList.toggle('muta', fine < 0.5);
  }
  function chiedi() {
    sporco = true;
    if (!raf && visibile && !signal.aborted) raf = requestAnimationFrame(giro);
  }
  function giro(t) {
    raf = 0;
    const dt = Math.min(0.05, (t - prima) / 1000 || 0.016);
    prima = t;
    if (!visibile || document.hidden) return;
    const c = calmo.matches,
      av = (v, d, r) => {
        const n = c ? d : v + (d - v) * (1 - Math.exp(-dt * r));
        return Math.abs(d - n) < 0.0006 ? d : n;
      };
    let vivo = false;
    const o1 = av(ora, meta, 9),
      m1 = av(m, mMeta, 2.6);
    if (o1 !== ora || m1 !== m) vivo = true;
    ora = o1;
    m = m1;
    tempi(ora);
    for (const k of ORDINE) {
      const q = av(Q[k], sopra === k && !acceso ? 1 : 0, 9);
      if (q !== Q[k]) {
        Q[k] = q;
        vivo = true;
      }
    }
    const gira = acceso && m > 0.9 && !c,
      v1 = vel + ((gira ? 1 : 0) - vel) * Math.min(1, dt * 1.6);
    vel = v1 < 0.004 && !gira ? 0 : v1;
    if (vel) {
      ventole.forEach((v) => (v.rotation.z += vel * 9 * dt * v.userData.verso));
      vivo = true;
    }
    imp.visible = gira && !codice;
    if (gira) {
      giri.forEach((q, i) => {
        const c = corsie[q.c];
        q.p += (q.v * dt) / c.l;
        if (q.p > 1) {
          q.p = 0;
          q.c = (q.c + 7) % corsie.length;
        }
        const d = q.p * c.l,
          sg = c.s.find((s) => d <= s.l + s.d) || c.s.at(-1),
          h = (d - sg.l) / sg.d;
        fant.position.set(sg.a[0] + (sg.b[0] - sg.a[0]) * h, 0.04, sg.a[1] + (sg.b[1] - sg.a[1]) * h);
        fant.rotation.y = -Math.atan2(sg.b[1] - sg.a[1], sg.b[0] - sg.a[0]);
        fant.updateMatrix();
        imp.setMatrixAt(i, fant.matrix);
      });
      imp.instanceMatrix.needsUpdate = true;
    }
    if (vivo || sporco) {
      sporco = false;
      posa();
      inquadra();
      tutto.updateMatrixWorld();
      R.render(scena, cam);
      etichette();
    }
    if (vivo || gira) raf = requestAnimationFrame(giro);
  }
  function misura() {
    W = quadroEl.clientWidth;
    H = tela.clientHeight || quadroEl.clientHeight;
    const d = Math.min(devicePixelRatio || 1, stretto.matches ? 2 : 1.6);
    R.setPixelRatio(d);
    R.setSize(W, H, false);
    chiedi();
  }

  /* ---------- mano: trascina per girare, indica per riconoscere ---------- */
  const raggio = new T.Raycaster(),
    v2 = new T.Vector2();
  let presa = null;
  const sotto = (e) => {
    const r = tela.getBoundingClientRect();
    v2.set(((e.clientX - r.left) / W) * 2 - 1, -((e.clientY - r.top) / H) * 2 + 1);
    raggio.setFromCamera(v2, cam);
    let o = raggio.intersectObjects([...Object.values(G), scheda], true)[0]?.object;
    if (!o) return null;
    while (o && !o.userData.k && o !== scheda) o = o.parent;
    return o === scheda ? 'motherboard' : (o?.userData.k?.replace(/\d/, '') ?? null);
  };
  const indica = (k) => {
    if (k === sopra) return;
    sopra = k;
    voci.forEach((v) => v.classList.toggle('sopra', v.dataset.pezzo === k));
    chiedi();
  };
  ascolta(tela, 'pointerdown', (e) => {
    presa = { x: e.clientX, y: e.clientY, a: giraU.y, b: giraU.p };
    tela.setPointerCapture(e.pointerId);
    tela.classList.add('presa');
  });
  ascolta(
    tela,
    'pointermove',
    (e) => {
      if (presa) {
        giraU.y = presa.a - (e.clientX - presa.x) * 0.006;
        if (e.pointerType === 'mouse')
          giraU.p = Math.max(-0.3, Math.min(0.75, presa.b + (e.clientY - presa.y) * 0.004));
        chiedi();
      } else if (e.pointerType === 'mouse' && buca.k > 0.9) indica(sotto(e));
    },
    { passive: true },
  );
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'])
    ascolta(tela, n, () => {
      presa = null;
      tela.classList.remove('presa');
    });
  ascolta(tela, 'pointerleave', () => indica(null));
  voci.forEach((v) => {
    ascolta(v, 'pointerenter', (e) => {
      if (e.pointerType === 'mouse') indica(v.dataset.pezzo);
    });
    ascolta(v, 'pointerleave', () => indica(null));
  });
  ascolta(tasto, 'click', () => {
    acceso = !acceso;
    mMeta = acceso ? 1 : 0;
    tasto.setAttribute('aria-pressed', acceso);
    const stato = $('.stato', tasto);
    stato.textContent = acceso ? stato.dataset.acceso : stato.dataset.spento;
    chiedi();
  });

  /* ---------- si ferma quando il browser non lo disegna ---------- */
  if ('contentVisibility' in document.documentElement.style)
    ascolta(quadroEl, 'contentvisibilityautostatechange', (e) => {
      visibile = !e.skipped;
      if (visibile) chiedi();
    });
  else {
    const o = new IntersectionObserver(
      (v) => {
        visibile = v[0].isIntersecting;
        if (visibile) chiedi();
      },
      { rootMargin: '200px' },
    );
    o.observe(quadroEl);
    signal.addEventListener('abort', () => o.disconnect());
  }
  ascolta(tela, 'webglcontextlost', (e) => e.preventDefault());
  ascolta(tela, 'webglcontextrestored', chiedi);

  const filoDi = new T.MeshBasicMaterial({ color: luce, wireframe: true, transparent: true, opacity: 0.34 });
  // il primo disegno carica tutto sulla scheda grafica: lo si fa a gruppi di oggetti
  {
    const pezzi = [];
    tutto.traverse((o) => {
      if (o.isMesh && o.visible) pezzi.push(o);
    });
    pezzi.forEach((o) => (o.visible = false));
    misura();
    buca = { x: W / 2, y: H / 2, l: H * 0.6, k: 0 };
    posa();
    inquadra();
    for (const o of pezzi)
      if (o.material.map) {
        R.initTexture(o.material.map);
        await cedi();
      }
    await R.compileAsync(scena, cam).catch(() => {});
    // si va avanti solo quando la scheda grafica ha finito davvero, altrimenti si blocca lo scorrimento
    const gl = R.getContext(),
      quadro = async () => {
        const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        for (let n = 0; n < 60; n++) {
          await new Promise((r) => setTimeout(r, 16));
          const e = gl.clientWaitSync(f, 0, 0);
          if (e !== gl.TIMEOUT_EXPIRED) break;
        }
        gl.deleteSync(f);
      };
    R.render(scena, cam);
    await quadro();
    for (let i = 0; i < pezzi.length; i += 24) {
      pezzi.slice(i, i + 24).forEach((o) => (o.visible = true));
      tutto.updateMatrixWorld();
      R.render(scena, cam);
      await quadro();
    }
    chiedi();
  }
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(raf);
    R.dispose();
  });
  return {
    misura,
    passo(t, b) {
      if (calmo.matches) t = 1;
      if (t === meta && b.k === buca.k && b.x === buca.x && b.y === buca.y && b.l === buca.l) return;
      meta = t;
      buca = b;
      chiedi();
    },
    codice(su) {
      codice = su;
      scena.overrideMaterial = su ? filoDi : null;
      ombra.visible = !su;
      chiedi();
    },
  };
}

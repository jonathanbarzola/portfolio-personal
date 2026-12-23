/*
 * Campo de embeddings en los márgenes, que se mueve como un cielo de estrellas.
 * - Cada grupo deriva muy despacio y cada punto oscila y titila a su ritmo.
 * - Al hacer scroll, los puntos grandes se desplazan un poco más: parecen más cerca.
 * - Al señalar un elemento con [data-link], se conecta con sus vecinos más cercanos.
 */
const COLUMN = 640, NEIGHBOURS = 5;
const DRIFT = 5;        // velocidad máxima de un grupo, en píxeles por segundo
const PARALLAX = 0.05;  // cuánto acompañan los puntos al scroll
const EDGE = 40;        // salen y entran fuera de la pantalla

interface Point {
  x0: number; y0: number; x: number; y: number;
  r: number; phase: number; pace: number; speed: number; heat: number;
}

const canvas = document.querySelector('canvas')!;
const g = canvas.getContext('2d')!;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 0, H = 0, points: Point[] = [], target: HTMLElement | null = null, frame = 0;
let ink = '', hot = '', dark = false;
const near = new Set<Point>();

let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const spread = () => (random() + random() + random() - 1.5) / 1.5;

function setup() {
  const d = Math.min(devicePixelRatio, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * d; canvas.height = H * d;
  g.setTransform(d, 0, 0, d, 0, 0);
  seed = 7; points = []; near.clear();
  const margin = (W - COLUMN) / 2 - 56;
  if (margin >= 60) {
    for (const right of [false, true]) for (let k = 0; k < 7; k++) {
      const cx = random() * margin, cy = random() * H, s = 40 + random() * 80;
      const speed = -DRIFT * (0.35 + 0.65 * random());
      for (let i = 0; i < 34; i++) {
        const x = cx + spread() * s, y0 = cy + spread() * s * 1.5;
        const r = 0.7 + random() ** 2 * 1.5, phase = random() * 6.28, pace = 0.6 + random() * 0.8;
        if (x > 0 && x < margin) points.push({ x0: right ? W - x : x, y0, x: 0, y: 0, r, phase, pace, speed, heat: 0 });
      }
    }
  }
  kick();
}

function readColors() {
  const c = getComputedStyle(canvas);
  ink = c.color; hot = c.outlineColor;
  dark = document.documentElement.dataset.theme === 'dark';
  kick();
}

function place(time: number) {
  const s = still ? 0 : time / 1000, span = H + EDGE * 2;
  const scroll = still ? 0 : scrollY * PARALLAX;
  for (const p of points) {
    const y = p.y0 + p.speed * s - scroll * p.r + EDGE;
    p.x = p.x0 + (still ? 0 : Math.sin(s * 0.22 * p.pace + p.phase) * 7);
    p.y = (((y % span) + span) % span) - EDGE + (still ? 0 : Math.cos(s * 0.18 * p.pace + p.phase) * 5);
  }
}

/* Punto de la fila desde el que salen las conexiones. */
function anchor(el: HTMLElement) {
  const b = el.getBoundingClientRect();
  return { left: b.left - 4, right: b.right + 4, y: b.top + Math.min(b.height, 44) / 2 };
}

function pick() {
  near.clear();
  if (!target) return;
  const a = anchor(target);
  for (const right of [false, true]) {
    points.filter((p) => (p.x0 > W / 2) === right)
      .map((p) => ({ p, d: Math.hypot(p.x - (right ? a.right : a.left), (p.y - a.y) * 1.3) }))
      .sort((m, n) => m.d - n.d).slice(0, NEIGHBOURS).forEach(({ p }) => near.add(p));
  }
}

function draw(time: number) {
  frame = 0;
  g.clearRect(0, 0, W, H);
  place(time);
  const a = target && anchor(target);
  for (const p of points) {
    const on = near.has(p);
    p.heat = still ? +on : p.heat + (+on - p.heat) * 0.16;
    if (on && a) {
      const from = p.x < W / 2 ? a.left : a.right;
      g.globalAlpha = 0.55 * p.heat;
      g.strokeStyle = hot;
      g.beginPath();
      g.moveTo(from, a.y);
      g.lineTo(from + (p.x - from) * p.heat, a.y + (p.y - a.y) * p.heat);
      g.stroke();
    }
    const twinkle = still ? 0 : Math.sin((time / 1000) * 0.9 * p.pace + p.phase * 3);
    g.globalAlpha = p.heat > 0.05 ? 0.4 + 0.6 * p.heat : (dark ? 0.5 + 0.3 * twinkle : 0.34 + 0.13 * twinkle);
    g.fillStyle = p.heat > 0.05 ? hot : ink;
    g.beginPath();
    g.arc(p.x, p.y, p.r + p.heat * 2.2, 0, 7);
    g.fill();
  }
  if (!still && points.length) kick();
}
function kick() { if (!frame) frame = requestAnimationFrame(draw); }

readColors();
setup();
addEventListener('resize', setup);
addEventListener('scroll', () => { if (target) { pick(); kick(); } }, { passive: true });
new MutationObserver(readColors).observe(document.documentElement, { attributeFilter: ['data-theme'] });

document.querySelectorAll<HTMLElement>('[data-link]').forEach((el) => {
  const enter = () => { target = el; pick(); kick(); };
  const leave = () => { if (target === el) { target = null; near.clear(); kick(); } };
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
  el.addEventListener('focusin', enter);
  el.addEventListener('focusout', leave);
});

/*
 * Campo de embeddings en los márgenes. Al señalar un elemento con [data-link],
 * se conecta con los puntos más cercanos, como una búsqueda vectorial.
 */
const COLUMN = 640, NEIGHBOURS = 5, INK = '27,29,32', HOT = '226,69,42';

interface Point { x: number; y: number; r: number; phase: number; heat: number }

const canvas = document.querySelector('canvas')!;
const g = canvas.getContext('2d')!;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 0, H = 0, points: Point[] = [], target: HTMLElement | null = null, frame = 0;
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
      for (let i = 0; i < 34; i++) {
        const x = cx + spread() * s, y = cy + spread() * s * 1.5;
        const r = 0.8 + random() * 1.3, phase = random() * 6.28;
        if (x > 0 && x < margin) points.push({ x: right ? W - x : x, y, r, phase, heat: 0 });
      }
    }
  }
  kick();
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
    points.filter((p) => (p.x > W / 2) === right)
      .map((p) => ({ p, d: Math.hypot(p.x - (right ? a.right : a.left), (p.y - a.y) * 1.3) }))
      .sort((m, n) => m.d - n.d).slice(0, NEIGHBOURS).forEach(({ p }) => near.add(p));
  }
}

function draw(time: number) {
  frame = 0;
  g.clearRect(0, 0, W, H);
  const a = target && anchor(target);
  for (const p of points) {
    const on = near.has(p);
    p.heat = still ? +on : p.heat + (+on - p.heat) * 0.16;
    const x = still ? p.x : p.x + Math.sin(time / 2600 + p.phase) * 4;
    const y = still ? p.y : p.y + Math.cos(time / 3100 + p.phase) * 4;
    if (on && a) {
      const from = x < W / 2 ? a.left : a.right;
      g.strokeStyle = `rgba(${HOT},${0.55 * p.heat})`;
      g.beginPath();
      g.moveTo(from, a.y);
      g.lineTo(from + (x - from) * p.heat, a.y + (y - a.y) * p.heat);
      g.stroke();
    }
    g.fillStyle = p.heat > 0.05 ? `rgba(${HOT},${0.4 + 0.6 * p.heat})` : `rgba(${INK},.34)`;
    g.beginPath();
    g.arc(x, y, p.r + p.heat * 2.2, 0, 7);
    g.fill();
  }
  if (!still && points.length) kick();
}
const kick = () => { if (!frame) frame = requestAnimationFrame(draw); };

setup();
addEventListener('resize', setup);
if (still) addEventListener('scroll', () => { if (target) { pick(); kick(); } }, { passive: true });

document.querySelectorAll<HTMLElement>('[data-link]').forEach((el) => {
  const enter = () => { target = el; pick(); kick(); };
  const leave = () => { if (target === el) { target = null; near.clear(); kick(); } };
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
  el.addEventListener('focusin', enter);
  el.addEventListener('focusout', leave);
});

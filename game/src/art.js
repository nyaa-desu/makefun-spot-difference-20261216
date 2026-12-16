// art.js — one art direction for the whole Night Train: deep indigo night,
// warm amber lamplight, teal accents, cream paper, rounded storybook shapes.
// Every scene is painted with these helpers so both panels share a hand.

export const INK = '#23203d';
export const CREAM = '#f6ead2';
export const PAPER = '#fdf6e3';
export const AMBER = '#ffb84d';
export const AMBER_D = '#e07f2e';
export const TEAL = '#2a9d8f';
export const TEAL_D = '#1d6f66';
export const ROSE = '#e56b6f';
export const PLUM = '#5b4b8a';
export const NIGHT = '#1b2148';
export const NIGHT2 = '#2c3468';
export const WOOD = '#8a5a3b';
export const WOOD_D = '#65401f';
export const BRASS = '#d9a441';

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
export function fillRR(c, x, y, w, h, r, col) {
  rr(c, x, y, w, h, r); c.fillStyle = col; c.fill();
}
export function circ(c, x, y, r, col) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill();
}
export function ell(c, x, y, rx, ry, col, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = col; c.fill();
}
export function line(c, x1, y1, x2, y2, col, w = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function tri(c, x1, y1, x2, y2, x3, y3, col) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3);
  c.closePath(); c.fillStyle = col; c.fill();
}
export function text(c, s, x, y, size, col, align = 'center', weight = '700') {
  c.fillStyle = col;
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
export function star4(c, x, y, r, col) {
  c.beginPath();
  c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y);
  c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y);
  c.quadraticCurveTo(x, y, x, y - r);
  c.fillStyle = col; c.fill();
}
// Deterministic pseudo-random from a seed, so both panels share every star.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function starfield(c, w, h, seed, n = 70, ymax = 1) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h * ymax, s = 0.8 + r() * 1.9;
    c.globalAlpha = 0.35 + r() * 0.65;
    if (r() < 0.16) star4(c, x, y, s * 3.2, '#ffe9b8');
    else circ(c, x, y, s, '#fff6dd');
  }
  c.globalAlpha = 1;
}
export function moon(c, x, y, r, flip = false) {
  circ(c, x, y, r, '#f7e3ae');
  circ(c, x + (flip ? -r * 0.45 : r * 0.45), y - r * 0.18, r * 0.86, NIGHT);
  circ(c, x - r * 0.35, y + r * 0.3, r * 0.12, '#e8cf92');
}
export function lampGlow(c, x, y, r) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, 'rgba(255,196,96,0.55)');
  g.addColorStop(1, 'rgba(255,196,96,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function hangingLamp(c, x, y, lit = true, shade = TEAL) {
  line(c, x, y - 46, x, y - 12, INK, 3);
  tri(c, x - 24, y + 8, x + 24, y + 8, x, y - 16, shade);
  if (lit) { lampGlow(c, x, y + 16, 62); circ(c, x, y + 14, 9, '#ffd98a'); }
  else circ(c, x, y + 14, 9, '#8d8fa8');
}
export function signBoard(c, x, y, w, h, label, sub = '', board = TEAL_D) {
  fillRR(c, x - w / 2, y - h / 2, w, h, 8, board);
  rr(c, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, 6);
  c.strokeStyle = 'rgba(246,234,210,.75)'; c.lineWidth = 2; c.stroke();
  text(c, label, x, y - (sub ? 9 : 0), Math.min(24, w / (label.length * 0.62)), CREAM);
  if (sub) text(c, sub, x, y + 15, 13, '#cfe8dd', 'center', '400');
}
export function windowArch(c, x, y, w, h, seed, curtain = ROSE) {
  fillRR(c, x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, 26, WOOD_D);
  fillRR(c, x - w / 2, y - h / 2, w, h, 22, NIGHT);
  c.save(); rr(c, x - w / 2, y - h / 2, w, h, 22); c.clip();
  c.translate(x - w / 2, y - h / 2);
  starfield(c, w, h, seed, 26);
  ell(c, w * 0.5, h * 1.08, w * 0.75, h * 0.34, '#141a3d');
  c.restore();
  line(c, x, y - h / 2, x, y + h / 2, WOOD_D, 5);
  line(c, x - w / 2, y, x + w / 2, y, WOOD_D, 5);
  tri(c, x - w / 2, y - h / 2, x - w / 2 + 26, y - h / 2, x - w / 2, y + 6, curtain);
  tri(c, x + w / 2, y - h / 2, x + w / 2 - 26, y - h / 2, x + w / 2, y + 6, curtain);
}

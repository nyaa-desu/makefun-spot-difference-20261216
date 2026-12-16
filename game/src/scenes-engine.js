// scenes-engine.js — Scene 5: The Engine Cab (11 differences).
import { circ, ell, fillRR, line, rr, star4, starfield, text, tri,
  INK, CREAM, PAPER, AMBER, TEAL, ROSE, WOOD, WOOD_D, BRASS } from './art.js';
import { pippa, milo } from './characters.js';

function gauge(c, x, y, r, angle, label) {
  circ(c, x, y, r, BRASS); circ(c, x, y, r - 6, CREAM);
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
    circ(c, x + Math.cos(a) * (r - 13), y + Math.sin(a) * (r - 13), i % 4 ? 1.7 : 2.8, INK);
  }
  line(c, x, y, x + Math.cos(angle) * (r - 12), y + Math.sin(angle) * (r - 12), ROSE, 3.6);
  circ(c, x, y, 4, INK);
  text(c, label, x, y + r - 13, 10, INK, 'center', '400');
}
function valveWheel(c, x, y, r, col) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = col; c.lineWidth = 8; c.stroke();
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI;
    line(c, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r, col, 6);
  }
  circ(c, x, y, 8, BRASS);
}

export const engineScene = {
  id: 'engine', name: 'The Engine Cab', place: 'The footplate · full steam to Starfall',
  intro: 'Driver Ember lets Pippa take the regulator. Milo is in charge of the whistle. Heaven help us.',
  diffs: [
    { x: 142, y: 142, r: 40, label: 'The steam gauge needle moved' },
    { x: 316, y: 322, r: 42, label: 'The regulator lever shifted' },
    { x: 452, y: 186, r: 42, label: 'A valve wheel changed colour' },
    { x: 176, y: 344, r: 44, label: 'The firebox flames changed colour' },
    { x: 492, y: 428, r: 42, label: 'The coal shovel went missing' },
    { x: 546, y: 92, r: 38, label: 'The cab bell vanished' },
    { x: 300, y: 84, r: 42, label: 'A pipe lost one of its stripes' },
    { x: 382, y: 142, r: 38, label: 'The pressure lamp changed colour' },
    { x: 84, y: 246, r: 38, label: 'The engine number plate changed' },
    { x: 524, y: 228, r: 40, label: 'The signal outside changed colour' },
    { x: 396, y: 440, r: 38, label: 'The oil can changed colour' },
  ],
  paint(c, alt) {
    c.fillStyle = '#2c2a44'; c.fillRect(0, 0, 600, 500);
    // riveted cab wall
    for (let x = 18; x < 600; x += 44)
      for (let y = 18; y < 420; y += 52) circ(c, x, y, 2.6, 'rgba(246,234,210,.18)');
    c.fillStyle = '#1f1d33'; c.fillRect(0, 452, 600, 48);
    for (let x = 0; x < 600; x += 58) line(c, x, 454, x - 20, 500, 'rgba(246,234,210,.1)', 4);
    // pipes across the top (diff 7: stripes)
    fillRR(c, 0, 66, 600, 34, 8, '#565d85');
    fillRR(c, 0, 72, 600, 8, 4, 'rgba(255,255,255,.22)');
    const stripes = alt ? 3 : 4;
    for (let i = 0; i < stripes; i++) fillRR(c, 238 + i * 42, 66, 16, 34, 3, BRASS);
    fillRR(c, 30, 66, 16, 34, 3, BRASS); fillRR(c, 540, 66, 16, 34, 3, BRASS);
    // bell (diff 6)
    if (!alt) {
      line(c, 546, 100, 546, 116, INK, 4);
      tri(c, 528, 128, 564, 128, 546, 98, BRASS);
      ell(c, 546, 130, 19, 5, '#b9822e');
      circ(c, 546, 138, 5, INK);
      line(c, 560, 128, 566, 168, ROSE, 3.4);
    }
    // boiler front, left
    circ(c, 176, 286, 128, '#3f4a6b');
    circ(c, 176, 286, 112, '#4c5878');
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      circ(c, 176 + Math.cos(a) * 118, 286 + Math.sin(a) * 118, 4.4, BRASS);
    }
    // number plate (diff 9)
    fillRR(c, 52, 228, 64, 38, 9, ROSE);
    rr(c, 57, 233, 54, 28, 6); c.strokeStyle = CREAM; c.lineWidth = 2; c.stroke();
    text(c, alt ? 'No 6' : 'No 9', 84, 248, 20, CREAM);
    // gauges (diff 1) + pressure lamp (diff 8)
    gauge(c, 142, 142, 38, alt ? -0.4 : -2.3, 'STEAM');
    gauge(c, 238, 142, 30, -1.4, 'AIR');
    circ(c, 382, 142, 17, INK);
    const lampCol = alt ? ROSE : '#57c785';
    const g = c.createRadialGradient(382, 142, 2, 382, 142, 48);
    g.addColorStop(0, alt ? 'rgba(229,107,111,.65)' : 'rgba(87,199,133,.6)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(382, 142, 48, 0, Math.PI * 2); c.fill();
    circ(c, 382, 142, 12, lampCol);
    text(c, 'PRESSURE', 382, 172, 11, CREAM, 'center', '400');
    // firebox door with flames (diff 4)
    fillRR(c, 116, 292, 120, 104, 14, INK);
    fillRR(c, 126, 302, 100, 84, 10, '#3a1408');
    c.save(); rr(c, 126, 302, 100, 84, 10); c.clip();
    const flame = alt ? '#57b8c7' : '#ff8c42', flame2 = alt ? '#b8ecf2' : '#ffd98a';
    for (let i = 0; i < 5; i++) {
      const fx = 142 + i * 18, fh = 34 + ((i * 29) % 26);
      tri(c, fx - 11, 390, fx + 11, 390, fx + (i % 2 ? 5 : -5), 390 - fh, flame);
      tri(c, fx - 6, 390, fx + 6, 390, fx, 390 - fh * 0.55, flame2);
    }
    ell(c, 176, 392, 56, 12, '#1c0d05');
    c.restore();
    rr(c, 116, 292, 120, 104, 14); c.strokeStyle = BRASS; c.lineWidth = 5; c.stroke();
    circ(c, 224, 344, 7, BRASS);
    // regulator lever (diff 2)
    fillRR(c, 282, 392, 76, 16, 7, INK);
    for (let i = 0; i < 5; i++) line(c, 290 + i * 15, 392, 290 + i * 15, 382, BRASS, 3.4);
    const lx = alt ? 344 : 300;
    line(c, 320, 396, lx, 322, BRASS, 8);
    circ(c, lx, 316, 13, ROSE);
    circ(c, lx - 4, 311, 4, '#ffb3b8');
    text(c, 'REGULATOR', 320, 424, 11, CREAM, 'center', '400');
    // valve wheels (diff 3)
    valveWheel(c, 452, 186, 34, alt ? TEAL : ROSE);
    valveWheel(c, 452, 278, 24, BRASS);
    line(c, 452, 220, 452, 254, '#565d85', 10);
    // cab window + signal outside (diff 10)
    fillRR(c, 492, 168, 92, 128, 16, WOOD_D);
    fillRR(c, 500, 176, 76, 112, 12, '#1b2148');
    c.save(); rr(c, 500, 176, 76, 112, 12); c.clip();
    c.translate(500, 176); starfield(c, 76, 112, 31, 18);
    ell(c, 38, 122, 58, 26, '#141a3d');
    c.restore();
    line(c, 524, 288, 524, 238, INK, 5);
    fillRR(c, 512, 206, 24, 40, 6, INK);
    circ(c, 524, 218, 7, alt ? '#57c785' : ROSE);
    circ(c, 524, 236, 7, alt ? '#3a3f5c' : '#3a3f5c');
    if (!alt) { /* red on top */ } else { circ(c, 524, 218, 7, '#3a3f5c'); circ(c, 524, 236, 7, '#57c785'); }
    // coal tender + shovel (diff 5)
    fillRR(c, 428, 404, 150, 58, 10, '#33304e');
    for (let i = 0; i < 12; i++) {
      const cx = 442 + (i * 37) % 122, cy = 398 + (i * 17) % 18;
      ell(c, cx, cy, 15, 10, i % 2 ? '#23203d' : '#3d3a5c');
      circ(c, cx - 4, cy - 3, 2.6, 'rgba(255,255,255,.35)');
    }
    if (!alt) {
      c.save(); c.translate(492, 428); c.rotate(0.7);
      line(c, 0, -34, 0, 16, WOOD, 6);
      tri(c, -13, 16, 13, 16, 0, 42, '#9aa0b5');
      c.restore();
    }
    // oil can (diff 11)
    fillRR(c, 378, 428, 36, 34, 7, alt ? PLUMC : TEAL);
    tri(c, 396, 428, 424, 404, 404, 428, alt ? PLUMC : TEAL);
    circ(c, 396, 424, 6, BRASS);
    star4(c, 396, 446, 7, CREAM);
    // Pippa at the controls, Milo on a crate by the whistle cord
    pippa(c, 250, 402, 0.92, {});
    crateSmall(c, 96, 446);
    milo(c, 96, 402, 0.9, { satchel: false });
    line(c, 120, 356, 120, 120, ROSE, 3);
    circ(c, 120, 362, 6, BRASS);
    text(c, 'whistle!', 96, 476, 12, 'rgba(246,234,210,.8)', 'center', '400');
  },
};
const PLUMC = '#5b4b8a';
function crateSmall(c, x, y) {
  fillRR(c, x - 34, y - 16, 68, 40, 6, '#a97a4c');
  rr(c, x - 29, y - 11, 58, 30, 4); c.strokeStyle = WOOD_D; c.lineWidth = 3.4; c.stroke();
}

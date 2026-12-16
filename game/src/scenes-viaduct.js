// scenes-viaduct.js — Scene 6: The Starfall Viaduct, finale (12 differences).
import { circ, ell, fillRR, line, rr, star4, starfield, text, tri, moon, rng,
  INK, CREAM, AMBER, TEAL, TEAL_D, ROSE, WOOD, WOOD_D, BRASS } from './art.js';
import { pippa, milo, passenger } from './characters.js';

function carriage(c, x, y, w, litWindows, label) {
  fillRR(c, x, y, w, 74, 12, TEAL_D);
  fillRR(c, x - 4, y - 12, w + 8, 16, 8, '#33284a');
  fillRR(c, x, y + 56, w, 8, 3, BRASS);
  const n = 3;
  for (let i = 0; i < n; i++) {
    const wx = x + 18 + i * ((w - 36) / (n - 1)) - 13;
    fillRR(c, wx, y + 14, 26, 34, 12, litWindows[i] ? '#ffd98a' : '#2c3468');
    rr(c, wx, y + 14, 26, 34, 12); c.strokeStyle = WOOD_D; c.lineWidth = 3; c.stroke();
  }
  if (label) text(c, label, x + w / 2, y + 66, 11, CREAM, 'center', '400');
  circ(c, x + 22, y + 82, 11, INK); circ(c, x + w - 22, y + 82, 11, INK);
  circ(c, x + 22, y + 82, 4.4, '#565d85'); circ(c, x + w - 22, y + 82, 4.4, '#565d85');
}

export const viaductScene = {
  id: 'viaduct', name: 'The Starfall Viaduct', place: 'Dawn over the gorge · last stop, Starfall',
  intro: 'The whole train leans out to watch the stars fall. Count them carefully — Pippa is.',
  diffs: [
    { x: 118, y: 76, r: 44, label: 'A comet streaked away' },
    { x: 502, y: 68, r: 40, label: 'The moon turned around' },
    { x: 300, y: 252, r: 42, label: 'A carriage window went dark' },
    { x: 176, y: 352, r: 38, label: 'A bridge lamp went out' },
    { x: 542, y: 298, r: 38, label: 'The bridge signal changed colour' },
    { x: 86, y: 296, r: 42, label: 'The Starfall sign changed its spelling' },
    { x: 448, y: 148, r: 44, label: 'A great puff of steam vanished' },
    { x: 300, y: 196, r: 42, label: 'The bunting changed its pattern' },
    { x: 66, y: 196, r: 42, label: 'Snow melted off the far peak' },
    { x: 300, y: 452, r: 42, label: 'The moon left the river' },
    { x: 526, y: 230, r: 40, label: 'Pippa swapped her lantern for a wave' },
    { x: 196, y: 206, r: 40, label: 'The roof cat slipped away' },
  ],
  paint(c, alt) {
    const sky = c.createLinearGradient(0, 0, 0, 500);
    sky.addColorStop(0, '#10163a'); sky.addColorStop(0.55, '#2c3468'); sky.addColorStop(1, '#6b4a72');
    c.fillStyle = sky; c.fillRect(0, 0, 600, 500);
    starfield(c, 600, 330, 41, 110);
    // falling stars
    const fr = rng(9);
    for (let i = 0; i < 7; i++) {
      const fx = 40 + fr() * 520, fy = 24 + fr() * 150;
      line(c, fx, fy, fx - 26, fy + 15, 'rgba(255,233,184,.75)', 2.4);
      star4(c, fx, fy, 5, '#ffe9b8');
    }
    // comet (diff 1)
    if (!alt) {
      const g = c.createLinearGradient(60, 108, 150, 62);
      g.addColorStop(0, 'rgba(140,220,230,0)'); g.addColorStop(1, 'rgba(140,220,230,.85)');
      c.strokeStyle = g; c.lineWidth = 9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(62, 106); c.lineTo(142, 64); c.stroke();
      circ(c, 148, 62, 10, '#dff7fa'); star4(c, 148, 62, 15, '#b8ecf2');
    }
    moon(c, 502, 68, 27, alt); // diff 2: flipped crescent
    // far peaks (diff 9: snow cap)
    tri(c, -30, 330, 66, 176, 170, 330, '#232a52');
    tri(c, 120, 330, 250, 206, 380, 330, '#1c2450');
    tri(c, 420, 330, 540, 196, 640, 330, '#232a52');
    if (!alt) {
      tri(c, 40, 220, 66, 176, 94, 222, '#eef2ff');
      ell(c, 66, 222, 27, 8, '#eef2ff');
    }
    tri(c, 512, 238, 540, 196, 570, 240, '#eef2ff');
    // gorge + river (diff 10: moon reflection)
    c.fillStyle = '#181e42'; c.fillRect(0, 392, 600, 108);
    ell(c, 300, 462, 330, 42, '#1d4a5e');
    const wr = rng(13);
    for (let i = 0; i < 26; i++) {
      c.globalAlpha = 0.25 + wr() * 0.5;
      line(c, wr() * 600, 428 + wr() * 62, 24 + wr() * 60 + wr() * 540, 428 + wr() * 62, '#8fd0dd', 2.2);
    }
    c.globalAlpha = 1;
    if (!alt) {
      ell(c, 300, 452, 26, 9, 'rgba(247,227,174,.9)');
      ell(c, 300, 466, 17, 6, 'rgba(247,227,174,.55)');
      ell(c, 300, 478, 10, 4, 'rgba(247,227,174,.35)');
    }
    // viaduct arches
    c.fillStyle = '#4a3a5e'; c.fillRect(0, 322, 600, 16);
    for (let i = 0; i < 4; i++) {
      const ax = 30 + i * 148;
      fillRR(c, ax, 338, 26, 96, 6, '#4a3a5e');
      c.beginPath(); c.arc(ax + 74, 392, 52, Math.PI, 0);
      c.strokeStyle = '#4a3a5e'; c.lineWidth = 17; c.stroke();
    }
    fillRR(c, 0, 314, 600, 10, 4, WOOD_D);
    for (let x = 6; x < 600; x += 34) line(c, x, 314, x, 330, WOOD_D, 4);
    // bridge lamps (diff 4: one out)
    for (const [lx, isDiff] of [[176, true], [330, false], [486, false]]) {
      line(c, lx, 314, lx, 368, INK, 5);
      circ(c, lx, 356, 13, INK);
      if (isDiff && alt) circ(c, lx, 356, 9, '#565d85');
      else {
        const g = c.createRadialGradient(lx, 356, 2, lx, 356, 44);
        g.addColorStop(0, 'rgba(255,196,96,.6)'); g.addColorStop(1, 'rgba(255,196,96,0)');
        c.fillStyle = g; c.beginPath(); c.arc(lx, 356, 44, 0, Math.PI * 2); c.fill();
        circ(c, lx, 356, 9, '#ffd98a');
      }
      tri(c, lx - 15, 348, lx + 15, 348, lx, 334, TEAL_D);
    }
    // Starfall sign (diff 6)
    line(c, 86, 314, 86, 330, INK, 5);
    fillRR(c, 18, 272, 136, 44, 9, TEAL_D);
    rr(c, 23, 277, 126, 34, 6); c.strokeStyle = 'rgba(246,234,210,.75)'; c.lineWidth = 2; c.stroke();
    text(c, alt ? 'STARFELL' : 'STARFALL', 86, 289, 19, CREAM);
    text(c, '· terminus ·', 86, 306, 11, '#cfe8dd', 'center', '400');
    passenger(c, 'owl', 86, 250, 0.62);
    // the train: engine + 3 carriages (diff 3: dark window; diff 11: Pippa)
    carriage(c, 36, 226, 118, [true, true, true], 'SLEEPER');
    carriage(c, 162, 226, 118, [true, true, true], 'DINING');
    carriage(c, 288, 226, 118, alt ? [true, false, true] : [true, true, true], 'MAIL');
    // roof cat (diff 12)
    if (!alt) {
      ell(c, 196, 208, 20, 10, '#3f4a6b');
      circ(c, 214, 202, 10, '#3f4a6b');
      tri(c, 206, 196, 205, 184, 213, 192, '#3f4a6b');
      tri(c, 218, 194, 222, 183, 226, 194, '#3f4a6b');
      c.beginPath(); c.moveTo(178, 206); c.quadraticCurveTo(162, 196, 166, 182);
      c.strokeStyle = '#3f4a6b'; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
      circ(c, 217, 201, 1.8, '#ffd98a');
    }
    // bunting along the carriages (diff 8: pattern)
    for (let i = 0; i < 12; i++) {
      const bx = 52 + i * 31, by = 196 + Math.sin(i * 0.9) * 5;
      const cols = alt ? [TEAL, TEAL, AMBER] : [ROSE, AMBER, TEAL];
      tri(c, bx - 11, by, bx + 11, by, bx, by + 20, cols[i % 3]);
    }
    line(c, 36, 192, 412, 192, 'rgba(246,234,210,.6)', 2);
    // engine
    fillRR(c, 414, 240, 132, 60, 14, '#7a4a63');
    fillRR(c, 414, 240, 132, 16, 8, '#5d3750');
    fillRR(c, 500, 196, 52, 104, 10, TEAL_D);
    fillRR(c, 494, 186, 64, 16, 7, '#33284a');
    fillRR(c, 508, 210, 36, 40, 12, '#ffd98a');
    c.save(); rr(c, 508, 210, 36, 40, 12); c.clip();
    pippa(c, 526, 252, 0.52, { lantern: !alt }); // diff 11 (in cab window)
    c.restore();
    fillRR(c, 424, 204, 22, 40, 6, INK);          // chimney
    ell(c, 435, 202, 17, 7, INK);
    circ(c, 470, 232, 15, BRASS);                  // dome
    circ(c, 448, 308, 17, INK); circ(c, 500, 308, 17, INK); circ(c, 540, 308, 13, INK);
    circ(c, 448, 308, 6, '#565d85'); circ(c, 500, 308, 6, '#565d85');
    tri(c, 546, 300, 576, 322, 546, 322, BRASS);   // cowcatcher
    circ(c, 552, 262, 10, '#ffd98a');              // headlamp
    const hg = c.createRadialGradient(552, 262, 2, 552, 262, 54);
    hg.addColorStop(0, 'rgba(255,217,138,.65)'); hg.addColorStop(1, 'rgba(255,217,138,0)');
    c.fillStyle = hg; c.beginPath(); c.arc(552, 262, 54, 0, Math.PI * 2); c.fill();
    // steam (diff 7: great puff)
    const sr = rng(5);
    for (let i = 0; i < 8; i++) {
      c.globalAlpha = 0.22 + sr() * 0.25;
      ell(c, 420 - i * 26 + sr() * 14, 176 - i * 9, 17 + i * 3.4, 11 + i * 2, '#e6ebff');
    }
    c.globalAlpha = 1;
    if (!alt) {
      ell(c, 448, 148, 34, 22, 'rgba(230,235,255,.85)');
      ell(c, 424, 160, 24, 16, 'rgba(230,235,255,.7)');
      ell(c, 472, 160, 22, 15, 'rgba(230,235,255,.7)');
    }
    // bridge signal (diff 5)
    line(c, 542, 322, 542, 310, INK, 5);
    fillRR(c, 530, 272, 24, 40, 6, INK);
    circ(c, 542, 284, 7, alt ? '#3a3f5c' : ROSE);
    circ(c, 542, 300, 7, alt ? '#57c785' : '#3a3f5c');
    // Milo waving from the last carriage roof hatch... on the sign post
    milo(c, 140, 452, 0.95, { satchel: true, ticket: true });
    text(c, 'all change for Starfall!', 140, 486, 13, 'rgba(246,234,210,.85)', 'center', '400');
  },
};

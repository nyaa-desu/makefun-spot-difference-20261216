// scenes-platform.js — Scene 1: Moonlit Platform (5 differences).
// paint(c, alt): alt=false is the left picture, alt=true the right picture.
// Each difference is one ternary branch, so the panels can never drift apart.
import { circ, ell, fillRR, line, rr, starfield, moon, signBoard, text, tri, rng,
  INK, CREAM, AMBER, TEAL, TEAL_D, ROSE, NIGHT, NIGHT2, WOOD, WOOD_D, BRASS } from './art.js';
import { pippa, milo, passenger } from './characters.js';

function suitcase(c, x, y, col, stripe) {
  fillRR(c, x - 34, y - 24, 68, 48, 9, col);
  fillRR(c, x - 34, y - 6, 68, 10, 4, stripe);
  rr(c, x - 12, y - 36, 24, 14, 6); c.strokeStyle = WOOD_D; c.lineWidth = 5; c.stroke();
  circ(c, x - 22, y + 14, 4, BRASS); circ(c, x + 22, y + 14, 4, BRASS);
  fillRR(c, x + 14, y - 20, 16, 12, 3, CREAM);
  text(c, 'SF', x + 22, y - 14, 9, ROSE);
}

export const platformScene = {
  id: 'platform', name: 'Moonlit Platform', place: 'Hushwick Station · 11:58 pm',
  intro: 'Pippa checks the clock. Milo has no ticket — and no intention of missing this train.',
  diffs: [
    { x: 108, y: 118, r: 40, label: 'The station clock tells a different time' },
    { x: 196, y: 206, r: 46, label: 'The destination board changed its spelling' },
    { x: 66, y: 268, r: 40, label: 'One platform lamp has gone out' },
    { x: 138, y: 428, r: 44, label: 'A suitcase changed colour' },
    { x: 352, y: 414, r: 40, label: 'Milo lost his scarf' },
  ],
  paint(c, alt) {
    const sky = c.createLinearGradient(0, 0, 0, 500);
    sky.addColorStop(0, '#141a3d'); sky.addColorStop(0.65, NIGHT2); sky.addColorStop(1, '#3a4478');
    c.fillStyle = sky; c.fillRect(0, 0, 600, 500);
    starfield(c, 600, 300, 11, 90);
    moon(c, 516, 66, 30);
    ell(c, 90, 372, 230, 90, '#1c2450'); ell(c, 520, 386, 260, 96, '#1c2450');
    // station building, left
    fillRR(c, 18, 150, 218, 226, 8, '#4a3a5e');
    tri(c, 6, 156, 248, 156, 127, 96, '#33284a');
    fillRR(c, 18, 150, 218, 14, 6, WOOD_D);
    for (let i = 0; i < 3; i++) { // arched windows, warm inside
      const wx = 58 + i * 66;
      fillRR(c, wx - 20, 268, 40, 66, 18, '#ffd98a');
      line(c, wx, 270, wx, 332, WOOD_D, 4); line(c, wx - 19, 300, wx + 19, 300, WOOD_D, 4);
    }
    passenger(c, 'owl', 58, 306, 0.62);
    passenger(c, 'rabbit', 190, 308, 0.6);
    fillRR(c, 96, 352, 62, 24, 6, WOOD_D);
    // clock (difference 1: hands)
    circ(c, 108, 118, 34, INK); circ(c, 108, 118, 29, CREAM);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      circ(c, 108 + Math.sin(a) * 23, 118 - Math.cos(a) * 23, i % 3 ? 1.6 : 2.6, INK);
    }
    const ha = alt ? 2.4 : -0.12, ma = alt ? 0.9 : 5.9;
    line(c, 108, 118, 108 + Math.sin(ha) * 15, 118 - Math.cos(ha) * 15, INK, 5);
    line(c, 108, 118, 108 + Math.sin(ma) * 22, 118 - Math.cos(ma) * 22, ROSE, 3.4);
    circ(c, 108, 118, 3.6, INK);
    // destination board (difference 2: spelling)
    line(c, 196, 168, 196, 186, INK, 5);
    signBoard(c, 196, 206, 176, 42, alt ? 'STARFELL' : 'STARFALL', 'night express · platform 1');
    // platform lamp (difference 3: lit / out)
    line(c, 66, 376, 66, 282, INK, 6);
    circ(c, 66, 268, 17, INK);
    if (!alt) {
      const g = c.createRadialGradient(66, 268, 2, 66, 268, 74);
      g.addColorStop(0, 'rgba(255,196,96,.6)'); g.addColorStop(1, 'rgba(255,196,96,0)');
      c.fillStyle = g; c.beginPath(); c.arc(66, 268, 74, 0, Math.PI * 2); c.fill();
      circ(c, 66, 268, 12, '#ffd98a');
    } else circ(c, 66, 268, 12, '#6d7194');
    tri(c, 44, 256, 88, 256, 66, 238, TEAL_D);
    // the Night Train, right
    fillRR(c, 292, 196, 308, 168, 20, TEAL_D);
    fillRR(c, 292, 196, 308, 34, 16, '#14524b');
    fillRR(c, 292, 318, 308, 16, 6, BRASS);
    text(c, 'NIGHT EXPRESS', 446, 214, 17, CREAM);
    star4row(c, 330, 214); star4row(c, 562, 214);
    const kinds = ['cat', 'bear', 'owl', 'rabbit'];
    for (let i = 0; i < 4; i++) {
      const wx = 336 + i * 72;
      fillRR(c, wx - 27, 240, 54, 68, 24, '#ffd98a');
      c.save(); rr(c, wx - 27, 240, 54, 68, 24); c.clip();
      passenger(c, kinds[i], wx, 292, 0.78, i === 1 ? 'bowler' : i === 3 ? 'flower' : null);
      c.restore();
      rr(c, wx - 27, 240, 54, 68, 24); c.strokeStyle = WOOD_D; c.lineWidth = 4; c.stroke();
    }
    circ(c, 348, 378, 21, INK); circ(c, 348, 378, 9, '#565d85');
    circ(c, 446, 378, 21, INK); circ(c, 446, 378, 9, '#565d85');
    circ(c, 544, 378, 21, INK); circ(c, 544, 378, 9, '#565d85');
    // steam curls
    const r = rng(7);
    for (let i = 0; i < 9; i++) {
      c.globalAlpha = 0.16 + r() * 0.2;
      ell(c, 300 + r() * 130, 150 + r() * 44, 20 + r() * 26, 10 + r() * 9, '#dfe6ff');
    }
    c.globalAlpha = 1;
    // platform floor + rails
    c.fillStyle = '#3d3a5c'; c.fillRect(0, 392, 600, 108);
    c.fillStyle = '#4c4870'; c.fillRect(0, 392, 600, 10);
    for (let x = 8; x < 600; x += 46) fillRR(c, x, 402, 34, 5, 2, 'rgba(246,234,210,.16)');
    line(c, 270, 404, 600, 404, '#9aa0b5', 4);
    // luggage pile (difference 4: suitcase colour)
    suitcase(c, 138, 452, WOOD, TEAL);
    suitcase(c, 138, 428, alt ? PLUM2 : ROSE, CREAM);
    fillRR(c, 196, 440, 40, 40, 8, TEAL);
    line(c, 196, 440, 236, 480, CREAM, 4); line(c, 236, 440, 196, 480, CREAM, 4);
    // bench + timetable
    fillRR(c, 22, 438, 74, 10, 4, WOOD); fillRR(c, 22, 420, 74, 9, 4, WOOD);
    line(c, 30, 448, 30, 476, INK, 5); line(c, 88, 448, 88, 476, INK, 5);
    // Pippa + Milo (difference 5: Milo's scarf)
    pippa(c, 262, 398, 1.06, { lantern: true });
    milo(c, 352, 436, 1.05, { scarf: !alt, satchel: true, ticket: true });
    // hanging baskets of night flowers
    for (const bx of [252, 560]) {
      line(c, bx, 120, bx, 150, INK, 3);
      ell(c, bx, 162, 26, 13, WOOD);
      const fr = rng(bx);
      for (let i = 0; i < 8; i++)
        circ(c, bx - 20 + fr() * 40, 148 + fr() * 10, 4.6, i % 2 ? ROSE : AMBER);
    }
  },
};
const PLUM2 = '#5b4b8a';
function star4row(c, x, y) {
  c.beginPath();
  c.moveTo(x, y - 8); c.quadraticCurveTo(x, y, x + 8, y);
  c.quadraticCurveTo(x, y, x, y + 8); c.quadraticCurveTo(x, y, x - 8, y);
  c.quadraticCurveTo(x, y, x, y - 8);
  c.fillStyle = AMBER; c.fill();
}

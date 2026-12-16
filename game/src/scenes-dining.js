// scenes-dining.js — Scene 2: The Dining Car (8 differences).
import { circ, ell, fillRR, line, rr, star4, text, tri, hangingLamp, windowArch,
  INK, CREAM, PAPER, AMBER, TEAL, TEAL_D, ROSE, PLUM, WOOD, WOOD_D, BRASS } from './art.js';
import { pippa, milo, passenger } from './characters.js';

function table(c, x, y, w) {
  fillRR(c, x - w / 2, y, w, 16, 7, PAPER);
  tri(c, x - w / 2, y + 12, x + w / 2, y + 12, x + w / 2 - 18, y + 74, '#efe0c4');
  tri(c, x - w / 2, y + 12, x - w / 2 + 18, y + 74, x + w / 2 - 18, y + 74, '#efe0c4');
  line(c, x, y + 70, x, y + 112, WOOD_D, 8);
  ell(c, x, y + 114, 30, 6, WOOD_D);
}
function cake(c, x, y, cherries) {
  line(c, x, y + 26, x, y + 44, BRASS, 5);
  ell(c, x, y + 46, 34, 6, BRASS);
  fillRR(c, x - 40, y - 6, 80, 32, 9, '#f2c4c6');
  fillRR(c, x - 40, y - 6, 80, 12, 6, PAPER);
  fillRR(c, x - 27, y - 30, 54, 26, 8, '#e56b6f');
  fillRR(c, x - 27, y - 30, 54, 10, 5, PAPER);
  const spots = [[-16, -38], [0, -42], [16, -38]];
  for (let i = 0; i < cherries; i++) {
    circ(c, x + spots[i][0], y + spots[i][1], 6.5, '#b02a37');
    circ(c, x + spots[i][0] - 2, y + spots[i][1] - 2, 2, '#ff9aa2');
  }
}
function teapot(c, x, y, col) {
  ell(c, x, y, 27, 21, col);
  tri(c, x + 20, y - 6, x + 42, y - 18, x + 24, y + 8, col);
  c.beginPath(); c.arc(x - 28, y - 2, 13, Math.PI * 0.5, Math.PI * 1.55);
  c.strokeStyle = col; c.lineWidth = 7; c.stroke();
  ell(c, x, y - 20, 13, 5, col);
  circ(c, x, y - 26, 5, BRASS);
  star4(c, x, y + 1, 8, CREAM);
}
function cup(c, x, y, stripe) {
  fillRR(c, x - 14, y - 10, 28, 20, 5, PAPER);
  if (stripe) fillRR(c, x - 14, y - 2, 28, 5, 2, TEAL);
  c.beginPath(); c.arc(x + 17, y, 7, -1.2, 1.2);
  c.strokeStyle = PAPER; c.lineWidth = 4; c.stroke();
  ell(c, x, y + 13, 19, 4, '#e8dcc0');
  c.globalAlpha = 0.55;
  line(c, x - 5, y - 16, x - 8, y - 26, '#fff', 2.4);
  line(c, x + 5, y - 16, x + 8, y - 26, '#fff', 2.4);
  c.globalAlpha = 1;
}

export const diningScene = {
  id: 'dining', name: 'The Dining Car', place: 'Carriage Two · soup at midnight',
  intro: 'Chef Bramble serves moonberry cake. Someone has been at the cherries.',
  diffs: [
    { x: 128, y: 306, r: 42, label: 'A cherry vanished from the cake' },
    { x: 486, y: 104, r: 44, label: 'The menu board changed a word' },
    { x: 268, y: 330, r: 42, label: 'The teapot changed colour' },
    { x: 438, y: 312, r: 38, label: 'A candle went out' },
    { x: 92, y: 138, r: 44, label: 'A window curtain changed colour' },
    { x: 522, y: 252, r: 42, label: 'The bear lost his bowler hat' },
    { x: 300, y: 132, r: 40, label: 'A bright star appeared in the window' },
    { x: 196, y: 352, r: 38, label: 'A teacup lost its stripe' },
  ],
  paint(c, alt) {
    c.fillStyle = '#4a3560'; c.fillRect(0, 0, 600, 500);
    c.fillStyle = '#5d4474'; c.fillRect(0, 0, 600, 64);
    for (let x = 0; x < 600; x += 60) fillRR(c, x + 4, 8, 52, 48, 8, 'rgba(246,234,210,.08)');
    c.fillStyle = WOOD_D; c.fillRect(0, 400, 600, 100);
    for (let x = 0; x < 600; x += 74) line(c, x, 402, x - 30, 500, 'rgba(0,0,0,.28)', 4);
    fillRR(c, 0, 388, 600, 14, 4, WOOD);
    // windows (diff 5: left curtain colour; diff 7: bright star, middle window)
    windowArch(c, 92, 168, 104, 150, 21, alt ? TEAL : ROSE);
    windowArch(c, 300, 168, 104, 150, 22, ROSE);
    if (alt) star4(c, 300, 132, 17, '#ffe9b8');
    windowArch(c, 508, 168, 104, 150, 23, ROSE);
    hangingLamp(c, 196, 96, true);
    hangingLamp(c, 404, 96, true);
    // menu board (diff 2)
    fillRR(c, 414, 66, 144, 76, 8, '#22302c');
    rr(c, 420, 72, 132, 64, 6); c.strokeStyle = BRASS; c.lineWidth = 2.4; c.stroke();
    text(c, 'TONIGHT', 486, 88, 15, AMBER);
    text(c, alt ? 'star SOAP' : 'star SOUP', 486, 110, 17, CREAM);
    text(c, 'moonberry cake', 486, 130, 13, '#cfe8dd', 'center', '400');
    // bunting
    for (let i = 0; i < 9; i++) {
      const bx = 36 + i * 66, by = 58 + Math.sin(i * 1.1) * 7;
      tri(c, bx - 15, by, bx + 15, by, bx, by + 26, [ROSE, AMBER, TEAL][i % 3]);
    }
    // left table: cake, teapot, cups
    table(c, 168, 356, 250);
    cake(c, 128, 318, alt ? 2 : 3);                    // diff 1
    teapot(c, 268, 330, alt ? ROSE : TEAL);            // diff 3
    cup(c, 196, 352, !alt);                            // diff 8
    cup(c, 84, 354, true);
    ell(c, 232, 360, 17, 5, PAPER);
    circ(c, 226, 355, 6, '#b02a37'); circ(c, 238, 355, 6, '#b02a37');
    // right table: passengers, candle (diff 4), bear's hat (diff 6)
    passenger(c, 'cat', 420, 306, 1.0, 'flower');
    passenger(c, 'bear', 522, 300, 1.05, alt ? null : 'bowler');
    table(c, 472, 356, 236);
    fillRR(c, 432, 318, 12, 34, 4, PAPER);
    if (!alt) {
      const g = c.createRadialGradient(438, 306, 2, 438, 306, 46);
      g.addColorStop(0, 'rgba(255,196,96,.65)'); g.addColorStop(1, 'rgba(255,196,96,0)');
      c.fillStyle = g; c.beginPath(); c.arc(438, 306, 46, 0, Math.PI * 2); c.fill();
      ell(c, 438, 306, 6, 11, AMBER); ell(c, 438, 309, 3, 6, '#fff3c4');
    } else {
      c.globalAlpha = 0.6; line(c, 438, 314, 444, 296, '#cfd4ea', 2.6); c.globalAlpha = 1;
    }
    cup(c, 500, 352, true);
    ell(c, 548, 358, 20, 6, PAPER);
    ell(c, 548, 352, 13, 8, '#e8a04c');
    // Pippa serving, Milo under the left table with a crumb
    pippa(c, 330, 392, 0.98, {});
    milo(c, 150, 448, 0.92, { satchel: false });
    circ(c, 186, 472, 5, '#f2c4c6');
    // rug + floor details
    ell(c, 300, 478, 250, 20, 'rgba(229,107,111,.35)');
    ell(c, 300, 478, 190, 14, 'rgba(42,157,143,.35)');
    text(c, '· est. midnight ·', 300, 478, 13, 'rgba(246,234,210,.8)', 'center', '400');
  },
};

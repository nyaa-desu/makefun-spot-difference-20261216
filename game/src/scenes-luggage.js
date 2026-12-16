// scenes-luggage.js — Scene 4: The Luggage & Mail Car (10 differences).
import { circ, ell, fillRR, line, rr, star4, text, tri, hangingLamp,
  INK, CREAM, PAPER, AMBER, TEAL, TEAL_D, ROSE, PLUM, WOOD, WOOD_D, BRASS } from './art.js';
import { pippa, milo, passenger } from './characters.js';

function crate(c, x, y, w, h, label) {
  fillRR(c, x - w / 2, y - h / 2, w, h, 6, '#a97a4c');
  rr(c, x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, 4);
  c.strokeStyle = WOOD_D; c.lineWidth = 4; c.stroke();
  line(c, x - w / 2 + 6, y - h / 2 + 6, x + w / 2 - 6, y + h / 2 - 6, 'rgba(101,64,31,.55)', 4);
  line(c, x + w / 2 - 6, y - h / 2 + 6, x - w / 2 + 6, y + h / 2 - 6, 'rgba(101,64,31,.55)', 4);
  if (label) text(c, label, x, y, 14, '#4a2f16');
}
function parcel(c, x, y, w, h, stampCol, bow) {
  fillRR(c, x - w / 2, y - h / 2, w, h, 6, '#d9b98a');
  line(c, x, y - h / 2, x, y + h / 2, '#a97a4c', 5);
  line(c, x - w / 2, y, x + w / 2, y, '#a97a4c', 5);
  fillRR(c, x + w / 2 - 30, y - h / 2 + 8, 22, 26, 3, PAPER);
  circ(c, x + w / 2 - 19, y - h / 2 + 19, 7, stampCol);
  star4(c, x + w / 2 - 19, y - h / 2 + 19, 4.6, CREAM);
  fillRR(c, x - w / 2 + 8, y + 4, 44, 20, 3, 'rgba(253,246,227,.85)');
  line(c, x - w / 2 + 14, y + 11, x - w / 2 + 44, y + 11, '#8a7a5c', 2.4);
  line(c, x - w / 2 + 14, y + 18, x - w / 2 + 36, y + 18, '#8a7a5c', 2.4);
  if (bow) {
    ell(c, x - 11, y - h / 2 - 4, 12, 6, ROSE, -0.5);
    ell(c, x + 11, y - h / 2 - 4, 12, 6, ROSE, 0.5);
    circ(c, x, y - h / 2 - 2, 4.6, '#b02a37');
  }
}

export const luggageScene = {
  id: 'luggage', name: 'Luggage & Mail', place: 'Carriage Four · parcels for Starfall',
  intro: 'Forty parcels, twelve hatboxes, one very suspicious owl. Everything must arrive by dawn.',
  diffs: [
    { x: 104, y: 176, r: 40, label: 'A crate arrow flipped upside down' },
    { x: 282, y: 138, r: 38, label: 'A parcel stamp changed colour' },
    { x: 478, y: 196, r: 42, label: 'The umbrella lost its stripes' },
    { x: 128, y: 332, r: 42, label: 'The hatbox pattern changed' },
    { x: 330, y: 306, r: 42, label: 'A handling label changed its words' },
    { x: 542, y: 104, r: 40, label: 'The mail lantern went out' },
    { x: 438, y: 368, r: 42, label: 'The weighing-scale needle moved' },
    { x: 316, y: 238, r: 40, label: 'The owl swapped his cap for a flower' },
    { x: 206, y: 404, r: 40, label: 'A parcel lost its ribbon bow' },
    { x: 520, y: 322, r: 40, label: 'A suitcase sticker changed shape' },
  ],
  paint(c, alt) {
    c.fillStyle = '#3d3358'; c.fillRect(0, 0, 600, 500);
    c.fillStyle = '#332a4a'; c.fillRect(0, 0, 600, 52);
    text(c, '· ROYAL NIGHT MAIL ·', 300, 27, 17, 'rgba(246,234,210,.85)');
    c.fillStyle = WOOD_D; c.fillRect(0, 428, 600, 72);
    for (let x = 0; x < 600; x += 68) line(c, x, 430, x - 26, 500, 'rgba(0,0,0,.3)', 4);
    // shelves
    for (const sy of [216, 356]) {
      fillRR(c, 16, sy, 568, 12, 4, WOOD);
      line(c, 40, sy + 12, 40, sy + 34, WOOD_D, 6);
      line(c, 560, sy + 12, 560, sy + 34, WOOD_D, 6);
    }
    hangingLamp(c, 150, 92, true, PLUM);
    // crate with arrow (diff 1)
    crate(c, 104, 160, 128, 104, '');
    const dir = alt ? 1 : -1;
    line(c, 104, 176 - dir * 26, 104, 176 + dir * 26, '#4a2f16', 8);
    tri(c, 86, 176 + dir * 12, 122, 176 + dir * 12, 104, 176 + dir * 34, '#4a2f16');
    text(c, 'THIS WAY', 104, 216 - 14, 12, '#4a2f16');
    // parcels top shelf (diff 2: stamp colour)
    parcel(c, 252, 164, 104, 84, alt ? TEAL : ROSE, false);
    parcel(c, 356, 176, 76, 60, AMBER, true);
    // umbrella in stand (diff 3: stripes)
    fillRR(c, 458, 176, 40, 40, 7, TEAL_D);
    line(c, 478, 176, 478, 108, WOOD_D, 5);
    tri(c, 440, 150, 516, 150, 478, 92, ROSE);
    if (!alt) {
      tri(c, 459, 150, 478, 150, 478, 92, CREAM);
      tri(c, 497, 150, 516, 150, 478, 92, 'rgba(246,234,210,.0)');
      line(c, 497, 150, 478, 96, CREAM, 7);
    }
    c.beginPath(); c.arc(486, 104, 9, Math.PI, Math.PI * 2);
    c.strokeStyle = WOOD_D; c.lineWidth = 4.4; c.stroke();
    // mail lantern (diff 6)
    line(c, 542, 52, 542, 78, INK, 4);
    fillRR(c, 524, 78, 36, 46, 7, INK);
    if (!alt) {
      const g = c.createRadialGradient(542, 101, 2, 542, 101, 58);
      g.addColorStop(0, 'rgba(255,196,96,.6)'); g.addColorStop(1, 'rgba(255,196,96,0)');
      c.fillStyle = g; c.beginPath(); c.arc(542, 101, 58, 0, Math.PI * 2); c.fill();
      fillRR(c, 531, 86, 22, 30, 5, '#ffd98a'); circ(c, 542, 101, 6, AMBER);
    } else fillRR(c, 531, 86, 22, 30, 5, '#565d85');
    tri(c, 520, 80, 564, 80, 542, 64, TEAL_D);
    // hatbox (diff 4: dots -> stars)
    fillRR(c, 66, 300, 124, 56, 12, PLUM);
    ell(c, 128, 300, 62, 14, '#6d5a9e');
    for (let i = 0; i < 5; i++) {
      const hx = 88 + i * 20;
      if (alt) star4(c, hx, 330, 7, AMBER);
      else circ(c, hx, 330, 5.4, AMBER);
    }
    line(c, 66, 314, 190, 314, BRASS, 4);
    // owl postmaster (diff 8: cap -> flower)
    crate(c, 316, 316, 92, 76, 'MAIL');
    passenger(c, 'owl', 316, 252, 0.95, alt ? 'flower' : 'cap');
    // handling label parcel (diff 5)
    parcel(c, 428, 308, 96, 80, TEAL, false);
    fillRR(c, 384, 288, 88, 34, 5, PAPER);
    text(c, alt ? 'FRAGILE!' : 'THIS SIDE UP', 428, 300, 13, '#b02a37');
    text(c, alt ? 'mind the eggs' : 'mind the jam', 428, 315, 11, INK, 'center', '400');
    // suitcase with sticker (diff 10: moon -> star)
    fillRR(c, 492, 292, 92, 64, 10, TEAL_D);
    fillRR(c, 492, 318, 92, 10, 4, BRASS);
    rr(c, 526, 278, 24, 16, 6); c.strokeStyle = WOOD_D; c.lineWidth = 5; c.stroke();
    circ(c, 520, 322, 15, CREAM);
    if (alt) star4(c, 520, 322, 10, AMBER);
    else { circ(c, 520, 322, 9, AMBER); circ(c, 525, 319, 7.4, CREAM); }
    circ(c, 556, 306, 8, ROSE);
    // floor: bow parcel (diff 9), scale (diff 7), sacks
    parcel(c, 206, 412, 116, 66, ROSE, !alt);
    crate(c, 92, 410, 96, 72, 'JAM');
    // weighing scale
    line(c, 438, 428, 438, 344, INK, 7);
    ell(c, 438, 432, 40, 8, INK);
    circ(c, 438, 330, 30, BRASS); circ(c, 438, 330, 24, CREAM);
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI * 0.75 + (i / 6) * Math.PI * 1.5;
      circ(c, 438 + Math.cos(a) * 18, 330 + Math.sin(a) * 18, 1.8, INK);
    }
    const na = alt ? -0.5 : -2.2;
    line(c, 438, 330, 438 + Math.cos(na) * 19, 330 + Math.sin(na) * 19, ROSE, 3.6);
    circ(c, 438, 330, 3.6, INK);
    line(c, 392, 344, 484, 344, INK, 5);
    ell(c, 392, 362, 26, 8, BRASS); ell(c, 484, 362, 26, 8, BRASS);
    line(c, 392, 344, 374, 360, INK, 2.6); line(c, 392, 344, 410, 360, INK, 2.6);
    line(c, 484, 344, 466, 360, INK, 2.6); line(c, 484, 344, 502, 360, INK, 2.6);
    circ(c, 392, 352, 9, '#b02a37');
    fillRR(c, 470, 338, 28, 20, 4, '#d9b98a');
    // Pippa sorting, Milo riding a mail sack
    pippa(c, 318, 414, 0.92, {});
    ell(c, 528, 442, 42, 30, '#c9b98f');
    text(c, 'POST', 528, 448, 14, '#6d5a34');
    milo(c, 528, 402, 0.9, { satchel: true, ticket: true });
    // letters spilling
    for (const [lx, ly, rot] of [[150, 472, 0.2], [262, 478, -0.15], [356, 470, 0.3]]) {
      c.save(); c.translate(lx, ly); c.rotate(rot);
      fillRR(c, -20, -12, 40, 24, 3, PAPER);
      tri(c, -20, -12, 20, -12, 0, 4, '#e8dcc0');
      c.restore();
    }
  },
};

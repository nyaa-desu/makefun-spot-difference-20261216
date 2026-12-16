// scenes-sleeper.js — Scene 3: The Sleeper Corridor (9 differences).
import { circ, ell, fillRR, line, rr, star4, text, tri, hangingLamp, moon,
  INK, CREAM, PAPER, AMBER, TEAL, TEAL_D, ROSE, PLUM, WOOD, WOOD_D, BRASS } from './art.js';
import { pippa, milo, passenger } from './characters.js';

function door(c, x, num, col) {
  fillRR(c, x - 52, 130, 104, 286, 12, WOOD_D);
  fillRR(c, x - 44, 138, 88, 270, 9, col);
  fillRR(c, x - 30, 156, 60, 92, 26, '#ffd98a');
  c.save(); rr(c, x - 30, 156, 60, 92, 26); c.clip();
  ell(c, x, 262, 52, 30, '#e8b96a');
  c.restore();
  line(c, x, 158, x, 246, WOOD_D, 4);
  circ(c, x, 282, 21, BRASS); circ(c, x, 282, 16, CREAM);
  text(c, num, x, 283, 21, INK);
  circ(c, x + 32, 330, 6, BRASS);
  fillRR(c, x - 34, 356, 68, 34, 6, 'rgba(0,0,0,.16)');
  text(c, '· z z ·', x, 374, 14, 'rgba(246,234,210,.85)', 'center', '400');
}
function slipper(c, x, y, col) {
  ell(c, x, y, 22, 9, col);
  ell(c, x - 8, y - 6, 13, 8, col);
  circ(c, x - 16, y - 11, 5, CREAM);
}

export const sleeperScene = {
  id: 'sleeper', name: 'The Sleeper Corridor', place: 'Carriage Three · mind the snoring',
  intro: 'Every berth is full and every door is shut — except the one Milo is hiding behind.',
  diffs: [
    { x: 96, y: 282, r: 38, label: 'A berth number changed' },
    { x: 292, y: 118, r: 42, label: 'The picture on the wall changed' },
    { x: 492, y: 330, r: 44, label: 'The blanket changed colour' },
    { x: 168, y: 452, r: 40, label: 'One slipper went missing' },
    { x: 392, y: 226, r: 38, label: 'A brass key vanished from its hook' },
    { x: 196, y: 84, r: 40, label: 'A lampshade changed colour' },
    { x: 532, y: 150, r: 42, label: 'The blind came down over the window' },
    { x: 492, y: 262, r: 40, label: 'The sleeping cat lost her flower' },
    { x: 300, y: 52, r: 44, label: 'The hush sign was misspelled' },
  ],
  paint(c, alt) {
    c.fillStyle = '#2e4a56'; c.fillRect(0, 0, 600, 500);
    for (let x = 0; x < 600; x += 48) line(c, x, 0, x, 416, 'rgba(246,234,210,.05)', 10);
    c.fillStyle = '#24404c'; c.fillRect(0, 0, 600, 34);
    // corridor carpet
    c.fillStyle = '#5b3550'; c.fillRect(0, 416, 600, 84);
    for (let x = 20; x < 600; x += 64) {
      star4(c, x, 458, 11, 'rgba(255,184,77,.5)');
      circ(c, x + 32, 458, 3.4, 'rgba(246,234,210,.5)');
    }
    fillRR(c, 0, 408, 600, 10, 3, WOOD);
    // hush sign (diff 9)
    line(c, 252, 0, 252, 34, INK, 3); line(c, 348, 0, 348, 34, INK, 3);
    fillRR(c, 218, 32, 164, 40, 9, PLUM);
    rr(c, 224, 37, 152, 30, 6); c.strokeStyle = 'rgba(246,234,210,.7)'; c.lineWidth = 2; c.stroke();
    text(c, alt ? 'QUITE PLEASE' : 'QUIET PLEASE', 300, 53, 18, CREAM);
    // doors (diff 1: first berth number)
    door(c, 96, alt ? '1' : '7', TEAL_D);
    door(c, 292, '8', '#7a4a63');
    // key board between doors (diff 5: middle key)
    fillRR(c, 356, 176, 72, 104, 8, WOOD);
    text(c, 'KEYS', 392, 192, 13, CREAM);
    for (let i = 0; i < 3; i++) {
      const kx = 374 + i * 18;
      circ(c, kx, 210, 3.4, INK);
      if (alt && i === 1) continue;
      circ(c, kx, 224, 6, 'rgba(0,0,0,0)');
      c.beginPath(); c.arc(kx, 224, 6, 0, Math.PI * 2);
      c.strokeStyle = BRASS; c.lineWidth = 3.4; c.stroke();
      line(c, kx, 230, kx, 248, BRASS, 4);
      line(c, kx, 242, kx + 7, 242, BRASS, 3.4);
      line(c, kx, 248, kx + 7, 248, BRASS, 3.4);
    }
    text(c, 'mind', 392, 266, 11, CREAM, 'center', '400');
    // picture (diff 2: moon -> sun)
    fillRR(c, 246, 82, 92, 72, 6, WOOD_D);
    fillRR(c, 253, 89, 78, 58, 4, '#1b2148');
    if (!alt) { moon(c, 292, 118, 17); star4(c, 268, 102, 6, '#ffe9b8'); star4(c, 318, 134, 5, '#ffe9b8'); }
    else {
      circ(c, 292, 118, 15, AMBER);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        line(c, 292 + Math.cos(a) * 19, 118 + Math.sin(a) * 19,
               292 + Math.cos(a) * 26, 118 + Math.sin(a) * 26, AMBER, 3.4);
      }
    }
    ell(c, 292, 152, 42, 10, '#2c3468');
    // lamps (diff 6: left shade colour)
    hangingLamp(c, 196, 92, true, alt ? ROSE : TEAL);
    hangingLamp(c, 452, 92, true, TEAL);
    // open bunk alcove, right: window + blind (diff 7), cat (diff 8), blanket (diff 3)
    fillRR(c, 442, 120, 140, 296, 12, WOOD_D);
    fillRR(c, 450, 128, 124, 280, 9, '#3a2c50');
    fillRR(c, 488, 142, 88, 104, 20, '#1b2148');
    c.save(); rr(c, 488, 142, 88, 104, 20); c.clip();
    for (let i = 0; i < 14; i++) circ(c, 496 + (i * 37) % 74, 152 + (i * 23) % 84, 1.8, '#fff6dd');
    moon(c, 552, 168, 13);
    if (alt) { // blind down
      c.fillStyle = '#e8dcc0'; c.fillRect(488, 142, 88, 66);
      for (let y = 152; y < 206; y += 11) line(c, 490, y, 574, y, '#c9b98f', 3);
      fillRR(c, 488, 202, 88, 8, 3, WOOD);
    }
    c.restore();
    rr(c, 488, 142, 88, 104, 20); c.strokeStyle = WOOD; c.lineWidth = 4; c.stroke();
    // bunk bed
    fillRR(c, 452, 318, 124, 18, 7, PAPER);                       // mattress
    fillRR(c, 452, 330, 124, 52, 9, alt ? PLUM : TEAL);           // blanket (diff 3)
    for (let i = 0; i < 4; i++) star4(c, 472 + i * 28, 356, 7, 'rgba(246,234,210,.75)');
    fillRR(c, 458, 292, 52, 30, 12, PAPER);                        // pillow
    passenger(c, 'cat', 492, 288, 0.82, alt ? null : 'flower');   // diff 8
    text(c, 'z', 528, 252, 17, '#cfe8dd'); text(c, 'z', 542, 236, 22, '#cfe8dd');
    fillRR(c, 452, 382, 124, 12, 5, WOOD);
    line(c, 462, 394, 462, 416, WOOD_D, 6); line(c, 566, 394, 566, 416, WOOD_D, 6);
    // slippers (diff 4)
    slipper(c, 150, 452, ROSE);
    if (!alt) slipper(c, 192, 458, ROSE);
    slipper(c, 310, 456, TEAL); slipper(c, 348, 450, TEAL);
    // Pippa tiptoeing with lantern, Milo peeking from door 8
    pippa(c, 404, 402, 0.94, { lantern: true });
    milo(c, 250, 448, 0.9, { satchel: true });
    // wall sconce stars + skirting details
    star4(c, 36, 84, 9, AMBER); star4(c, 160, 140, 7, 'rgba(255,184,77,.7)');
    text(c, 'berths 7 · 8 · 9', 96, 448, 13, 'rgba(246,234,210,.75)', 'center', '400');
  },
};

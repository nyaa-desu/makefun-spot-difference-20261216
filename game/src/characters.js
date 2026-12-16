// characters.js — Pippa the fox conductor, Milo the mouse stowaway, and the
// Night Train's animal passengers. Drawn once, reused in every carriage.
import { circ, ell, fillRR, line, tri, INK, CREAM, AMBER, TEAL, ROSE, PLUM, BRASS } from './art.js';

// Pippa: orange fox in a teal conductor's coat and cap, brass buttons, lantern paw.
export function pippa(c, x, y, s = 1, opts = {}) {
  c.save(); c.translate(x, y); c.scale(s * (opts.flip ? -1 : 1), s);
  // tail
  ell(c, -34, 34, 30, 13, '#e07f2e', -0.5);
  ell(c, -56, 44, 14, 8, CREAM, -0.5);
  // coat body
  fillRR(c, -20, -6, 42, 62, 14, TEAL);
  fillRR(c, -20, 38, 42, 18, 8, '#1d6f66');
  line(c, 1, -4, 1, 52, '#14524b', 3);
  circ(c, 8, 8, 3.4, BRASS); circ(c, 8, 24, 3.4, BRASS); circ(c, 8, 40, 3.4, BRASS);
  // legs + shoes
  fillRR(c, -14, 54, 11, 20, 5, INK); fillRR(c, 6, 54, 11, 20, 5, INK);
  ell(c, -10, 76, 10, 5, '#3a2a1c'); ell(c, 12, 76, 10, 5, '#3a2a1c');
  // arm (raised holding lantern, or waving)
  if (opts.lantern) {
    line(c, 18, 10, 44, -14, TEAL, 13);
    circ(c, 46, -16, 7, '#e07f2e');
    line(c, 46, -16, 46, -4, INK, 3);
    fillRR(c, 34, -4, 24, 30, 5, INK);
    fillRR(c, 38, 0, 16, 20, 4, '#ffd98a');
    circ(c, 46, 10, 5, AMBER);
  } else {
    line(c, 18, 12, 40, -26, TEAL, 13);
    circ(c, 42, -30, 8, '#e07f2e');
    line(c, -18, 12, -32, 40, TEAL, 13);
    circ(c, -34, 44, 7, '#e07f2e');
  }
  // scarf
  ell(c, 0, -12, 17, 8, ROSE);
  fillRR(c, -16, -10, 10, 26, 5, ROSE);
  // head
  tri(c, -20, -34, -26, -64, -4, -46, '#e07f2e');
  tri(c, 20, -34, 26, -64, 4, -46, '#e07f2e');
  tri(c, -19, -40, -22, -56, -9, -45, '#7a3b1e');
  tri(c, 19, -40, 22, -56, 9, -45, '#7a3b1e');
  ell(c, 0, -32, 25, 23, '#ef8f3c');
  ell(c, 0, -20, 15, 11, CREAM);
  circ(c, 0, -27, 4.4, INK);
  circ(c, -10, -38, 3.2, INK); circ(c, 10, -38, 3.2, INK);
  circ(c, -9, -39, 1.2, '#fff'); circ(c, 11, -39, 1.2, '#fff');
  ell(c, -17, -26, 5, 3.4, 'rgba(229,107,111,.55)');
  ell(c, 17, -26, 5, 3.4, 'rgba(229,107,111,.55)');
  // conductor cap
  fillRR(c, -22, -56, 44, 13, 6, TEAL);
  ell(c, 0, -43, 26, 5, '#14524b');
  circ(c, 0, -50, 4.5, BRASS);
  c.restore();
}

// Milo: small grey mouse, oversized ears, teal scarf, satchel, long tail.
export function milo(c, x, y, s = 1, opts = {}) {
  c.save(); c.translate(x, y); c.scale(s * (opts.flip ? -1 : 1), s);
  c.beginPath(); c.moveTo(-12, 26);
  c.quadraticCurveTo(-44, 34, -52, 8);
  c.strokeStyle = '#d99a9e'; c.lineWidth = 4; c.lineCap = 'round'; c.stroke();
  ell(c, 0, 12, 17, 21, '#9aa0b5');           // body
  ell(c, 3, 18, 10, 13, '#e8e4da');           // belly
  ell(c, -8, 34, 9, 4.5, '#7d839c'); ell(c, 10, 34, 9, 4.5, '#7d839c');
  if (opts.scarf !== false) {
    ell(c, 0, -6, 13, 6, TEAL);
    fillRR(c, 8, -4, 8, 20, 4, TEAL);
    line(c, 9, 12, 15, 12, '#f6ead2', 2); line(c, 9, 16, 15, 16, '#f6ead2', 2);
  }
  if (opts.satchel) {
    line(c, -12, -2, 14, 20, '#65401f', 4);
    fillRR(c, 6, 14, 22, 18, 5, '#8a5a3b');
    fillRR(c, 6, 14, 22, 8, 4, '#65401f');
    circ(c, 17, 25, 2.6, BRASS);
  }
  circ(c, -13, -24, 11, '#9aa0b5'); circ(c, 13, -24, 11, '#9aa0b5');
  circ(c, -13, -24, 6, '#f2c4c6'); circ(c, 13, -24, 6, '#f2c4c6');
  ell(c, 0, -16, 15, 14, '#aab0c4');
  ell(c, 7, -9, 9, 6.5, '#e8e4da');
  circ(c, 14, -11, 3, '#e56b6f');
  circ(c, 2, -19, 2.8, INK); circ(c, 3, -20, 1, '#fff');
  line(c, 12, -7, 26, -9, 'rgba(35,32,61,.5)', 1.4);
  line(c, 12, -5, 25, -2, 'rgba(35,32,61,.5)', 1.4);
  if (opts.ticket) {
    line(c, 12, 8, 28, -4, '#9aa0b5', 7);
    c.save(); c.translate(34, -10); c.rotate(-0.3);
    fillRR(c, -13, -8, 26, 16, 3, '#fdf6e3');
    circ(c, -7, 0, 3, ROSE);
    c.restore();
  } else {
    line(c, 12, 8, 24, 20, '#9aa0b5', 7);
  }
  c.restore();
}

// Seated passengers: owl, cat, bear, rabbit — head + shoulders over a seat back.
export function passenger(c, kind, x, y, s = 1, hat = null) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'owl') {
    ell(c, 0, 6, 22, 26, '#7a5c8f');
    ell(c, 0, 14, 14, 17, '#cbb8dd');
    tri(c, -20, -16, -12, -30, -4, -18, '#7a5c8f');
    tri(c, 20, -16, 12, -30, 4, -18, '#7a5c8f');
    circ(c, -9, -8, 8.5, '#fff'); circ(c, 9, -8, 8.5, '#fff');
    circ(c, -9, -8, 3.6, INK); circ(c, 9, -8, 3.6, INK);
    tri(c, -4, 0, 4, 0, 0, 6, AMBER);
  } else if (kind === 'cat') {
    ell(c, 0, 12, 20, 22, '#3f4a6b');
    tri(c, -18, -12, -20, -32, -4, -20, '#3f4a6b');
    tri(c, 18, -12, 20, -32, 4, -20, '#3f4a6b');
    tri(c, -15, -17, -16, -27, -8, -20, '#f2c4c6');
    tri(c, 15, -17, 16, -27, 8, -20, '#f2c4c6');
    circ(c, 0, -8, 19, '#4c5878');
    ell(c, 0, -1, 9, 6, '#dfe4f2');
    circ(c, 0, -4, 2.6, ROSE);
    ell(c, -8, -11, 3, 4.4, '#ffd98a'); ell(c, 8, -11, 3, 4.4, '#ffd98a');
    circ(c, -8, -11, 1.4, INK); circ(c, 8, -11, 1.4, INK);
  } else if (kind === 'bear') {
    ell(c, 0, 14, 26, 24, '#8a5a3b');
    circ(c, -17, -18, 9, '#8a5a3b'); circ(c, 17, -18, 9, '#8a5a3b');
    circ(c, -17, -18, 4.5, '#c99b72'); circ(c, 17, -18, 4.5, '#c99b72');
    circ(c, 0, -6, 21, '#9c6a44');
    ell(c, 0, 2, 10, 7.5, '#e3c49c');
    ell(c, 0, -2, 4.6, 3.4, INK);
    circ(c, -8, -12, 2.8, INK); circ(c, 8, -12, 2.8, INK);
  } else { // rabbit
    ell(c, 0, 14, 19, 21, '#d8d2e4');
    ell(c, -9, -38, 6.5, 22, '#d8d2e4', -0.12);
    ell(c, 9, -38, 6.5, 22, '#d8d2e4', 0.12);
    ell(c, -9, -38, 3, 15, '#f2c4c6', -0.12);
    ell(c, 9, -38, 3, 15, '#f2c4c6', 0.12);
    circ(c, 0, -8, 18, '#e6e1f0');
    circ(c, -7, -11, 2.8, INK); circ(c, 7, -11, 2.8, INK);
    tri(c, -3, -4, 3, -4, 0, 0, ROSE);
    fillRR(c, -4, 1, 8, 7, 2, '#fff');
  }
  if (hat === 'bowler') {
    ell(c, 0, -24, 24, 5, INK);
    fillRR(c, -14, -42, 28, 19, 8, INK);
    fillRR(c, -14, -29, 28, 5, 2, ROSE);
  } else if (hat === 'flower') {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circ(c, 14 + Math.cos(a) * 6, -26 + Math.sin(a) * 6, 5, ROSE);
    }
    circ(c, 14, -26, 4, AMBER);
  } else if (hat === 'cap') {
    fillRR(c, -17, -30, 34, 12, 6, PLUM);
    ell(c, 16, -19, 13, 4, PLUM);
  }
  c.restore();
}

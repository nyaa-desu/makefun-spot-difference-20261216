// audio.js — tiny WebAudio chimes, synthesized live. No audio files, no network.
// A soft train-whistle two-tone for finds, a low thud for misses, a little
// arpeggio when a carriage is cleared, and a dawn chord at Starfall.

let ctx = null;
export let muted = false;
export function setMuted(m) { muted = m; }

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', gain = 0.16) {
  if (muted || !ensure()) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  const t = ctx.currentTime + t0;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + dur + 0.05);
}
export const sfx = {
  found(n = 0) { // rising whistle pair, a step higher each find
    const base = 660 * Math.pow(2, Math.min(n, 11) / 12);
    tone(base, 0, 0.34, 'sine', 0.14);
    tone(base * 1.335, 0.02, 0.34, 'sine', 0.1);
    tone(base * 2, 0.05, 0.22, 'triangle', 0.06);
  },
  miss() { tone(140, 0, 0.22, 'triangle', 0.16); tone(98, 0.02, 0.26, 'sine', 0.12); },
  hint() { tone(1180, 0, 0.3, 'sine', 0.08); tone(1568, 0.12, 0.34, 'sine', 0.08); },
  click() { tone(880, 0, 0.09, 'triangle', 0.07); },
  carriage() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.5, 'triangle', 0.13)); },
  dawn() {
    [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.14, 0.9, 'sine', 0.12));
    tone(262, 0, 1.6, 'triangle', 0.1);
  },
  whistle() { tone(740, 0, 0.5, 'sine', 0.1); tone(988, 0, 0.5, 'sine', 0.08); },
};

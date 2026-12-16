// main.js — Pippa and the Night Train to Starfall.
// A complete spot-the-difference campaign: six carriages, fifty-five
// differences, hints, a magnifier, keyboard reticle, timer, stars and sound.
// Static files only: no network, no libraries, everything drawn in code.
import { circ, ell, fillRR, line, rr, star4, text,
  INK, CREAM, PAPER, AMBER, TEAL, TEAL_D, ROSE, PLUM, BRASS } from './art.js';
import { SCENES, TOTAL_DIFFS, PANEL_W, PANEL_H } from './scenes.js';
import { drawTitle, drawMap, drawCarriageComplete, drawCampaignComplete,
  drawHelp, button, inside } from './screens.js';
import { sfx, setMuted } from './audio.js';

const W = 1280, H = 720;
const PANEL_Y = 96, LEFT_X = 24, RIGHT_X = 656;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

function fitCanvas() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  canvas.style.width = `${Math.floor(W * s)}px`;
  canvas.style.height = `${Math.floor(H * s)}px`;
}
addEventListener('resize', fitCanvas); fitCanvas();

const progress = loadProgress();
function loadProgress() {
  try {
    const p = JSON.parse(localStorage.getItem('night-train-progress'));
    if (p && Array.isArray(p.stars)) return { unlocked: p.unlocked | 0, stars: p.stars };
  } catch { /* fresh ticket */ }
  return { unlocked: 0, stars: [0, 0, 0, 0, 0, 0] };
}
function saveProgress() {
  try { localStorage.setItem('night-train-progress', JSON.stringify(progress)); } catch { }
}

const S = {
  screen: 'title',        // title | map | play | complete | campaign | help
  helpFrom: 'title',
  sceneIdx: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: 3, hintsUsed: 0,
  hintPulse: null,        // {diff, until}
  startedAt: 0, penalty: 0, pausedAt: 0, pausedTotal: 0, frozenElapsed: null,
  paused: false,
  message: '', messageUntil: 0,
  shakeUntil: 0, lastFoundAt: 0, lastFound: -1,
  reticle: { panel: 0, x: 300, y: 250, show: false },
  mouse: null, lensOn: false, muted: false,
  result: null, shotMode: false, shotTime: 0,
};
let panelCanvases = [null, null];

function scene() { return SCENES[S.sceneIdx]; }
function elapsed() {
  if (S.frozenElapsed != null) return S.frozenElapsed;
  const now = S.paused ? S.pausedAt : performance.now();
  return Math.max(0, (now - S.startedAt - S.pausedTotal) / 1000 + S.penalty);
}
export function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
function say(msg, secs = 3.2) {
  S.message = msg; S.messageUntil = performance.now() + secs * 1000;
  statusEl.textContent = msg;
}

export function startScene(idx) {
  S.sceneIdx = idx;
  S.found = new Set();
  S.mistakes = 0; S.hintsLeft = 3; S.hintsUsed = 0; S.hintPulse = null;
  S.penalty = 0; S.pausedTotal = 0; S.paused = false; S.frozenElapsed = null;
  S.startedAt = performance.now();
  S.reticle = { panel: 0, x: 300, y: 250, show: false };
  S.screen = 'play';
  panelCanvases = [0, 1].map((alt) => {
    const cv = document.createElement('canvas');
    cv.width = PANEL_W; cv.height = PANEL_H;
    scene().paint(cv.getContext('2d'), alt === 1);
    return cv;
  });
  say(`${scene().name} — find ${scene().diffs.length} differences. ${scene().intro}`, 5);
  sfx.whistle();
}

export function guess(panel, x, y) {
  if (S.screen !== 'play' || S.paused) return 'ignored';
  const diffs = scene().diffs;
  for (let i = 0; i < diffs.length; i++) {
    const d = diffs[i];
    if (Math.hypot(x - d.x, y - d.y) <= d.r) {
      if (S.found.has(i)) { say('Already found — that one is ringed.'); return 'already'; }
      S.found.add(i);
      S.lastFound = i; S.lastFoundAt = performance.now();
      if (S.hintPulse && S.hintPulse.diff === i) S.hintPulse = null;
      sfx.found(S.found.size - 1);
      const remain = diffs.length - S.found.size;
      say(remain ? `Found! ${d.label}. ${remain} remain.` : `Found! ${d.label}.`, 3.6);
      if (remain === 0) completeScene();
      return 'found';
    }
  }
  S.mistakes++;
  S.penalty += 5;
  S.shakeUntil = performance.now() + 420;
  sfx.miss();
  say('Not there — the carriage shakes. +5 seconds.', 2.4);
  return 'miss';
}

export function useHint() {
  if (S.screen !== 'play' || S.paused) return false;
  const left = scene().diffs.map((d, i) => i).filter((i) => !S.found.has(i));
  if (!left.length) return false;
  if (S.hintsLeft <= 0) { say('No hints left in this carriage — trust your eyes.'); return false; }
  S.hintsLeft--; S.hintsUsed++;
  const pick = left[Math.floor(Math.random() * left.length)];
  S.hintPulse = { diff: pick, until: performance.now() + 2600 };
  sfx.hint();
  say(`Pippa's lantern glows near something… (${S.hintsLeft} hints left)`);
  return true;
}

function completeScene() {
  const t = elapsed();
  const stars = (S.mistakes <= 2 && S.hintsUsed === 0) ? 3
    : (S.mistakes <= 7 && S.hintsUsed <= 2) ? 2 : 1;
  S.result = { stars, time: fmtTime(t), mistakes: S.mistakes, hintsUsed: S.hintsUsed };
  progress.stars[S.sceneIdx] = Math.max(progress.stars[S.sceneIdx] || 0, stars);
  progress.unlocked = Math.max(progress.unlocked, Math.min(5, S.sceneIdx + 1));
  saveProgress();
  const last = S.sceneIdx === SCENES.length - 1;
  S.screen = last ? 'campaign' : 'complete';
  if (last) sfx.dawn(); else sfx.carriage();
  say(last ? 'Starfall! Every difference found.' : `${scene().name} cleared!`);
}

// ---- buttons per screen -------------------------------------------------
function buttons() {
  switch (S.screen) {
    case 'title': return [
      { x: 490, y: 452, w: 300, h: 64, label: '▶  Board the train', act: () => { S.screen = 'map'; sfx.click(); } },
      { x: 490, y: 532, w: 300, h: 56, label: 'How to ride', act: () => { S.helpFrom = 'title'; S.screen = 'help'; } },
    ];
    case 'map': {
      const cards = SCENES.map((s, i) => ({
        x: 56 + (i % 3) * 404, y: 150 + Math.floor(i / 3) * 252,
        w: 372, h: 224, label: s.name, card: i,
        act: () => { if (i <= progress.unlocked) startScene(i); },
      }));
      return [...cards,
        { x: 44, y: 648, w: 170, h: 48, size: 20, label: '← Title',
          act: () => { S.screen = 'title'; } }];
    }
    case 'play': return [
      { x: 24, y: 622, w: 150, h: 52, size: 20, label: `💡 Hint (${S.hintsLeft})`, act: useHint },
      { x: 188, y: 622, w: 170, h: 52, size: 20, label: S.lensOn ? '🔍 Lens: on' : '🔍 Lens: off',
        act: () => { S.lensOn = !S.lensOn; } },
      { x: 372, y: 622, w: 150, h: 52, size: 20, label: S.paused ? '▶ Resume' : '⏸ Pause', act: togglePause },
      { x: 536, y: 622, w: 150, h: 52, size: 20, label: '↺ Restart', act: () => startScene(S.sceneIdx) },
      { x: 1106, y: 622, w: 150, h: 52, size: 20, label: S.muted ? '🔇 Sound' : '🔊 Sound', act: toggleMute },
      { x: 942, y: 622, w: 150, h: 52, size: 20, label: '🗺 Route', act: () => { S.screen = 'map'; } },
    ];
    case 'complete': return [
      { x: 380, y: 586, w: 240, h: 58, label: 'Next carriage →', act: () => startScene(S.sceneIdx + 1) },
      { x: 660, y: 586, w: 240, h: 58, label: 'Route map', act: () => { S.screen = 'map'; } },
    ];
    case 'campaign': return [
      { x: 380, y: 606, w: 240, h: 58, label: 'Ride again', act: () => { S.screen = 'map'; } },
      { x: 660, y: 606, w: 240, h: 58, label: 'Title', act: () => { S.screen = 'title'; } },
    ];
    case 'help': return [
      { x: 540, y: 640, w: 200, h: 54, label: 'Back', act: () => { S.screen = S.helpFrom; } },
    ];
    default: return [];
  }
}
function togglePause() {
  if (S.screen !== 'play') return;
  if (S.paused) { S.pausedTotal += performance.now() - S.pausedAt; S.paused = false; }
  else { S.pausedAt = performance.now(); S.paused = true; }
}
function toggleMute() { S.muted = !S.muted; setMuted(S.muted); }

// ---- play screen ---------------------------------------------------------
function drawPanel(c, panel, ox, now) {
  const shake = now < S.shakeUntil ? Math.sin(now / 28) * 5 : 0;
  c.save();
  c.translate(ox + shake, PANEL_Y);
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  fillRR(c, -5, -5, PANEL_W + 10, PANEL_H + 10, 18, PAPER);
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.save(); rr(c, 0, 0, PANEL_W, PANEL_H, 13); c.clip();
  if (panelCanvases[panel]) c.drawImage(panelCanvases[panel], 0, 0);
  // hint pulse: a lantern glow over the region, never the exact spot
  if (S.hintPulse && now < S.hintPulse.until) {
    const d = scene().diffs[S.hintPulse.diff];
    const pulse = 62 + Math.sin(now / 160) * 14;
    const g = c.createRadialGradient(d.x, d.y, 4, d.x, d.y, pulse);
    g.addColorStop(0, 'rgba(255,217,138,.0)');
    g.addColorStop(0.75, 'rgba(255,184,77,.34)');
    g.addColorStop(1, 'rgba(255,184,77,0)');
    c.fillStyle = g; c.beginPath(); c.arc(d.x, d.y, pulse, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(d.x, d.y, pulse * 0.78, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,217,138,.85)'; c.lineWidth = 3;
    c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
  }
  // found markers: ring + star badge on BOTH panels
  for (const i of S.found) {
    const d = scene().diffs[i];
    const pop = i === S.lastFound ? Math.max(0, 1 - (now - S.lastFoundAt) / 450) : 0;
    const r = d.r * 0.82 + pop * 16;
    c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(20,24,54,.55)'; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.strokeStyle = AMBER; c.lineWidth = 4; c.stroke();
    circ(c, d.x + r * 0.72, d.y - r * 0.72, 12, TEAL_D);
    star4(c, d.x + r * 0.72, d.y - r * 0.72, 7.5, '#ffe9b8');
  }
  // keyboard reticle (solid on its panel, ghost on the other)
  if (S.reticle.show) {
    const mine = S.reticle.panel === panel;
    c.globalAlpha = mine ? 1 : 0.4;
    const { x, y } = S.reticle;
    c.beginPath(); c.arc(x, y, 24, 0, Math.PI * 2);
    c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.arc(x, y, 24, 0, Math.PI * 2);
    c.strokeStyle = ROSE; c.lineWidth = 2.6; c.stroke();
    line(c, x - 34, y, x - 14, y, ROSE, 3); line(c, x + 14, y, x + 34, y, ROSE, 3);
    line(c, x, y - 34, x, y - 14, ROSE, 3); line(c, x, y + 14, x, y + 34, ROSE, 3);
    circ(c, x, y, 3.4, ROSE);
    c.globalAlpha = 1;
  }
  c.restore();
  text(c, panel === 0 ? '◀ BEFORE' : 'AFTER ▶', PANEL_W / 2, -24, 19,
    panel === 0 ? '#cfe8dd' : '#ffe9b8');
  c.restore();
}

function drawLens(c) {
  if (!S.lensOn || !S.mouse || S.screen !== 'play') return;
  const { x, y } = S.mouse;
  const panel = x < RIGHT_X - 16 ? 0 : 1;
  const ox = panel === 0 ? LEFT_X : RIGHT_X;
  const px = x - ox, py = y - PANEL_Y;
  if (px < 0 || px > PANEL_W || py < 0 || py > PANEL_H) return;
  const R = 92, zoom = 2.1;
  c.save();
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.clip();
  c.fillStyle = PAPER; c.fillRect(x - R, y - R, R * 2, R * 2);
  if (panelCanvases[panel]) {
    c.drawImage(panelCanvases[panel],
      px - R / zoom, py - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
      x - R, y - R, R * 2, R * 2);
  }
  for (const i of S.found) {
    const d = scene().diffs[i];
    c.beginPath();
    c.arc(x + (d.x - px) * zoom, y + (d.y - py) * zoom, d.r * 0.82 * zoom, 0, Math.PI * 2);
    c.strokeStyle = AMBER; c.lineWidth = 4; c.stroke();
  }
  c.restore();
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2);
  c.strokeStyle = BRASS; c.lineWidth = 7; c.stroke();
  line(c, x + R * 0.72, y + R * 0.72, x + R * 1.18, y + R * 1.18, WOOD_HANDLE, 13);
  circ(c, x, y, 3, ROSE);
}
const WOOD_HANDLE = '#65401f';

function drawPlay(c, now) {
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#141a3d'); sky.addColorStop(1, '#2c2450');
  c.fillStyle = sky; c.fillRect(0, 0, W, H);
  const s = scene();
  text(c, `${S.sceneIdx + 1} · ${s.name}`, 24, 34, 31, CREAM, 'left');
  text(c, s.place, 24, 64, 17, 'rgba(207,232,221,.85)', 'left', '400');
  const remain = s.diffs.length - S.found.size;
  fillRR(c, 462, 12, 356, 56, 28, 'rgba(20,24,54,.85)');
  rr(c, 462, 12, 356, 56, 28); c.strokeStyle = AMBER; c.lineWidth = 2.4; c.stroke();
  text(c, `${S.found.size} of ${s.diffs.length} found · ${remain} remain`, 640, 41, 27, '#ffe9b8');
  // progress pips
  s.diffs.forEach((d, i) => {
    const px = 640 + (i - (s.diffs.length - 1) / 2) * 26;
    circ(c, px, 82, 8, S.found.has(i) ? AMBER : 'rgba(246,234,210,.25)');
    if (S.found.has(i)) star4(c, px, 82, 5, INK);
  });
  text(c, `⏱ ${fmtTime(elapsed())}`, 1256, 34, 29, CREAM, 'right');
  text(c, `wrong ${S.mistakes} · hints ${S.hintsLeft}`, 1256, 64, 17,
    'rgba(246,234,210,.8)', 'right', '400');
  drawPanel(c, 0, LEFT_X, now);
  drawPanel(c, 1, RIGHT_X, now);
  // footer: buttons + message
  for (const b of buttons()) button(c, b, S.mouse && inside(S.mouse, b));
  if (S.message && (S.shotMode || now < S.messageUntil)) {
    fillRR(c, 712, 618, 216, 60, 14, 'rgba(253,246,227,.94)');
    wrapText(c, S.message, 820, 648, 198, 16, INK);
  } else {
    text(c, 'click a difference in either picture', 820, 648, 17,
      'rgba(246,234,210,.75)', 'center', '400');
  }
  if (S.paused) {
    c.fillStyle = 'rgba(13,16,38,.72)'; c.fillRect(0, 0, W, H);
    text(c, '⏸ Paused', 640, 330, 56, CREAM);
    text(c, 'The train waits. Press P or Resume to roll on.', 640, 382, 22, '#cfe8dd', 'center', '400');
  }
  drawLens(c);
}
function wrapText(c, s, x, y, maxW, size, col) {
  c.font = `400 ${size}px Georgia, serif`;
  const words = s.split(' '); const lines = []; let cur = '';
  for (const w of words) {
    if (c.measureText(`${cur} ${w}`).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) lines.push(cur);
  lines.slice(0, 3).forEach((l, i) =>
    text(c, l, x, y + (i - (Math.min(lines.length, 3) - 1) / 2) * (size + 3), size, col, 'center', '400'));
}

// ---- input ----------------------------------------------------------------
function toStage(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}
canvas.addEventListener('pointermove', (e) => { S.mouse = toStage(e); });
canvas.addEventListener('pointerdown', (e) => {
  canvas.focus();
  const p = toStage(e); S.mouse = p;
  for (const b of buttons()) {
    if (b.h > 0 && inside(p, b)) { b.act(); return; }
  }
  if (S.screen === 'play' && !S.paused) {
    const panel = p.x < RIGHT_X - 16 ? 0 : 1;
    const ox = panel === 0 ? LEFT_X : RIGHT_X;
    const px = p.x - ox, py = p.y - PANEL_Y;
    if (px >= 0 && px <= PANEL_W && py >= 0 && py <= PANEL_H) {
      S.reticle = { panel, x: px, y: py, show: S.reticle.show };
      guess(panel, px, py);
    }
  }
});
addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (S.screen === 'play') {
    const step = e.shiftKey ? 42 : 16;
    const move = (dx, dy) => {
      S.reticle.show = true;
      S.reticle.x = Math.max(8, Math.min(PANEL_W - 8, S.reticle.x + dx));
      S.reticle.y = Math.max(8, Math.min(PANEL_H - 8, S.reticle.y + dy));
      e.preventDefault();
    };
    if (k === 'arrowleft' || k === 'a') move(-step, 0);
    else if (k === 'arrowright' || k === 'd') move(step, 0);
    else if (k === 'arrowup' || k === 'w') move(0, -step);
    else if (k === 'arrowdown' || k === 's') move(0, step);
    else if (k === 'enter' || k === ' ') {
      S.reticle.show = true;
      guess(S.reticle.panel, S.reticle.x, S.reticle.y);
      e.preventDefault();
    }
    else if (k === 'tab') { S.reticle.panel = 1 - S.reticle.panel; S.reticle.show = true; e.preventDefault(); }
    else if (k === 'h') useHint();
    else if (k === 'l') S.lensOn = !S.lensOn;
    else if (k === 'p') togglePause();
    else if (k === 'm') toggleMute();
    else if (k === 'escape') S.screen = 'map';
  } else if (k === 'escape') {
    if (S.screen === 'help') S.screen = S.helpFrom;
    else if (S.screen === 'map') S.screen = 'title';
  } else if (k === 'enter' || k === ' ') {
    const bs = buttons();
    if (bs.length && bs[0].h > 0) { bs[0].act(); e.preventDefault(); }
  }
});

// ---- frame loop -------------------------------------------------------------
function frame(now) {
  const t = S.shotMode ? S.shotTime : now;
  const bs = buttons();
  if (S.screen === 'title') drawTitle(ctx, t, bs, S.mouse);
  else if (S.screen === 'map') drawMap(ctx, progress, bs, S.mouse);
  else if (S.screen === 'play') drawPlay(ctx, S.shotMode ? S.shotTime : now);
  else if (S.screen === 'complete') drawCarriageComplete(ctx, scene(), S.result, bs, S.mouse, t);
  else if (S.screen === 'campaign') drawCampaignComplete(ctx, progress, bs, S.mouse, t);
  else if (S.screen === 'help') drawHelp(ctx, bs, S.mouse);
  requestAnimationFrame(frame);
}

// ---- screenshot states + scripted self-test ---------------------------------
// ?shot=cover|map|play|finale&seed=1 pins a deterministic, reachable state.
function applyShot(name) {
  S.shotMode = true;
  S.shotTime = performance.now();
  S.mouse = null;
  if (name === 'cover') { S.screen = 'title'; }
  else if (name === 'map') {
    progress.unlocked = Math.max(progress.unlocked, 3);
    progress.stars = [3, 3, 2, 0, 0, 0];
    S.screen = 'map';
  } else if (name === 'play') {
    startScene(1); // Dining Car, mid-hunt
    S.found = new Set([0, 2, 5]);
    S.mistakes = 1; S.hintsLeft = 2; S.hintsUsed = 1;
    S.frozenElapsed = 83;
    S.lastFound = 5; S.lastFoundAt = S.shotTime - 2000;
    S.message = 'Found! The bear lost his bowler hat. 5 remain.';
    S.screen = 'play';
  } else if (name === 'finale') {
    progress.unlocked = 5;
    progress.stars = [3, 3, 2, 3, 2, 3];
    S.sceneIdx = 5;
    S.screen = 'campaign';
  }
}
function runAutotest() {
  const log = [];
  const check = (name, ok) => log.push(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  let total = 0;
  SCENES.forEach((s, idx) => {
    startScene(idx);
    s.diffs.forEach((d, i) => {
      const r = guess(i % 2, d.x, d.y);
      if (r === 'found') total++;
    });
    check(`scene ${idx + 1} ${s.id}: all ${s.diffs.length} diffs findable`,
      S.found.size === s.diffs.length);
    check(`scene ${idx + 1} completes to ${idx === 5 ? 'campaign' : 'complete'}`,
      S.screen === (idx === 5 ? 'campaign' : 'complete'));
  });
  check(`total differences = ${TOTAL_DIFFS}`, total === TOTAL_DIFFS && TOTAL_DIFFS === 55);
  startScene(0);
  check('wrong click is a miss with penalty', guess(0, 590, 20) === 'miss' && S.mistakes === 1 && S.penalty === 5);
  check('hint consumes and pulses', useHint() && S.hintsLeft === 2 && !!S.hintPulse);
  const d0 = scene().diffs[0];
  S.reticle = { panel: 1, x: d0.x, y: d0.y, show: true };
  dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
  check('keyboard Enter guesses at reticle', S.found.has(0));
  dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
  check('arrow key moves reticle', S.reticle.x === d0.x + 16);
  check('already-found click is free', guess(0, d0.x, d0.y) === 'already' && S.mistakes === 1);
  const passed = log.filter((l) => l.startsWith('PASS')).length;
  window.__autotest = { passed, total: log.length, log };
  statusEl.textContent = `AUTOTEST ${passed}/${log.length} ` + log.join(' | ');
  document.title = `AUTOTEST ${passed}/${log.length}`;
}

const params = new URLSearchParams(location.search);
if (params.get('shot')) applyShot(params.get('shot'));
if (params.get('autotest')) runAutotest();
window.__nightTrain = { S, SCENES, startScene, guess, useHint, progress, TOTAL_DIFFS };
requestAnimationFrame(frame);

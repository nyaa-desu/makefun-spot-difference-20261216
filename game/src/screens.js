// screens.js — title cover, route map, carriage-complete, campaign-complete
// and help overlays. The play screen itself lives in main.js.
import { circ, ell, fillRR, line, rr, star4, text, tri,
  INK, CREAM, PAPER, AMBER, TEAL, TEAL_D, ROSE, PLUM, BRASS } from './art.js';
import { pippa, milo, passenger } from './characters.js';
import { SCENES, TOTAL_DIFFS } from './scenes.js';

export function backdrop(c, scene, t = 0) {
  // Paint a scene stretched over the whole 1280x720 stage as a backdrop.
  c.save();
  c.scale(1280 / 600, 720 / 500);
  scene.paint(c, false);
  c.restore();
  const g = c.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, 'rgba(13,16,38,.25)');
  g.addColorStop(1, 'rgba(13,16,38,.72)');
  c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
}
export function button(c, b, hot) {
  fillRR(c, b.x, b.y, b.w, b.h, 16, hot ? AMBER : TEAL_D);
  rr(c, b.x + 3, b.y + 3, b.w - 6, b.h - 6, 13);
  c.strokeStyle = 'rgba(246,234,210,.65)'; c.lineWidth = 2; c.stroke();
  text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.size || 23, hot ? INK : CREAM);
}
export function panelCard(c, x, y, w, h) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 34; c.shadowOffsetY = 12;
  fillRR(c, x, y, w, h, 24, PAPER);
  c.restore();
  rr(c, x + 8, y + 8, w - 16, h - 16, 18);
  c.strokeStyle = 'rgba(138,90,59,.45)'; c.lineWidth = 2.4; c.stroke();
}
export function starsRow(c, x, y, n, size = 20) {
  for (let i = 0; i < 3; i++) {
    const sx = x + (i - 1) * (size * 2.3);
    star4(c, sx, y, size, i < n ? AMBER : 'rgba(35,32,61,.18)');
    if (i < n) star4(c, sx, y, size * 0.45, '#fff3c4');
  }
}

export function drawTitle(c, t, buttons, mouse) {
  backdrop(c, SCENES[5], t);
  pippa(c, 150, 560, 1.9, { lantern: true });
  milo(c, 268, 616, 1.7, { satchel: true, ticket: true });
  text(c, 'PIPPA AND THE', 640, 118, 40, '#ffe9b8');
  text(c, 'NIGHT TRAIN', 640, 196, 104, CREAM);
  text(c, 'TO STARFALL', 640, 278, 72, AMBER);
  star4(c, 330, 196, 17, AMBER); star4(c, 950, 196, 17, AMBER);
  star4(c, 392, 278, 12, ROSE); star4(c, 888, 278, 12, ROSE);
  fillRR(c, 340, 322, 600, 52, 26, 'rgba(20,24,54,.78)');
  text(c, `a spot-the-difference journey · 6 carriages · ${TOTAL_DIFFS} differences`,
    640, 349, 24, CREAM, 'center', '400');
  text(c, 'Two pictures, almost the same. Find every difference before dawn.',
    640, 408, 23, 'rgba(246,234,210,.92)', 'center', '400');
  for (const b of buttons) button(c, b, mouse && inside(mouse, b));
  text(c, 'mouse or keyboard · hints, magnifier, stars · sound on with a click',
    640, 686, 18, 'rgba(246,234,210,.75)', 'center', '400');
}
export function inside(p, b) {
  return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
}

export function drawMap(c, progress, buttons, mouse) {
  const sky = c.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#141a3d'); sky.addColorStop(1, '#3a2c50');
  c.fillStyle = sky; c.fillRect(0, 0, 1280, 720);
  for (let i = 0; i < 90; i++) {
    const x = (i * 137) % 1280, y = (i * 89) % 300;
    circ(c, x, y, 1.6, 'rgba(255,246,221,.8)');
  }
  text(c, 'THE ROUTE TO STARFALL', 640, 66, 46, CREAM);
  text(c, 'Choose a carriage. Clear one to unlock the next — dawn waits for no mouse.',
    640, 108, 21, 'rgba(246,234,210,.85)', 'center', '400');
  // winding track
  c.beginPath();
  c.moveTo(90, 560);
  c.bezierCurveTo(360, 430, 420, 600, 640, 500);
  c.bezierCurveTo(860, 400, 920, 560, 1190, 440);
  c.strokeStyle = 'rgba(246,234,210,.35)'; c.lineWidth = 5;
  c.setLineDash([14, 12]); c.stroke(); c.setLineDash([]);
  SCENES.forEach((s, i) => {
    const b = buttons[i];
    const locked = i > progress.unlocked;
    const hot = mouse && inside(mouse, b) && !locked;
    c.save();
    if (hot) { c.shadowColor = 'rgba(255,184,77,.7)'; c.shadowBlur = 26; }
    fillRR(c, b.x, b.y, b.w, b.h, 18, locked ? 'rgba(44,52,104,.75)' : PAPER);
    c.restore();
    // mini scene thumbnail
    c.save();
    rr(c, b.x + 10, b.y + 10, b.w - 20, 104, 12); c.clip();
    const ts = (b.w - 20) / 600; // uniform scale, centre-cropped slice
    c.translate(b.x + 10, b.y + 10 - (500 * ts - 104) / 2);
    c.scale(ts, ts);
    s.paint(c, false);
    c.restore();
    if (locked) {
      fillRR(c, b.x + 10, b.y + 10, b.w - 20, 104, 12, 'rgba(20,24,54,.55)');
      text(c, 'locked', b.x + b.w / 2, b.y + 62, 24, CREAM);
    }
    text(c, `${i + 1}. ${s.name}`, b.x + b.w / 2, b.y + 140, 19, locked ? 'rgba(246,234,210,.7)' : INK);
    text(c, `${s.diffs.length} differences`, b.x + b.w / 2, b.y + 166, 16,
      locked ? 'rgba(246,234,210,.55)' : TEAL_D, 'center', '400');
    starsRow(c, b.x + b.w / 2, b.y + 196, progress.stars[i] || 0, 13);
  });
  for (const b of buttons.slice(6)) button(c, b, mouse && inside(mouse, b));
  const total = progress.stars.reduce((a, n) => a + n, 0);
  text(c, `stars gathered: ${total} of 18`, 640, 676, 21, '#ffe9b8');
}

export function drawCarriageComplete(c, scene, result, buttons, mouse, t) {
  backdrop(c, scene, t);
  panelCard(c, 340, 130, 600, 430);
  text(c, 'CARRIAGE CLEARED!', 640, 196, 44, TEAL_D);
  text(c, scene.name, 640, 242, 27, INK);
  starsRow(c, 640, 306, result.stars, 34);
  text(c, `all ${scene.diffs.length} differences found`, 640, 366, 23, INK, 'center', '400');
  text(c, `time ${result.time} · wrong guesses ${result.mistakes} · hints ${result.hintsUsed}`,
    640, 404, 21, '#5b4b8a', 'center', '400');
  pippa(c, 452, 452, 0.78, {});
  milo(c, 822, 470, 0.85, { satchel: true, ticket: true });
  for (const b of buttons) button(c, b, mouse && inside(mouse, b));
}

export function drawCampaignComplete(c, progress, buttons, mouse, t) {
  backdrop(c, SCENES[5], t);
  // confetti stars
  for (let i = 0; i < 46; i++) {
    const x = (i * 173 + 60) % 1280, y = (i * 97 + 30) % 640;
    star4(c, x, y, 6 + (i % 4) * 3, [AMBER, ROSE, TEAL, CREAM][i % 4]);
  }
  panelCard(c, 300, 104, 680, 470);
  text(c, 'STARFALL!', 640, 178, 64, TEAL_D);
  text(c, 'The Night Train rolls in as the last stars fall.', 640, 232, 24, INK, 'center', '400');
  text(c, `Pippa stamps Milo's ticket: "Paid in full — ${TOTAL_DIFFS} differences."`,
    640, 270, 22, '#5b4b8a', 'center', '400');
  const total = progress.stars.reduce((a, n) => a + n, 0);
  starsRow(c, 640, 336, Math.round(total / 6), 30);
  text(c, `${total} of 18 stars gathered across six carriages`, 640, 392, 24, INK);
  pippa(c, 440, 470, 0.9, { lantern: true });
  milo(c, 828, 492, 0.95, { satchel: true, ticket: true });
  passenger(c, 'owl', 640, 462, 1.15, 'cap');
  for (const b of buttons) button(c, b, mouse && inside(mouse, b));
}

export function drawHelp(c, buttons, mouse) {
  c.fillStyle = 'rgba(13,16,38,.82)'; c.fillRect(0, 0, 1280, 720);
  panelCard(c, 290, 84, 700, 540);
  text(c, 'HOW TO RIDE', 640, 148, 42, TEAL_D);
  const lines = [
    ['Look at the two pictures.', 'They are almost — almost — identical.'],
    ['Click a difference', 'in either picture. A ring marks it in both.'],
    ['Wrong guesses cost 5 seconds', 'and shake the carriage. Choose wisely.'],
    ['Hints (H)', 'Three per carriage. A lantern-glow shows the region.'],
    ['Magnifier (L)', 'Hold the lens over fine detail to zoom in.'],
    ['Keyboard', 'Arrow keys / WASD move the reticle, Enter guesses,'],
    ['', 'Tab swaps picture, P pauses, M mutes, Esc goes back.'],
    ['Stars', 'Fewer mistakes and hints earn more stars per carriage.'],
  ];
  lines.forEach(([a, b], i) => {
    text(c, a, 356, 206 + i * 46, 22, INK, 'left');
    text(c, b, 356, 230 + i * 46, 19, '#5b4b8a', 'left', '400');
  });
  pippa(c, 892, 520, 0.85, { lantern: true });
  for (const b of buttons) button(c, b, mouse && inside(mouse, b));
}

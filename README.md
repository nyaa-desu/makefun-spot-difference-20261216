# Pippa and the Night Train to Starfall

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/nyaa-desu/makefun-spot-difference-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/nyaa-desu/makefun-spot-difference-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A complete, original spot-the-difference campaign for the desktop browser.
Pippa the fox conductor and Milo the mouse stowaway ride the midnight express
to Starfall through **six hand-drawn carriages** — Moonlit Platform, the
Dining Car, the Sleeper Corridor, Luggage & Mail, the Engine Cab and the
Starfall Viaduct finale — hunting **55 differences** in all (5, 8, 9, 10, 11
and 12 per carriage, so the hunt tightens as dawn approaches).

## How to play

- Two near-identical pictures sit side by side. Click a difference in either
  one; a ring and star mark it in both. The counter always shows how many
  remain.
- Wrong guesses shake the carriage and cost 5 seconds.
- **Hints** (3 per carriage) glow over the region. A **magnifier lens**
  zooms fine detail. **Keyboard**: arrows/WASD move the reticle, Enter
  guesses, Tab swaps picture, H hint, L lens, P pause, M mute.
- Clear a carriage to unlock the next on the route map; fewer mistakes and
  hints earn more stars (18 in all). Progress is saved locally.
- Sound is synthesized live with WebAudio — whistle chimes on each find, a
  dawn chord at Starfall. No audio files, no network requests, no libraries:
  every scene is drawn in code on canvas.

## Run it

Static files only: serve `game/` with any static server, or

```sh
node serve.ts        # then open http://localhost:8080
```

Screenshot states are reachable deterministically, e.g.
`game/index.html?shot=cover|map|play|finale&seed=1`, and
`game/index.html?autotest=1` runs a scripted play-through of all 55
differences. Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
writes `out/dossier.json` via the vendored make.fun library.

## Layout

- `game/src/scenes-*.js` — one painter per carriage; each difference is a
  single branch, so the two panels can never drift apart.
- `game/src/characters.js` / `art.js` — Pippa, Milo, passengers, and the
  shared indigo-and-amber art direction.
- `game/src/main.js` / `screens.js` / `audio.js` — game state, input,
  title/map/complete screens, synthesized sound.
- `screenshots/` — four real renders of the game (cover, route map,
  mid-hunt in the Dining Car, Starfall finale).

MIT licensed. Built for make.fun's "Make the best spot the difference game"
bounty.

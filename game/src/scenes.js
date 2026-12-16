// scenes.js — the Night Train's route: six carriages, fifty-five differences.
// Difficulty rises carriage by carriage: 5, 8, 9, 10, 11, then 12 at Starfall.
import { platformScene } from './scenes-platform.js';
import { diningScene } from './scenes-dining.js';
import { sleeperScene } from './scenes-sleeper.js';
import { luggageScene } from './scenes-luggage.js';
import { engineScene } from './scenes-engine.js';
import { viaductScene } from './scenes-viaduct.js';

export const SCENES = [
  platformScene, diningScene, sleeperScene,
  luggageScene, engineScene, viaductScene,
];
export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
export const PANEL_W = 600;
export const PANEL_H = 500;

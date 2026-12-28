import Phaser from 'phaser';
import { toNumber } from '../art/palette';
import type { Night } from '../logic/night';
import { addText } from './ui';

/** What the end-of-night scenes receive. */
export interface NightResult {
  nightIndex: number;
  night: Night;
}

/** Background, title and the numbers of the night: shared by the summary and the game over. */
export function addReport(scene: Phaser.Scene, title: string, subtitle: string, night: Night): void {
  scene.add.image(0, 0, 'cafe').setOrigin(0);
  scene.add.rectangle(160, 90, 220, 172, toNumber('black')).setStrokeStyle(1, toNumber('lavender'));
  addText(scene, 160, 20, title, 'yellow', 2);
  addText(scene, 160, 40, subtitle, 'lilac');
  const lines: [string, string][] = [
    ['Atendidos', `${night.servedCount}`],
    ['Perdidos', `${night.lostCount}`],
    ['Gorjetas', `$${night.tips}`],
    ['Total', `$${night.money}`],
    ['Meta', `$${night.config.goal}`],
  ];
  lines.forEach(([label, value], i) => {
    const color = label === 'Total' ? 'yellow' : 'white';
    addText(scene, 90, 60 + i * 13, label, color).setOrigin(0, 0.5);
    addText(scene, 230, 60 + i * 13, value, color).setOrigin(1, 0.5);
  });
  // The player may still be clicking ingredients: ignore input for a moment.
  scene.input.enabled = false;
  scene.time.delayedCall(500, () => (scene.input.enabled = true));
}

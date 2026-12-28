import Phaser from 'phaser';
import { PALETTE } from './art/palette';
import { BootScene } from './scenes/BootScene';
import { GameOverScene } from './scenes/GameOverScene';
import { GameScene } from './scenes/GameScene';
import { MenuScene } from './scenes/MenuScene';
import { NightSummaryScene } from './scenes/NightSummaryScene';

const WIDTH = 320;
const HEIGHT = 180;

/**
 * Whole number of physical screen pixels per game pixel. Measuring in physical pixels
 * instead of CSS pixels is what lets a phone (3 physical px per CSS px) fill its screen.
 */
function integerZoom(): number {
  const parent = document.getElementById('game')!;
  const ratio = window.devicePixelRatio;
  const fit = Math.min(parent.clientWidth / WIDTH, parent.clientHeight / HEIGHT) * ratio;
  return Math.max(1, Math.floor(fit)) / ratio;
}

const game = new Phaser.Game({
  parent: 'game',
  pixelArt: true,
  backgroundColor: PALETTE.black,
  disableContextMenu: true,
  scale: {
    mode: Phaser.Scale.NONE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: WIDTH,
    height: HEIGHT,
    zoom: integerZoom(),
  },
  scene: [BootScene, MenuScene, GameScene, NightSummaryScene, GameOverScene],
});

game.scale.on(Phaser.Scale.Events.RESIZE, () => {
  const zoom = integerZoom();
  if (zoom !== game.scale.zoom) game.scale.setZoom(zoom);
});

if (import.meta.env.DEV) Object.assign(window, { game });

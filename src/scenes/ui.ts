import Phaser from 'phaser';
import { toNumber, type Color } from '../art/palette';

/** Centered pixel text. The font only has capital letters. */
export function addText(scene: Phaser.Scene, x: number, y: number, content: string, color: Color = 'white', scale = 1) {
  return scene.add
    .bitmapText(x, y, 'font', content.toUpperCase())
    .setOrigin(0.5)
    .setCenterAlign()
    .setScale(scale)
    .setTint(toNumber(color));
}

export function addTextButton(scene: Phaser.Scene, x: number, y: number, label: string, onClick: () => void, width = 120) {
  const box = scene.add
    .rectangle(0, 0, width, 22, toNumber('violet'))
    .setStrokeStyle(1, toNumber('lilac'))
    .setInteractive({ useHandCursor: true });
  box.on('pointerover', () => box.setFillStyle(toNumber('lavender')));
  box.on('pointerout', () => box.setFillStyle(toNumber('violet')));
  box.on('pointerup', onClick);
  return scene.add.container(x, y, [box, addText(scene, 0, -1, label, 'yellow')]);
}

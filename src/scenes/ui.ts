import Phaser from 'phaser';
import { toNumber, type Color } from '../art/palette';
import { playSound } from '../sounds';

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
  box.on('pointerup', () => {
    playSound(scene, 'click');
    onClick();
  });
  return scene.add.container(x, y, [box, addText(scene, 0, -1, label, 'yellow')]);
}

/** Small icon with a finger-sized hit area. */
export function addIconButton(scene: Phaser.Scene, x: number, y: number, texture: string, onClick: () => void) {
  const hitArea = new Phaser.Geom.Rectangle(-4, -5, 22, 26);
  return scene.add
    .image(x, y, texture)
    .setInteractive({ hitArea, hitAreaCallback: Phaser.Geom.Rectangle.Contains, useHandCursor: true })
    .on('pointerup', onClick);
}

export function addMuteButton(scene: Phaser.Scene, x: number, y: number) {
  const texture = () => (scene.sound.mute ? 'soundOff' : 'soundOn');
  const button = addIconButton(scene, x, y, texture(), () => {
    scene.sound.mute = !scene.sound.mute;
    button.setTexture(texture());
  });
  return button;
}

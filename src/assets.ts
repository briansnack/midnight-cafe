import Phaser from 'phaser';
import { FONT_CELL, FONT_CHARS, paintFont } from './art/font';
import type { Painter } from './art/painter';
import { PALETTE, toNumber, type Color } from './art/palette';
import { SPRITES } from './art/sprites';

export type SpriteKey = keyof typeof SPRITES;

/** Every PNG in the folder, found at build time: { './assets/sprites/ghost.png': url } */
const PNGS = import.meta.glob<string>('./assets/sprites/*.png', { eager: true, query: '?url', import: 'default' });

/** Queue the PNGs. Call from preload(). */
export function loadSprites(scene: Phaser.Scene): void {
  for (const [path, url] of Object.entries(PNGS)) {
    scene.load.image(path.split('/').pop()!.replace('.png', ''), url);
  }
}

/** Generate a placeholder for each sprite that has no PNG. Call from create(). */
export function createPlaceholders(scene: Phaser.Scene): void {
  for (const [key, paint] of Object.entries(SPRITES)) {
    if (!scene.textures.exists(key)) addTexture(scene, key, paint());
  }
  if (!scene.textures.exists('font')) addTexture(scene, 'font', paintFont());
  scene.cache.bitmapFont.add(
    'font',
    Phaser.GameObjects.RetroFont.Parse(scene, {
      image: 'font',
      ...FONT_CELL,
      chars: FONT_CHARS,
      charsPerRow: FONT_CHARS.length,
      spacing: { x: 0, y: 0 },
      offset: { x: 0, y: 0 },
    } as Phaser.Types.GameObjects.BitmapText.RetroFontConfig),
  );
}

function addTexture(scene: Phaser.Scene, key: string, painter: Painter): void {
  const texture = scene.textures.createCanvas(key, painter.width, painter.height)!;
  painter.pixels.forEach((color, i) => {
    if (!color) return;
    texture.context.fillStyle = PALETTE[color];
    texture.context.fillRect(i % painter.width, Math.floor(i / painter.width), 1, 1);
  });
  texture.refresh();
}

/** Centered pixel text. The font only has capital letters. */
export function addText(scene: Phaser.Scene, x: number, y: number, content: string, color: Color = 'white', scale = 1) {
  return scene.add
    .bitmapText(x, y, 'font', content.toUpperCase())
    .setOrigin(0.5)
    .setCenterAlign()
    .setScale(scale)
    .setTint(toNumber(color));
}

import Phaser from 'phaser';
import { createPlaceholders, loadSprites } from '../assets';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload(): void {
    loadSprites(this);
  }

  create(): void {
    createPlaceholders(this);
    this.scene.start('Game', { nightIndex: 0 });
  }
}

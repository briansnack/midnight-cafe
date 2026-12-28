import Phaser from 'phaser';
import { createPlaceholders, loadSprites } from '../assets';
import { createSounds } from '../sounds';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload(): void {
    loadSprites(this);
  }

  create(): void {
    createPlaceholders(this);
    createSounds(this);
    this.scene.start('Menu');
  }
}

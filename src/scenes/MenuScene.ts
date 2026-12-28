import Phaser from 'phaser';
import { NIGHTS } from '../data/nights';
import { loadSave } from '../storage';
import { addMuteButton, addText, addTextButton } from './ui';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu');
  }

  create(): void {
    const { unlockedNight, record } = loadSave();
    this.add.image(0, 0, 'cafe').setOrigin(0);
    this.add.image(0, 100, 'counter').setOrigin(0).setDepth(1);
    ['ghost', 'vampire', 'cat', 'alien'].forEach((kind, i) => {
      const guest = this.add.image(64 + i * 64, 87, kind);
      this.tweens.add({ targets: guest, y: 84, duration: 700, delay: i * 180, yoyo: true, repeat: -1, ease: 'Stepped' });
    });
    this.add.image(0, 0, 'titlePanel').setOrigin(0);
    addText(this, 160, 25, 'Cafeteria', 'yellow', 2);
    addText(this, 160, 47, 'da Meia-Noite', 'lilac', 2);

    addText(this, 160, 122, record > 0 ? `Escolha a noite    Recorde $${record}` : 'Escolha a noite').setDepth(2);
    NIGHTS.forEach((_, i) => {
      const x = 80 + i * 40;
      if (i <= unlockedNight) {
        addTextButton(this, x, 146, `${i + 1}`, () => this.scene.start('Game', { nightIndex: i }), 32).setDepth(2);
      } else addText(this, x, 146, '-', 'lavender').setDepth(2);
    });
    addMuteButton(this, 306, 12);
  }
}

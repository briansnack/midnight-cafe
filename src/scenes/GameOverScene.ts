import Phaser from 'phaser';
import { addReport, type NightResult } from './results';
import { addTextButton } from './ui';

export class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOver');
  }

  create({ nightIndex, night }: NightResult): void {
    const reason = night.status === 'outOfLives' ? 'A clientela evaporou.' : 'O caixa não bateu a meta.';
    addReport(this, 'Fim de jogo', reason, night);
    addTextButton(this, 105, 150, 'Menu', () => this.scene.start('Menu'), 70);
    addTextButton(this, 200, 150, 'Repetir noite', () => this.scene.start('Game', { nightIndex }), 100);
  }
}

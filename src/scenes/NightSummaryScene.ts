import Phaser from 'phaser';
import { NIGHTS } from '../data/nights';
import { addReport, type NightResult } from './results';
import { addTextButton } from './ui';

export class NightSummaryScene extends Phaser.Scene {
  constructor() {
    super('NightSummary');
  }

  create({ nightIndex, night }: NightResult): void {
    const isLast = nightIndex === NIGHTS.length - 1;
    addReport(this, `Noite ${nightIndex + 1}`, isLast ? 'O sol nasceu. Você sobreviveu!' : 'Até os mortos aprovaram.', night);
    const repeat = () => this.scene.start('Game', { nightIndex });
    const x = isLast ? [120, 200] : [90, 160];
    addTextButton(this, x[0]!, 150, 'Menu', () => this.scene.start('Menu'), 60);
    addTextButton(this, x[1]!, 150, 'Repetir', repeat, 60);
    if (!isLast) addTextButton(this, 230, 150, 'Próxima', () => this.scene.start('Game', { nightIndex: nightIndex + 1 }), 60);
  }
}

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
    if (isLast) addTextButton(this, 160, 150, 'Repetir noite', repeat);
    else {
      addTextButton(this, 108, 150, 'Repetir', repeat, 90);
      addTextButton(this, 212, 150, 'Próxima', () => this.scene.start('Game', { nightIndex: nightIndex + 1 }), 90);
    }
  }
}

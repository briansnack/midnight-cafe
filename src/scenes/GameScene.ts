import Phaser from 'phaser';
import { toNumber, type Color } from '../art/palette';
import { LIVES, NIGHTS } from '../data/nights';
import { COFFEE_BREW_MS, type IngredientId } from '../data/recipes';
import { Night } from '../logic/night';
import { CustomerView, SEAT_X } from './CustomerView';
import type { NightResult } from './results';
import { addText } from './ui';

const SHELF_Y = 146;
const MACHINE_X = 22;
const TRAY_X = 138;
const SHELF: readonly [IngredientId, number][] = [
  ['tea', 58],
  ['cocoa', 90],
  ['milk', 186],
  ['cinnamon', 215],
  ['whipped', 244],
  ['stardust', 273],
];

export class GameScene extends Phaser.Scene {
  private nightIndex = 0;
  private night!: Night;
  private views = new Map<number, CustomerView>();
  private trayIcons!: Phaser.GameObjects.Container;
  private machineCup!: Phaser.GameObjects.Image;
  private brewBar!: Phaser.GameObjects.Rectangle;

  private moneyText!: Phaser.GameObjects.BitmapText;
  private clockText!: Phaser.GameObjects.BitmapText;
  private hearts: Phaser.GameObjects.Image[] = [];

  constructor() {
    super('Game');
  }

  create({ nightIndex }: { nightIndex: number }): void {
    this.nightIndex = nightIndex;
    this.night = new Night(NIGHTS[nightIndex]!);
    this.views.clear();
    this.add.image(0, 0, 'cafe').setOrigin(0);
    this.add.image(0, 100, 'counter').setOrigin(0).setDepth(1);

    this.addButton(MACHINE_X, 'machine', () => this.night.clickIngredient('coffee'));
    this.machineCup = this.add.image(MACHINE_X, SHELF_Y + 8, 'coffee').setDepth(2);
    this.brewBar = this.add.rectangle(MACHINE_X - 13, SHELF_Y + 14, 26, 2, toNumber('yellow')).setOrigin(0).setDepth(2);
    for (const [id, x] of SHELF) {
      this.addButton(x, 'button', () => this.night.clickIngredient(id));
      this.add.image(x, SHELF_Y - 1, id).setDepth(2);
    }
    this.add.image(TRAY_X, SHELF_Y, 'tray').setDepth(1);
    this.trayIcons = this.add.container(TRAY_X, SHELF_Y).setDepth(2);
    this.addButton(303, 'trash', () => this.night.clearTray());

    this.add.rectangle(0, 0, 320, 16, toNumber('black')).setOrigin(0).setDepth(2);
    this.moneyText = addText(this, 4, 7, '', 'yellow').setOrigin(0, 0.5).setDepth(3);
    this.clockText = addText(this, 160, 7, '').setDepth(3);
    this.hearts = Array.from({ length: LIVES }, (_, i) => this.add.image(226 + i * 13, 8, 'heart').setDepth(3));
  }

  override update(_time: number, deltaMs: number): void {
    this.night.update(deltaMs);
    for (const event of this.night.events) {
      const x = SEAT_X[event.customer.seat]!;
      if (event.type === 'served') this.floatText(x, `+$${event.earned}`, 'yellow');
      if (event.type === 'lost') this.floatText(x, '-1 vida', 'red');
    }
    this.night.events.length = 0;
    this.syncHud();
    this.syncCustomers();
    this.syncStation();
    if (this.night.status !== 'playing') {
      const result: NightResult = { nightIndex: this.nightIndex, night: this.night };
      this.scene.start(this.night.status === 'won' ? 'NightSummary' : 'GameOver', result);
    }
  }

  private addButton(x: number, texture: string, onClick: () => void): void {
    const button = this.add.image(x, SHELF_Y, texture).setDepth(1).setInteractive({ useHandCursor: true });
    button.on('pointerdown', () => {
      button.setTint(toNumber('lilac'));
      this.time.delayedCall(90, () => button.clearTint());
      onClick();
    });
  }

  private floatText(x: number, content: string, color: Color): void {
    const text = addText(this, x, 62, content, color).setDepth(3);
    this.tweens.add({ targets: text, y: 42, duration: 900, onComplete: () => text.destroy() });
  }

  private syncHud(): void {
    this.moneyText.setText(`$${this.night.money}/${this.night.config.goal}`);
    this.clockText.setText(`NOITE ${this.nightIndex + 1}  ${Math.ceil(this.night.remainingMs / 1000)}`);
    this.hearts.forEach((heart, i) => heart.setTexture(i < this.night.lives ? 'heart' : 'heartEmpty'));
  }

  private syncCustomers(): void {
    for (const customer of this.night.customers) {
      if (!this.views.has(customer.id)) {
        this.views.set(customer.id, new CustomerView(this, customer, () => this.night.deliver(customer)));
      }
    }
    for (const [id, view] of this.views) {
      if (this.night.customers.includes(view.customer)) view.update();
      else {
        view.destroy();
        this.views.delete(id);
      }
    }
  }

  private syncStation(): void {
    const { machine, tray } = this.night;
    this.machineCup.setVisible(machine.state !== 'idle').setAlpha(machine.state === 'ready' ? 1 : 0.4);
    this.brewBar.setVisible(machine.state === 'brewing').setScale(1 - machine.remainingMs / COFFEE_BREW_MS, 1);

    const ids = [tray.base, ...tray.extras].filter((id) => id !== null);
    if (ids.join() === this.trayIcons.list.map((icon) => icon.name).join()) return;
    this.trayIcons.removeAll(true);
    ids.forEach((id, i) => this.trayIcons.add(this.add.image((i - (ids.length - 1) / 2) * 16, 2, id).setName(id)));
  }
}

import Phaser from 'phaser';
import { toNumber, type Color } from '../art/palette';
import { LIVES, NIGHTS } from '../data/nights';
import { COFFEE_BREW_MS, type IngredientId } from '../data/recipes';
import { Night, type NightEvent } from '../logic/night';
import { recordNight } from '../logic/save';
import { nextStep, type TutorialStep } from '../logic/tutorial';
import { playSound, type SoundKey } from '../sounds';
import { loadSave, storeSave } from '../storage';
import { CustomerView, SEAT_X } from './CustomerView';
import type { NightResult } from './results';
import { addIconButton, addMuteButton, addText, addTextButton } from './ui';

const SHELF_Y = 146;
const MACHINE_X = 22;
const TRAY_X = 138;
const TRASH_X = 303;
const HINTS: Record<TutorialStep['action'], string> = {
  startCoffee: 'Veja o pedido no balão. Ligue a máquina!',
  waitCoffee: 'O café leva 2 segundos',
  takeCoffee: 'Café pronto! Pegue na máquina',
  add: 'Veja o pedido no balão e pegue o item',
  clearTray: 'Item errado? Esvazie na lixeira',
  deliver: 'Tudo certo! Clique no cliente',
};
const EVENT_SOUNDS: Record<NightEvent['type'], SoundKey> = {
  arrived: 'arrive',
  served: 'correct',
  wrongOrder: 'wrong',
  lost: 'wrong',
};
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
  private hint!: Phaser.GameObjects.BitmapText;
  private arrow!: Phaser.GameObjects.Image;
  private pauseMenu: Phaser.GameObjects.Container | null = null;
  private hearts: Phaser.GameObjects.Image[] = [];

  constructor() {
    super('Game');
  }

  create({ nightIndex }: { nightIndex: number }): void {
    this.nightIndex = nightIndex;
    this.night = new Night(NIGHTS[nightIndex]!);
    this.views.clear();
    this.pauseMenu = null;
    // Phaser keeps this flag across scene restarts, and the player may have quit while paused.
    this.time.paused = false;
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
    this.addButton(TRASH_X, 'trash', () => {
      this.night.clearTray();
      return true;
    });

    this.add.rectangle(0, 0, 320, 16, toNumber('black')).setOrigin(0).setDepth(2);
    this.moneyText = addText(this, 4, 7, '', 'yellow').setOrigin(0, 0.5).setDepth(3);
    this.clockText = addText(this, 160, 7, '').setDepth(3);
    this.hint = addText(this, 160, 119, '', 'yellow').setDepth(3);
    this.arrow = this.add.image(0, 0, 'arrow').setDepth(4);
    addMuteButton(this, 284, 7).setDepth(3);
    addIconButton(this, 306, 7, 'pause', () => this.pauseGame()).setDepth(3);
    this.hearts = Array.from({ length: LIVES }, (_, i) => this.add.image(226 + i * 13, 8, 'heart').setDepth(3));

    // Losing focus opens the pause menu: time never runs while the player is away.
    const pauseEvents = [Phaser.Core.Events.BLUR, Phaser.Core.Events.HIDDEN];
    for (const event of pauseEvents) this.game.events.on(event, this.pauseGame, this);
    this.scale.on(Phaser.Scale.Events.RESIZE, this.pauseIfPortrait, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Phaser.Scale.Events.RESIZE, this.pauseIfPortrait, this);
      for (const event of pauseEvents) this.game.events.off(event, this.pauseGame, this);
    });
  }

  override update(_time: number, deltaMs: number): void {
    if (this.pauseMenu) return;
    this.night.update(deltaMs);
    for (const event of this.night.events) {
      const x = SEAT_X[event.customer.seat]!;
      playSound(this, EVENT_SOUNDS[event.type]);
      if (event.type === 'lost') this.cameras.main.shake(150, 0.01);
      if (event.type === 'served') this.floatText(x, `+$${event.earned}`, 'yellow');
      if (event.type === 'lost') this.floatText(x, '-1 vida', 'red');
    }
    this.night.events.length = 0;
    this.syncHud();
    this.syncCustomers();
    this.syncStation();
    if (this.nightIndex === 0) this.syncTutorial();
    if (this.night.status !== 'playing') {
      const won = this.night.status === 'won';
      storeSave(recordNight(loadSave(), this.nightIndex, won, this.night.money));
      playSound(this, 'nightEnd');
      const result: NightResult = { nightIndex: this.nightIndex, night: this.night };
      this.scene.start(won ? 'NightSummary' : 'GameOver', result);
    }
  }

  private addButton(x: number, texture: string, onClick: () => boolean): void {
    const button = this.add.image(x, SHELF_Y, texture).setDepth(1).setInteractive({ useHandCursor: true });
    button.on('pointerdown', () => {
      button.setTint(toNumber('lilac'));
      this.time.delayedCall(90, () => button.clearTint());
      playSound(this, onClick() ? 'click' : 'wrong');
    });
  }

  /** Same condition as the "rotate your phone" notice in index.html, which covers the game. */
  private pauseIfPortrait(): void {
    if (window.matchMedia('(orientation: portrait) and (pointer: coarse)').matches) this.pauseGame();
  }

  /** Freezes everything that moves: the night (see update), tweens and scene timers. */
  private pauseGame(): void {
    if (this.pauseMenu) return;
    this.tweens.pauseAll();
    this.time.paused = true;
    const resume = () => {
      this.pauseMenu?.destroy();
      this.pauseMenu = null;
      this.tweens.resumeAll();
      this.time.paused = false;
    };
    // Full-screen and interactive, so clicks do not reach the game behind it.
    const curtain = this.add.rectangle(160, 90, 320, 180, toNumber('black')).setInteractive();
    this.pauseMenu = this.add
      .container(0, 0, [
        curtain,
        addText(this, 160, 45, 'Pausado', 'yellow', 2),
        addText(this, 160, 68, 'Os clientes esperam. Eles têm a eternidade.', 'lilac'),
        addTextButton(this, 160, 100, 'Continuar', resume),
        addTextButton(this, 160, 130, 'Sair para o menu', () => this.scene.start('Menu')),
      ])
      .setDepth(10);
  }

  /** Night 1: points at the next click until the first order is served. */
  private syncTutorial(): void {
    const step = this.night.servedCount === 0 ? nextStep(this.night) : null;
    this.hint.setText(step ? HINTS[step.action].toUpperCase() : '');
    this.arrow.setVisible(step !== null && step.action !== 'waitCoffee');
    if (!step) return;
    const bounce = Math.floor(this.night.remainingMs / 250) % 2 ? 2 : 0;
    if (step.action === 'deliver') this.arrow.setPosition(SEAT_X[step.customer.seat]!, 66 + bounce);
    else if (step.action === 'clearTray') this.arrow.setPosition(TRASH_X, 127 + bounce);
    else if ('ingredient' in step) {
      const x = SHELF.find(([id]) => id === step.ingredient)?.[1] ?? MACHINE_X;
      this.arrow.setPosition(x, 127 + bounce);
    }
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
    this.tweens.add({ targets: this.trayIcons, y: { from: SHELF_Y - 4, to: SHELF_Y }, duration: 100 });
    ids.forEach((id, i) => this.trayIcons.add(this.add.image((i - (ids.length - 1) / 2) * 16, 2, id).setName(id)));
  }
}

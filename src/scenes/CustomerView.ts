import Phaser from 'phaser';
import { ENTER_MS, LEAVE_MS } from '../data/customers';
import { toNumber } from '../art/palette';
import type { Customer } from '../logic/customer';
import { addText } from './ui';

export const SEAT_X = [64, 160, 256];
const CUSTOMER_Y = 86;
const BUBBLE_Y = 37;
const BAR_Y = 57;
const BAR_WIDTH = 30;

/** Draws one customer. Everything is derived from the customer's state, so pausing the logic pauses this too. */
export class CustomerView {
  private readonly sprite: Phaser.GameObjects.Image;
  private readonly bubble: Phaser.GameObjects.Container;
  private readonly icons: Phaser.GameObjects.Image[];
  private readonly forgotten: Phaser.GameObjects.BitmapText;
  private readonly bar: Phaser.GameObjects.Rectangle;
  private readonly barFrame: Phaser.GameObjects.Rectangle;
  private readonly seatX: number;

  constructor(
    scene: Phaser.Scene,
    readonly customer: Customer,
    onClick: () => void,
  ) {
    this.seatX = SEAT_X[customer.seat]!;
    this.sprite = scene.add.image(-20, CUSTOMER_Y, customer.kind);
    this.icons = [customer.order.base, ...customer.order.extras].map((id, i, all) =>
      scene.add.image((i - (all.length - 1) / 2) * 18, -3, id),
    );
    this.forgotten = addText(scene, 0, -4, '?', 'violet', 2);
    this.bubble = scene.add.container(this.seatX, BUBBLE_Y, [scene.add.image(0, 0, 'bubble'), ...this.icons, this.forgotten]).setDepth(2);
    this.barFrame = scene.add.rectangle(this.seatX - BAR_WIDTH / 2 - 1, BAR_Y - 1, BAR_WIDTH + 2, 5, toNumber('black')).setOrigin(0).setDepth(2);
    this.bar = scene.add.rectangle(this.seatX - BAR_WIDTH / 2, BAR_Y, BAR_WIDTH, 3).setOrigin(0).setDepth(2);
    // The hit area covers customer and bubble: a comfortable target for a finger.
    this.sprite.setInteractive(new Phaser.Geom.Rectangle(-24, -48, 80, 82), Phaser.Geom.Rectangle.Contains);
    this.sprite.on('pointerdown', onClick);
  }

  update(): void {
    const { state, stateMs } = this.customer;
    let x = this.seatX;
    if (state === 'entering') x = Phaser.Math.Linear(-20, this.seatX, Math.min(1, stateMs / ENTER_MS));
    if (state === 'leaving') x = Phaser.Math.Linear(this.seatX, 340, Math.min(1, stateMs / LEAVE_MS));
    if (state === 'angry') x += Math.floor(stateMs / 60) % 2 ? 2 : -2;
    const walking = state === 'entering' || state === 'leaving';
    const bob = state === 'served' ? Math.abs(Math.sin(stateMs / 90)) * 5 : Math.abs(Math.sin(stateMs / (walking ? 90 : 500))) * 2;
    this.sprite.setPosition(Math.round(x), Math.round(CUSTOMER_Y - bob));
    const seated = state === 'waiting' || state === 'angry';
    this.bubble.setVisible(seated);
    for (const icon of this.icons) icon.setVisible(this.customer.isOrderVisible);
    this.forgotten.setVisible(!this.customer.isOrderVisible);
    this.barFrame.setVisible(seated);
    const ratio = this.customer.patienceRatio;
    this.bar
      .setVisible(seated)
      .setSize(Math.ceil(BAR_WIDTH * ratio), 3)
      .setFillStyle(toNumber(ratio > 0.5 ? 'green' : ratio > 0.25 ? 'yellow' : 'red'));
  }

  destroy(): void {
    this.sprite.destroy();
    this.bubble.destroy();
    this.bar.destroy();
    this.barFrame.destroy();
  }
}

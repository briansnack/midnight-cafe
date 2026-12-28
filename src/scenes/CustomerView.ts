import Phaser from 'phaser';
import { ENTER_MS, LEAVE_MS } from '../data/customers';
import type { Customer } from '../logic/customer';

const SEAT_X = [64, 160, 256];
const CUSTOMER_Y = 86;
const BUBBLE_Y = 37;

/** Draws one customer. Everything is derived from the customer's state, so pausing the logic pauses this too. */
export class CustomerView {
  private readonly sprite: Phaser.GameObjects.Image;
  private readonly bubble: Phaser.GameObjects.Container;
  private readonly seatX: number;

  constructor(
    scene: Phaser.Scene,
    readonly customer: Customer,
    onClick: () => void,
  ) {
    this.seatX = SEAT_X[customer.seat]!;
    this.sprite = scene.add.image(-20, CUSTOMER_Y, customer.kind);
    const icons = [customer.order.base, ...customer.order.extras].map((id, i, all) =>
      scene.add.image((i - (all.length - 1) / 2) * 18, -3, id),
    );
    this.bubble = scene.add.container(this.seatX, BUBBLE_Y, [scene.add.image(0, 0, 'bubble'), ...icons]).setDepth(2);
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
    this.bubble.setVisible(state === 'waiting' || state === 'angry');
  }

  destroy(): void {
    this.sprite.destroy();
    this.bubble.destroy();
  }
}

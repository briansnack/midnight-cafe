import type { Color } from './palette';

/** Tiny pixel canvas: whole pixels only, so shapes are never anti-aliased. */
export class Painter {
  readonly pixels: (Color | null)[];

  constructor(readonly width: number, readonly height: number) {
    this.pixels = new Array<Color | null>(width * height).fill(null);
  }

  get(x: number, y: number): Color | null {
    return x < 0 || y < 0 || x >= this.width || y >= this.height ? null : this.pixels[y * this.width + x]!;
  }

  rect(x: number, y: number, w: number, h: number, color: Color | null): this {
    for (let py = Math.max(0, y); py < Math.min(this.height, y + h); py++) {
      for (let px = Math.max(0, x); px < Math.min(this.width, x + w); px++) this.pixels[py * this.width + px] = color;
    }
    return this;
  }

  /** Same rectangle on both sides of the vertical axis. */
  mirror(x: number, y: number, w: number, h: number, color: Color | null): this {
    return this.rect(x, y, w, h, color).rect(this.width - x - w, y, w, h, color);
  }

  ellipse(cx: number, cy: number, rx: number, ry: number, color: Color | null): this {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) {
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) this.rect(x, y, 1, 1, color);
      }
    }
    return this;
  }

  /** Paints every empty pixel that touches a filled one. */
  outline(color: Color): this {
    const edge: [number, number][] = [];
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const touches = this.get(x - 1, y) || this.get(x + 1, y) || this.get(x, y - 1) || this.get(x, y + 1);
        if (!this.get(x, y) && touches) edge.push([x, y]);
      }
    }
    for (const [x, y] of edge) this.rect(x, y, 1, 1, color);
    return this;
  }
}

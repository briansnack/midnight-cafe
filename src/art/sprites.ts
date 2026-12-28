import { Painter } from './painter';

const ghost = () => {
  const p = new Painter(32, 32).ellipse(16, 13, 10, 11, 'white').rect(6, 13, 20, 16, 'white');
  p.rect(22, 11, 4, 18, 'lilac').rect(20, 8, 4, 3, 'white').mirror(3, 18, 3, 4, 'white');
  p.mirror(9, 26, 3, 3, null).rect(15, 26, 2, 3, null);
  p.mirror(11, 11, 3, 5, 'black').mirror(11, 11, 1, 2, 'cyan').mirror(8, 17, 3, 2, 'red').rect(15, 18, 2, 3, 'black');
  return p.outline('black');
};

const mug = (body: 'white' | 'red', drink: 'brown' | 'rust') =>
  new Painter(16, 16).rect(2, 6, 9, 8, body).rect(3, 5, 7, 2, drink).rect(11, 7, 3, 1, body).rect(13, 8, 1, 3, body).rect(11, 11, 3, 1, body).rect(3, 13, 7, 1, 'lilac');

const coffee = () => mug('white', 'brown').rect(4, 1, 1, 2, 'lilac').rect(5, 2, 1, 2, 'lilac').rect(8, 0, 1, 2, 'lilac').rect(7, 1, 1, 3, 'lilac').rect(5, 9, 3, 2, 'brown').outline('black');

const tea = () => {
  const p = new Painter(16, 16).ellipse(7, 8, 6, 6, 'green').rect(0, 0, 16, 7, null).rect(1, 7, 12, 1, 'orange');
  return p.rect(13, 8, 2, 1, 'green').rect(14, 9, 1, 2, 'green').rect(12, 11, 2, 1, 'green').rect(3, 14, 8, 1, 'white').rect(9, 3, 1, 5, 'white').rect(8, 1, 4, 3, 'yellow').outline('black');
};

const cocoa = () => mug('red', 'rust').rect(3, 3, 3, 3, 'white').rect(7, 4, 3, 2, 'white').rect(4, 9, 2, 1, 'white').rect(4, 10, 3, 1, 'white').rect(5, 11, 1, 1, 'white').outline('black');

const milk = () =>
  new Painter(16, 16).rect(4, 5, 8, 10, 'white').rect(5, 3, 6, 2, 'cyan').rect(6, 1, 4, 2, 'white').rect(4, 9, 8, 4, 'blue').rect(10, 5, 2, 4, 'lilac').ellipse(8, 11, 1.6, 1.6, 'white').outline('black');

const cinnamon = () => {
  const p = new Painter(16, 16);
  for (let i = 0; i < 10; i++) p.rect(2 + i, 11 - i, 3, 3, i % 3 === 2 ? 'brown' : 'rust');
  for (let i = 0; i < 9; i++) p.rect(4 + i, 4 + i, 2, 2, 'orange');
  return p.outline('black');
};

const whipped = () =>
  new Painter(16, 16).ellipse(8, 12, 6.5, 2.5, 'white').ellipse(8, 9, 5, 2.5, 'white').ellipse(8, 6, 3.4, 2, 'white').rect(7, 2, 2, 3, 'white').rect(5, 10, 7, 1, 'lilac').rect(6, 7, 5, 1, 'lilac').rect(4, 13, 9, 1, 'lilac').rect(9, 1, 1, 1, 'white').outline('black');

const stardust = () => {
  const p = new Painter(16, 16).rect(7, 1, 2, 14, 'yellow').rect(1, 6, 14, 2, 'yellow').rect(5, 4, 6, 7, 'yellow').rect(3, 6, 10, 3, 'yellow');
  return p.rect(4, 11, 2, 2, 'yellow').rect(10, 11, 2, 2, 'yellow').rect(7, 11, 2, 4, null).rect(7, 5, 2, 3, 'white').rect(1, 1, 2, 2, 'cyan').rect(13, 13, 2, 2, 'cyan').outline('black');
};

const machine = () => {
  const p = new Painter(36, 44).rect(1, 1, 34, 42, 'lavender').rect(1, 1, 34, 3, 'lilac').rect(4, 7, 28, 9, 'purple');
  p.rect(7, 9, 4, 4, 'red').rect(14, 9, 14, 2, 'cyan').rect(14, 12, 9, 1, 'blue');
  return p.rect(5, 18, 26, 20, 'indigo').rect(14, 18, 8, 3, 'lilac').rect(17, 21, 2, 2, 'lilac').rect(3, 38, 30, 3, 'violet').outline('black');
};

const tray = () => new Painter(56, 44).ellipse(28, 30, 27, 11, 'rust').ellipse(28, 28, 27, 11, 'orange').ellipse(28, 28, 23, 8, 'rust').outline('black');

const button = () => new Painter(28, 32).rect(1, 1, 26, 30, 'violet').rect(1, 1, 26, 1, 'lavender').rect(3, 24, 22, 4, 'brown').rect(3, 24, 22, 1, 'rust').outline('black');

const trash = () => {
  const p = new Painter(28, 32).rect(5, 9, 18, 20, 'blue').rect(3, 6, 22, 4, 'cyan').rect(11, 3, 6, 3, 'cyan');
  return p.rect(8, 13, 2, 13, 'navy').rect(13, 13, 2, 13, 'navy').rect(18, 13, 2, 13, 'navy').outline('black');
};

const bubble = () => {
  const p = new Painter(62, 27).rect(2, 1, 58, 20, 'white').rect(1, 2, 60, 18, 'white').rect(28, 21, 6, 1, 'white').rect(29, 22, 4, 1, 'white').rect(30, 23, 2, 2, 'white');
  return p.rect(2, 19, 58, 1, 'lilac').outline('black');
};

const heartShape = (color: 'red' | 'violet') =>
  new Painter(11, 10).mirror(2, 1, 3, 2, color).rect(1, 2, 9, 3, color).rect(2, 5, 7, 1, color).rect(3, 6, 5, 1, color).rect(4, 7, 3, 1, color).rect(5, 8, 1, 1, color);
const heart = () => heartShape('red').rect(3, 3, 1, 1, 'white').outline('black');
const heartEmpty = () => heartShape('violet').outline('black');

const cafe = () => {
  const p = new Painter(320, 180).rect(0, 0, 320, 180, 'purple');
  // Night outside the window.
  p.rect(20, 18, 280, 62, 'brown').rect(23, 21, 274, 56, 'indigo');
  for (let i = 0; i < 46; i++) p.rect(24 + ((i * 97) % 270), 22 + ((i * 53) % 34), 1, 1, i % 4 === 0 ? 'yellow' : 'lilac');
  p.ellipse(268, 36, 10, 10, 'yellow').ellipse(272, 33, 9, 9, 'indigo');
  for (let i = 0; i < 14; i++) {
    const height = 10 + ((i * 7) % 17);
    p.rect(23 + i * 20, 77 - height, 17, height, 'black');
    p.rect(26 + i * 20, 80 - height, 2, 2, i % 3 === 0 ? 'orange' : 'navy').rect(33 + i * 20, 84 - height, 2, 2, i % 4 === 1 ? 'yellow' : 'navy');
  }
  p.rect(110, 21, 3, 56, 'brown').rect(207, 21, 3, 56, 'brown');
  // Wood panelling, then warm lamps between the seats.
  p.rect(0, 84, 320, 20, 'violet').rect(0, 84, 320, 1, 'lavender');
  for (let x = 10; x < 320; x += 20) p.rect(x, 86, 1, 18, 'purple');
  for (const x of [111, 208]) p.rect(x, 0, 1, 24, 'black').rect(x - 5, 24, 11, 3, 'rust').rect(x - 7, 27, 15, 2, 'orange').rect(x - 4, 29, 9, 3, 'yellow').rect(x - 2, 32, 5, 1, 'white');
  return p;
};

/** Drawn above the customers so that they stand behind it. */
const counter = () => {
  const p = new Painter(320, 80).rect(0, 0, 320, 80, 'indigo').rect(0, 0, 320, 9, 'rust').rect(0, 0, 320, 2, 'orange').rect(0, 9, 320, 3, 'brown');
  for (let x = 0; x < 320; x += 32) p.rect(x, 12, 1, 68, 'black');
  return p.rect(0, 72, 320, 8, 'brown').rect(0, 72, 320, 1, 'rust');
};

/** Texture key -> placeholder. A PNG named after the key in src/assets/sprites replaces it. */
export const SPRITES = {
  ghost,
  coffee,
  tea,
  cocoa,
  milk,
  cinnamon,
  whipped,
  stardust,
  machine,
  tray,
  button,
  trash,
  bubble,
  heart,
  heartEmpty,
  cafe,
  counter,
};

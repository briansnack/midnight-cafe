import { Painter } from './painter';

const ghost = () => {
  const p = new Painter(32, 32).ellipse(16, 13, 10, 11, 'white').rect(6, 13, 20, 16, 'white');
  p.rect(22, 11, 4, 18, 'lilac').rect(20, 8, 4, 3, 'white').mirror(3, 18, 3, 4, 'white');
  p.mirror(9, 26, 3, 3, null).rect(15, 26, 2, 3, null);
  p.mirror(11, 11, 3, 5, 'black').mirror(11, 11, 1, 2, 'cyan').mirror(8, 17, 3, 2, 'red').rect(15, 18, 2, 3, 'black');
  return p.outline('black');
};

const vampire = () => {
  const p = new Painter(32, 32);
  // Cape with a tall collar.
  for (let i = 0; i < 12; i++) p.mirror(3 + Math.max(0, 5 - i), 20 + i, 13, 1, 'navy');
  p.mirror(4, 12, 4, 10, 'navy').mirror(7, 15, 2, 8, 'red').rect(13, 22, 6, 10, 'white').rect(14, 23, 4, 2, 'red');
  p.ellipse(16, 13, 7, 9, 'lilac').rect(9, 5, 14, 5, 'black').mirror(9, 9, 2, 4, 'black').ellipse(16, 6, 7, 4, 'black').rect(15, 9, 2, 3, 'black');
  p.mirror(8, 13, 1, 3, 'lilac').mirror(11, 13, 3, 2, 'red').mirror(11, 12, 3, 1, 'black').rect(13, 18, 6, 1, 'black').mirror(13, 19, 1, 2, 'white');
  return p.outline('blue');
};

const cat = () => {
  const p = new Painter(32, 32);
  for (let i = 0; i < 7; i++) p.mirror(6, 1 + i, 1 + i, 1, 'orange');
  p.mirror(7, 4, 2, 4, 'red').ellipse(16, 13, 11, 8, 'orange').rect(15, 5, 2, 4, 'rust').mirror(11, 6, 2, 3, 'rust');
  p.mirror(9, 11, 4, 4, 'yellow').mirror(11, 11, 1, 4, 'black').ellipse(16, 17, 4, 3, 'white').rect(15, 15, 2, 1, 'red').rect(15, 17, 2, 1, 'black').mirror(3, 15, 4, 1, 'white').mirror(3, 17, 4, 1, 'white');
  p.mirror(5, 22, 11, 10, 'blue').mirror(4, 24, 1, 8, 'blue').rect(13, 21, 6, 11, 'white').mirror(12, 21, 2, 6, 'navy').rect(15, 22, 2, 8, 'red').rect(14, 22, 4, 2, 'red');
  return p.outline('black');
};

const alien = () => {
  const p = new Painter(32, 32).mirror(9, 2, 1, 5, 'green').mirror(8, 0, 3, 3, 'yellow');
  p.ellipse(16, 13, 13, 8, 'green').ellipse(16, 17, 7, 6, 'green').mirror(6, 11, 6, 5, 'black').mirror(8, 10, 5, 7, 'black').mirror(8, 11, 2, 2, 'cyan').rect(14, 20, 4, 1, 'black');
  p.rect(14, 23, 4, 2, 'green').rect(9, 25, 14, 7, 'lavender').mirror(7, 26, 2, 6, 'lavender').rect(13, 27, 6, 3, 'cyan');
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

/** Points down. */
const arrow = () => new Painter(13, 10).rect(5, 1, 3, 4, 'yellow').rect(2, 4, 9, 1, 'yellow').rect(3, 5, 7, 1, 'yellow').rect(4, 6, 5, 1, 'yellow').rect(5, 7, 3, 1, 'yellow').rect(6, 8, 1, 1, 'yellow').outline('black');

const pause = () => new Painter(14, 14).mirror(3, 2, 3, 10, 'lilac');
const speaker = () => new Painter(14, 14).rect(1, 5, 3, 4, 'lilac').rect(4, 4, 1, 6, 'lilac').rect(5, 3, 1, 8, 'lilac').rect(6, 2, 1, 10, 'lilac');
const soundOn = () => speaker().rect(8, 5, 1, 4, 'yellow').rect(10, 3, 1, 8, 'yellow').rect(12, 1, 1, 12, 'yellow');
const soundOff = () => {
  const p = speaker();
  for (let i = 0; i < 5; i++) p.rect(8 + i, 5 + i, 1, 1, 'red').rect(12 - i, 5 + i, 1, 1, 'red');
  return p;
};

const titlePanel = () => new Painter(320, 180).rect(66, 9, 188, 52, 'black').rect(67, 10, 186, 50, 'rust').rect(69, 12, 182, 46, 'black');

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
  vampire,
  cat,
  alien,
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
  arrow,
  pause,
  soundOn,
  soundOff,
  titlePanel,
  cafe,
  counter,
};

import { Painter } from './painter';

/** 5x7 glyphs, one hex byte per column, lowest bit on top. */
const GLYPHS: Record<string, string> = {
  A: '7E1111117E', B: '7F49494936', C: '3E41414122', D: '7F4141413E', E: '7F49494941', F: '7F09090901',
  G: '3E41415173', H: '7F0808087F', I: '00417F4100', J: '2040413F01', K: '7F08142241', L: '7F40404040',
  M: '7F021C027F', N: '7F0408107F', O: '3E4141413E', P: '7F09090906', Q: '3E4151215E', R: '7F09192946',
  S: '2649494932', T: '01017F0101', U: '3F4040403F', V: '1F2040201F', W: '3F4038403F', X: '6314081463',
  Y: '0304780403', Z: '6151494543', 0: '3E5149453E', 1: '00427F4000', 2: '7249494946', 3: '2141494D33',
  4: '1814127F10', 5: '2745454539', 6: '3C4A494931', 7: '4121110907', 8: '3649494936', 9: '464949291E',
  '!': '00005F0000', '?': '0201590906', '.': '0060600000', ',': '0080703000', ':': '0000140000',
  $: '242A7F2A12', '%': '2313086462', '+': '08083E0808', '-': '0808080808', '/': '2010080402',
  '(': '001C224100', ')': '0041221C00', '>': '0041221408', ' ': '0000000000',
};

const ACCENTS: Record<string, [number, number][]> = {
  '\u0301': [[3, 0], [2, 1]],
  '\u0300': [[1, 0], [2, 1]],
  '\u0302': [[2, 0], [1, 1], [3, 1]],
  '\u0303': [[1, 0], [4, 0], [0, 1], [2, 1], [3, 1]],
  '\u0327': [[2, 10], [1, 11]],
};

const ACCENTED = 'ÁÀÂÃÉÊÍÓÔÕÚÇ';
export const FONT_CHARS = Object.keys(GLYPHS).join('') + ACCENTED;
export const FONT_CELL = { width: 6, height: 12 };

/** All glyphs in one row, white, ready for Phaser's RetroFont. */
export function paintFont(): Painter {
  const p = new Painter(FONT_CHARS.length * FONT_CELL.width, FONT_CELL.height);
  [...FONT_CHARS].forEach((char, index) => {
    const [letter = ' ', accent] = [...char.normalize('NFD')];
    const left = index * FONT_CELL.width;
    const columns = GLYPHS[letter]!;
    for (let x = 0; x < 5; x++) {
      const bits = parseInt(columns.slice(x * 2, x * 2 + 2), 16);
      for (let y = 0; y < 8; y++) if (bits & (1 << y)) p.rect(left + x, y + 3, 1, 1, 'white');
    }
    for (const [x, y] of accent ? ACCENTS[accent]! : []) p.rect(left + x, y, 1, 1, 'white');
  });
  return p;
}

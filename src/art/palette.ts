/** The only 16 colors in the game. */
export const PALETTE = {
  black: '#0b0a1a',
  indigo: '#17143a',
  purple: '#2a2358',
  violet: '#43367d',
  lavender: '#6a55a8',
  lilac: '#a193d6',
  white: '#e6e3f5',
  navy: '#1f3a6b',
  blue: '#3f74b5',
  cyan: '#8fd0e8',
  yellow: '#ffd166',
  orange: '#f29e4c',
  rust: '#a8553a',
  brown: '#5c3226',
  red: '#d8405e',
  green: '#7ac77b',
} as const;

export type Color = keyof typeof PALETTE;

export const toNumber = (color: Color): number => parseInt(PALETTE[color].slice(1), 16);

import { parseSave, type Save } from './logic/save';

const KEY = 'midnight-cafe';

// localStorage can throw, for example inside an iframe with third-party storage blocked.
// The game then still works, but progress lasts only until the page closes.
let fallback: string | null = null;

export function loadSave(): Save {
  try {
    return parseSave(localStorage.getItem(KEY) ?? fallback);
  } catch {
    return parseSave(fallback);
  }
}

export function storeSave(save: Save): void {
  fallback = JSON.stringify(save);
  try {
    localStorage.setItem(KEY, fallback);
  } catch {
    // Kept in memory only.
  }
}

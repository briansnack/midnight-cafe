import { describe, expect, it } from 'vitest';
import { parseSave, recordNight } from './save';

const NEW_GAME = { unlockedNight: 0, record: 0 };

describe('parseSave', () => {
  it('starts a new game when the save is missing or broken', () => {
    for (const text of [null, '', '{oops', 'null', '5', '{"unlockedNight":"3","record":-2}']) {
      expect(parseSave(text)).toEqual(NEW_GAME);
    }
  });

  it('reads a valid save and limits the night to the ones that exist', () => {
    expect(parseSave('{"unlockedNight":2,"record":80}')).toEqual({ unlockedNight: 2, record: 80 });
    expect(parseSave('{"unlockedNight":99,"record":80}').unlockedNight).toBe(4);
  });
});

describe('recordNight', () => {
  it('unlocks the next night only on a win', () => {
    expect(recordNight(NEW_GAME, 0, true, 60)).toEqual({ unlockedNight: 1, record: 60 });
    expect(recordNight(NEW_GAME, 0, false, 30)).toEqual({ unlockedNight: 0, record: 30 });
    expect(recordNight(NEW_GAME, 4, true, 60).unlockedNight).toBe(4);
  });

  it('never goes backwards', () => {
    const save = { unlockedNight: 3, record: 100 };
    expect(recordNight(save, 0, true, 60)).toEqual(save);
  });
});

import Phaser from 'phaser';

type Note = [frequency: number, startMs: number, durationMs: number];

/** Chiptune placeholders: each sound is a handful of notes. */
const SOUNDS = {
  arrive: { wave: 'triangle', notes: [[988, 0, 180], [784, 130, 320]] },
  click: { wave: 'square', notes: [[520, 0, 45]] },
  correct: { wave: 'square', notes: [[523, 0, 90], [659, 80, 90], [784, 160, 220]] },
  wrong: { wave: 'square', notes: [[196, 0, 140], [139, 130, 260]] },
  nightEnd: { wave: 'triangle', notes: [[784, 0, 200], [659, 180, 200], [523, 360, 200], [587, 540, 200], [523, 720, 600]] },
} satisfies Record<string, { wave: 'square' | 'triangle'; notes: Note[] }>;

export type SoundKey = keyof typeof SOUNDS;

/** Renders every sound once into Phaser's audio cache, so they play like any loaded file. */
export function createSounds(scene: Phaser.Scene): void {
  if (!(scene.sound instanceof Phaser.Sound.WebAudioSoundManager)) return;
  const { context } = scene.sound;
  for (const [key, { wave, notes }] of Object.entries(SOUNDS)) {
    const rate = context.sampleRate;
    const totalMs = Math.max(...notes.map(([, start, duration]) => start + duration));
    const buffer = context.createBuffer(1, Math.ceil((totalMs / 1000) * rate), rate);
    const samples = buffer.getChannelData(0);
    for (const [frequency, startMs, durationMs] of notes) {
      const first = Math.floor((startMs / 1000) * rate);
      const length = Math.floor((durationMs / 1000) * rate);
      for (let i = 0; i < length && first + i < samples.length; i++) {
        const phase = ((i / rate) * frequency) % 1;
        const value = wave === 'square' ? (phase < 0.5 ? 0.4 : -0.4) : 1 - 4 * Math.abs(phase - 0.5);
        samples[first + i]! += value * 0.25 * (1 - i / length);
      }
    }
    scene.cache.audio.add(key, buffer);
  }
}

export function playSound(scene: Phaser.Scene, key: SoundKey): void {
  if (scene.cache.audio.exists(key)) scene.sound.play(key);
}

// Phaser's own mute getter is stale until the browser unlocks audio on the first tap.
let muted = false;

export const isMuted = (): boolean => muted;

export function toggleMute(scene: Phaser.Scene): void {
  muted = !muted;
  scene.sound.mute = muted;
}

import { defineConfig } from 'vite';

export default defineConfig({
  // Relative URLs: itch.io serves the game from a subfolder.
  base: './',
  build: { chunkSizeWarningLimit: 2000 },
});

import { createSharedConfig } from '../../../tsdown-config.mjs';

export default createSharedConfig({
  entry: ['src/index.ts'],
  outDir: 'dist',
  banner: {
    js: "'use client';",
  },
});

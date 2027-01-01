import { createSharedConfig } from '../../../tsdown-config.mjs';

export default createSharedConfig({
  entry: ['src/index.ts'],
  outDir: 'dist',
  useClient: false,
  external: ['@internationalized/date'],
});

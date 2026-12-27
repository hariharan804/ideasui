import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig } from 'tsup';

function isClientPackage(cwd) {
  const normalized = cwd.replaceAll('\\', '/');

  return (
    normalized.includes('/packages/components/') ||
    normalized.endsWith('/packages/core/overlay') ||
    normalized.endsWith('/packages/core/react')
  );
}

/**
 * Preserves `'use client';` at the top of bundled ESM entrypoints even when
 * tsup's Rollup `treeshake: true` pass strips module-level directives.
 */
function ensureUseClientBanner(outDir, entry) {
  const entries = typeof entry === 'string' ? [entry] : entry;

  for (const file of entries) {
    const baseName = file.replace(/^src\//, '').replace(/\.(ts|tsx)$/, '');

    for (const ext of ['.mjs', '.js']) {
      const target = resolve(outDir, `${baseName}${ext}`);

      if (!existsSync(target)) {
        continue;
      }

      const content = readFileSync(target, 'utf8');

      if (!content.startsWith("'use client';") && !content.startsWith('"use client";')) {
        writeFileSync(target, `'use client';\n${content}`, 'utf8');
      }
    }
  }
}

/**
 * @param {import("tsup").Options & { useClient?: boolean }} options
 */
export function createSharedConfig({
  entry = 'src/index.ts',
  outDir = 'dist',
  isWatch = false,
  external = [],
  useClient,
  onSuccess,
  ...rest
}) {
  const shouldAddUseClient = useClient ?? isClientPackage(process.cwd());

  return defineConfig((options) => ({
    ...options,
    ...rest,
    entry: typeof entry === 'string' ? [entry] : entry,
    outDir,
    clean: !isWatch,
    dts: !isWatch,
    bundle: true,
    target: 'es2020',
    format: ['esm'],
    treeshake: true,
    splitting: true,
    skipNodeModulesBundle: true,
    sourcemap: isWatch,
    minify: !isWatch,
    external: ['react', 'react-dom', 'react/jsx-runtime', ...external],
    esbuildOptions(esbuildOptions) {
      esbuildOptions.jsx = 'automatic';
    },
    async onSuccess() {
      if (shouldAddUseClient) {
        ensureUseClientBanner(join(process.cwd(), outDir), entry);
      }

      if (typeof onSuccess === 'function') {
        await onSuccess();
      }
    },
  }));
}

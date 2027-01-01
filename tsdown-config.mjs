import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig } from 'tsdown';

function isClientPackage(cwd) {
  const normalized = cwd.replaceAll('\\', '/');

  return (
    normalized.includes('/packages/components/') ||
    normalized.endsWith('/packages/core/overlay') ||
    normalized.endsWith('/packages/core/react')
  );
}

/**
 * Ensures `'use client';` appears at the top of bundled ESM entrypoints even
 * if Rolldown's tree-shaking pass drops module-level directives.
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
 * @param {import('tsdown').UserConfig & { isWatch?: boolean; external?: (string | RegExp)[]; useClient?: boolean }} options
 */
export function createSharedConfig({
  entry = 'src/index.ts',
  outDir = 'dist',
  isWatch = false,
  external = [],
  deps,
  useClient,
  onSuccess,
  ...rest
}) {
  const shouldAddUseClient = useClient ?? isClientPackage(process.cwd());
  const normalizedEntry = typeof entry === 'string' ? [entry] : entry;

  return defineConfig((options) => {
    const watchMode = isWatch || Boolean(options.watch);
    const cliOnSuccess = options.onSuccess;
    const effectiveOnSuccess = onSuccess ?? cliOnSuccess;
    const hasCustomExternals = external.length > 0 || deps?.neverBundle !== undefined;

    return {
      ...rest,
      entry: normalizedEntry,
      outDir,
      clean: !watchMode,
      dts: options.dts ?? !watchMode,
      target: 'es2020',
      format: ['esm'],
      fixedExtension: false,
      treeshake: true,
      sourcemap: watchMode,
      minify: !watchMode,
      deps: {
        ...deps,
        neverBundle: hasCustomExternals
          ? [
              'react',
              'react-dom',
              'react/jsx-runtime',
              ...external,
              ...(Array.isArray(deps?.neverBundle) ? deps.neverBundle : []),
            ]
          : true,
      },
      inputOptions: {
        ...rest.inputOptions,
        onwarn(warning, defaultHandler) {
          if (warning.code === 'MODULE_LEVEL_DIRECTIVE') {
            return;
          }

          if (typeof rest.inputOptions?.onwarn === 'function') {
            rest.inputOptions.onwarn(warning, defaultHandler);
            return;
          }

          defaultHandler(warning);
        },
      },
      async onSuccess(config, signal) {
        if (shouldAddUseClient) {
          ensureUseClientBanner(join(process.cwd(), outDir), normalizedEntry);
        }

        if (typeof effectiveOnSuccess === 'string') {
          const { execSync } = await import('node:child_process');
          execSync(effectiveOnSuccess, { stdio: 'inherit' });
        } else if (typeof effectiveOnSuccess === 'function') {
          await effectiveOnSuccess(config, signal);
        }
      },
    };
  });
}

#!/usr/bin/env node
/**
 * Generates minimal, docs-focused npm README.md files for component packages
 * using the shared base URLs defined in `site.config.json`.
 *
 * Usage:
 *   node scripts/generate-readme.mjs accordion
 *   node scripts/generate-readme.mjs --all
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT_DIR = resolve(import.meta.dirname, '..');
const COMPONENTS_DIR = join(ROOT_DIR, 'packages', 'components');
const SITE_CONFIG = JSON.parse(readFileSync(join(ROOT_DIR, 'site.config.json'), 'utf8'));

function buildReadme(componentName, pkg) {
  const pkgName = pkg.name;
  const description = pkg.description || `${componentName} component for ${SITE_CONFIG.name}.`;
  const docsBase = SITE_CONFIG.docsBaseUrl.replace(/\/$/, '');
  const componentsBase = `${docsBase}${SITE_CONFIG.componentsDocsPath}`;
  const componentDocsUrl = `${componentsBase}/${componentName}`;
  const storybookUrl = `${SITE_CONFIG.storybookBaseUrl.replace(/\/$/, '')}/?path=/docs/components-${componentName}`;
  const licenseUrl = `${SITE_CONFIG.repositoryUrl.replace(/\/$/, '')}/blob/master/LICENSE`;
  const npmUrl = `https://www.npmjs.com/package/${pkgName}`;

  return `# ${pkgName}

${description}

[![npm version](https://img.shields.io/npm/v/${pkgName}.svg)](${npmUrl})
[![License](https://img.shields.io/npm/l/${pkgName}.svg)](${licenseUrl})

**[Read the full documentation, live demos & API reference →](${componentDocsUrl})**

## Install

\`\`\`bash
pnpm add ${pkgName} @ideasui/theme
\`\`\`

## Documentation

For interactive examples, props, variants, accessibility notes, and standalone CSS usage, visit the official documentation:

- [Docs](${componentDocsUrl})
- [All Components](${componentsBase})
- [Storybook](${storybookUrl})

## License

MIT © [${SITE_CONFIG.name}](${docsBase})
`;
}

function generateForComponent(componentName) {
  const pkgDir = join(COMPONENTS_DIR, componentName);
  const pkgPath = join(pkgDir, 'package.json');

  if (!existsSync(pkgPath)) {
    console.error(`Skipping "${componentName}": package.json not found at ${pkgPath}`);

    return false;
  }

  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  const readmePath = join(pkgDir, 'README.md');

  writeFileSync(readmePath, buildReadme(componentName, pkg), 'utf8');
  console.log(`Generated ${readmePath}`);

  return true;
}

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: node scripts/generate-readme.mjs <component-name | --all>');
  process.exit(1);
}

const targets = args.includes('--all')
  ? readdirSync(COMPONENTS_DIR)
      .filter((entry) => statSync(join(COMPONENTS_DIR, entry)).isDirectory())
      .sort()
  : args;

let failed = 0;

for (const name of targets) {
  if (!generateForComponent(name)) {
    failed += 1;
  }
}

if (failed > 0) {
  process.exit(1);
}

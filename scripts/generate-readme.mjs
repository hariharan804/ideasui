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

function getStorybookLinks(componentName, pkgDir) {
  const storybookBase = SITE_CONFIG.storybookBaseUrl.replace(/\/$/, '');
  const storiesDir = join(pkgDir, 'stories');

  if (!existsSync(storiesDir)) {
    return [`- [Storybook](${storybookBase}/?path=/docs/components-${componentName}--docs)`];
  }

  const storyFiles = readdirSync(storiesDir)
    .filter((file) => /\.stories\.(js|jsx|ts|tsx|mdx)$/.test(file))
    .sort((a, b) => {
      const aPrimary = a.startsWith(`${componentName}.stories.`);
      const bPrimary = b.startsWith(`${componentName}.stories.`);
      if (aPrimary !== bPrimary) return aPrimary ? -1 : 1;
      return a.localeCompare(b);
    });

  const entries = [];

  for (const file of storyFiles) {
    const content = readFileSync(join(storiesDir, file), 'utf8');
    const metaBlock = content.match(/(?:const meta[^=]*=\s*\{|export default\s*\{)([\s\S]*?)^\};/m);
    const titleMatch = (metaBlock ? metaBlock[1] : content).match(/\btitle:\s*['"]([^'"]+)['"]/);

    if (!titleMatch) continue;

    const fullTitle = titleMatch[1];
    const shortName = fullTitle.split('/').pop() ?? componentName;
    const slug = fullTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    entries.push({ shortName, url: `${storybookBase}/?path=/docs/${slug}--docs` });
  }

  if (entries.length === 0) {
    return [`- [Storybook](${storybookBase}/?path=/docs/components-${componentName}--docs)`];
  }

  return entries.map((entry, index) =>
    index === 0 ? `- [Storybook](${entry.url})` : `- [${entry.shortName} Storybook](${entry.url})`,
  );
}

function formatSnapshotLabel(fileName) {
  return fileName
    .replace(/-chromium\.png$/, '')
    .split('-')
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
    .join(' ');
}

function getPreviewSection(componentName, pkgDir) {
  const snapshotsDir = join(pkgDir, '__tests__', 'snapshots');

  if (!existsSync(snapshotsDir)) {
    return '';
  }

  const chromiumFiles = readdirSync(snapshotsDir)
    .filter((file) => file.endsWith('-chromium.png'))
    .sort((a, b) => {
      const aDefault =
        a === `${componentName}-default-chromium.png` ||
        a === `${componentName}-basic-chromium.png`;
      const bDefault =
        b === `${componentName}-default-chromium.png` ||
        b === `${componentName}-basic-chromium.png`;

      if (aDefault !== bDefault) return aDefault ? -1 : 1;

      return a.localeCompare(b);
    });

  if (chromiumFiles.length === 0) {
    return '';
  }

  const repoSlug = SITE_CONFIG.repositoryUrl
    .replace(/\/$/, '')
    .replace(/^https?:\/\/github\.com\//, '');
  const rawBaseUrl = `https://raw.githubusercontent.com/${repoSlug}/master/packages/components/${componentName}/__tests__/snapshots`;
  const [primary, ...variants] = chromiumFiles;
  const lines = ['## Preview', '', `![${formatSnapshotLabel(primary)}](${rawBaseUrl}/${primary})`];

  if (variants.length > 0) {
    lines.push('', '### Variants', '');

    for (const file of variants) {
      lines.push(
        `**${formatSnapshotLabel(file)}**`,
        '',
        `![${formatSnapshotLabel(file)}](${rawBaseUrl}/${file})`,
        '',
      );
    }

    // Drop trailing blank line
    lines.pop();
  }

  return `\n${lines.join('\n')}\n`;
}

function buildReadme(componentName, pkg, pkgDir) {
  const pkgName = pkg.name;
  const description = pkg.description || `${componentName} component for ${SITE_CONFIG.name}.`;
  const docsBase = SITE_CONFIG.docsBaseUrl.replace(/\/$/, '');
  const componentsBase = `${docsBase}${SITE_CONFIG.componentsDocsPath}`;
  const componentDocsUrl = `${componentsBase}/${componentName}`;
  const storybookLinks = getStorybookLinks(componentName, pkgDir).join('\n');
  const previewSection = getPreviewSection(componentName, pkgDir);
  const licenseUrl = `${SITE_CONFIG.repositoryUrl.replace(/\/$/, '')}/blob/master/LICENSE`;
  const npmUrl = `https://www.npmjs.com/package/${pkgName}`;

  return `# ${pkgName}

${description}

[![npm version](https://img.shields.io/npm/v/${pkgName}.svg)](${npmUrl})
[![License](https://img.shields.io/npm/l/${pkgName}.svg)](${licenseUrl})

**[Read the full documentation, live demos & API reference →](${componentDocsUrl})**
${previewSection}
## Install

\`\`\`bash
pnpm add ${pkgName} @ideasui/theme
\`\`\`

## Documentation

For interactive examples, props, variants, accessibility notes, and standalone CSS usage, visit the official documentation:

- [Docs](${componentDocsUrl})
- [All Components](${componentsBase})
${storybookLinks}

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

  writeFileSync(readmePath, buildReadme(componentName, pkg, pkgDir), 'utf8');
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

/* eslint-disable no-console, @typescript-eslint/explicit-function-return-type, sonarjs/os-command, sonarjs/no-ignored-exceptions, unicorn/no-process-exit, unicorn/no-array-for-each, @typescript-eslint/no-unused-vars, unicorn/prefer-optional-catch-binding */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const rootDir = path.resolve(__dirname, '../../../..');
const componentsDir = path.join(rootDir, 'packages/components');
const recipesDir = path.join(rootDir, 'packages/core/theme/src/recipes');
const stylesDir = path.resolve(__dirname, '..');
const srcDir = path.join(stylesDir, 'src');
const distDir = path.join(stylesDir, 'dist');
const tempDir = path.join(stylesDir, '.temp-css');

const pkg = require('../package.json');

// Ensure directories exist
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}
if (!fs.existsSync(path.join(distDir, 'components'))) {
  fs.mkdirSync(path.join(distDir, 'components'), { recursive: true });
}
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

console.log('🚀 Starting CSS compilation...');

// Helper to compile CSS using tailwindcss CLI
function compile(inputPath, outputPath, minify = true) {
  const minifyFlag = minify ? '--minify' : '';
  const cmd = `tailwindcss -i "${inputPath}" -o "${outputPath}" ${minifyFlag}`;
  const rootBin = path.resolve(__dirname, '../../../../node_modules/.bin');
  const localBin = path.resolve(__dirname, '../node_modules/.bin');
  const env = {
    ...process.env,
    PATH: `${localBin}${path.delimiter}${rootBin}${path.delimiter}${process.env.PATH}`,
  };

  try {
    execSync(cmd, { cwd: rootDir, env, stdio: 'inherit' });

    // Prepend IdeasUI CSS header
    const filename = path.basename(outputPath);
    const header = `/*! IdeasUI CSS - ${filename} v${pkg.version} | MIT License | https://ideasui.com */\n /* Compiled by */`;
    const content = fs.readFileSync(outputPath, 'utf8');

    fs.writeFileSync(outputPath, header + content, 'utf8');
  } catch (error) {
    console.error(`❌ Failed to compile ${inputPath} -> ${outputPath}`);
    process.exit(1);
  }
}

// 1. Compile Base CSS (resets + theme variables only)
console.log('📦 Compiling base.css...');
compile(path.join(srcDir, 'base.css'), path.join(distDir, 'base.css'));

// 2. Auto-discover component CSS files from theme recipes
const recipeComponentCssImports = fs.existsSync(recipesDir)
  ? fs
      .readdirSync(recipesDir)
      .filter((file) => {
        const fullPath = path.join(recipesDir, file);

        return (
          fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, `${file}.css`))
        );
      })
      .map((component) => `@import "../../theme/src/recipes/${component}/${component}.css";`)
      .join('\n')
  : '';

// 3. Compile Styles CSS (all-in-one styles.css)
console.log('📦 Compiling styles.css (all-in-one)...');
const layoutSafelist = `/* Safelist dynamic spacing & sizing utility scales used by Box / Stack props */
@source inline("{p,px,py,pt,pr,pb,pl,m,mx,my,mt,mr,mb,ml,gap,gap-x,gap-y}-{0,px,0.5,1,1.5,2,2.5,3,3.5,4,5,6,7,8,9,10,11,12,14,16,20,24,28,32,36,40,44,48,52,56,60,64,72,80,96,auto}");
@source inline("{w,h,min-w,min-h,max-w,max-h}-{0,px,0.5,1,1.5,2,2.5,3,3.5,4,5,6,7,8,9,10,11,12,14,16,20,24,28,32,36,40,44,48,52,56,60,64,72,80,96,auto,full,screen,svh,lvh,dvh,min,max,fit,prose,1/2,1/3,2/3,1/4,3/4}");`;

const allInOneContent = `@import "tailwindcss/theme.css" layer(theme) source(none);
@import "tailwindcss/utilities.css" layer(utilities) source(none);
@import "../../theme/src/theme-config.css";

/* Automatically imported component CSS files */
${recipeComponentCssImports}

/* Scan component sources for tailwind utilities to compile */
@source "../../../components/*/src/**/*.{ts,tsx}";
@source "../../theme/src/recipes/**/*.ts";
${layoutSafelist}
`;

const allInOneInputPath = path.join(tempDir, 'styles.css');

fs.writeFileSync(allInOneInputPath, allInOneContent, 'utf8');
compile(allInOneInputPath, path.join(distDir, 'styles.css'));

// 4. Compile Component-wise CSS
const components = fs.readdirSync(componentsDir).filter((file) => {
  const fullPath = path.join(componentsDir, file);

  return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, 'package.json'));
});

console.log(`🧩 Found components: ${components.join(', ')}`);

components.forEach((component) => {
  console.log(`📦 Compiling component styles for: ${component}...`);

  const componentSafelist =
    component === 'box' || component === 'stack' || component === 'grid' || component === 'skeleton'
      ? layoutSafelist
      : '';
  const standardContent = `@import "tailwindcss/theme.css" layer(theme) source(none);
@import "tailwindcss/utilities.css" layer(utilities) source(none);
@import "../../theme/src/theme-config.css";
@import "../../theme/src/recipes/${component}/${component}.css";

/* Scan component source and its specific recipe files */
@source "../../../components/${component}/src/**/*.{ts,tsx}";
@source "../../theme/src/recipes/${component}/**/*.ts";
${componentSafelist}
`;

  const standardInputPath = path.join(tempDir, `${component}.css`);

  fs.writeFileSync(standardInputPath, standardContent, 'utf8');

  const standardOutputPath = path.join(distDir, 'components', `${component}.css`);

  compile(standardInputPath, standardOutputPath);
});

// Clean up temp directory
console.log('🧹 Cleaning up temporary files...');
fs.rmSync(tempDir, { recursive: true, force: true });

console.log('✅ CSS compilation complete!');

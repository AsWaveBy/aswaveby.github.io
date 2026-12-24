import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { routes } from '../src/site.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const errorPages = ['404.html', 'zh/404/index.html'];
const generated = [
  ...routes.map(({ path }) => path.slice(1) + 'index.html'),
  ...errorPages,
  'sitemap.xml',
];
const resources = [
  'robots.txt',
  'favicon.ico',
  'favicon-96x96.png',
  'favicon-192x192.png',
  'favicon-512x512.png',
  'apple-touch-icon.png',
  'assets/Aswaveby-icon-color-1024px.png',
  'assets/Aswaveby-icon-color.svg',
  'assets/Aswaveby-logo-color.svg',
  'assets/Aswaveby-logo-white.svg',
  'assets/home-hero-swash-en.webp',
  'assets/home-hero-swash-zh.webp',
  'assets/home-hero-tidesnip-en.webp',
  'assets/home-hero-tidesnip-zh.webp',
  'assets/home-share-en.png',
  'assets/home-share-zh.png',
  'assets/fonts/Figtree-OFL.txt',
  'assets/fonts/figtree-latin-wght-normal.woff2',
  'assets/fonts/Instrument-Serif-OFL.txt',
  'assets/fonts/instrument-serif-latin-italic.woff2',
  'assets/fonts/JetBrains-Mono-OFL.txt',
  'assets/fonts/jetbrains-mono-latin-wght-normal.woff2',
  'assets/swash/LICENSE.txt',
  'assets/swash/demo-mobile.webp',
  'assets/swash/demo-mobile.png',
  'assets/swash/demo-mobile-en.webp',
  'assets/swash/demo-mobile-en.png',
  'assets/swash/demo-practice.webp',
  'assets/swash/demo-practice.png',
  'assets/swash/demo-practice-en.webp',
  'assets/swash/demo-practice-en.png',
  'assets/swash/demo-review.webp',
  'assets/swash/demo-review.png',
  'assets/swash/demo-review-en.webp',
  'assets/swash/demo-review-en.png',
  'assets/swash/review.png',
  'assets/swash/review-en.png',
  'assets/swash/share-en.png',
  'assets/swash/share-zh.png',
  'assets/swash/suggestion.png',
  'assets/swash/suggestion-en.png',
  'assets/tidesnip/demo.webp',
  'assets/tidesnip/demo-en.webp',
  'assets/tidesnip/result.png',
  'assets/tidesnip/result-en.png',
  'assets/tidesnip/share-en.png',
  'assets/tidesnip/share-zh.png',
  'assets/tidesnip/workspace.png',
  'assets/tidesnip/workspace-en.png',
  'assets/site.css',
];
const expected = new Set([...generated, ...resources]);

// Refuse links in both the file and its parent directories.
function checked(base, name, optional = false) {
  const file = resolve(base, name);
  if (!file.startsWith(resolve(base) + sep)) throw new Error('Invalid path: ' + name);
  for (let target = file; target !== resolve(root); target = dirname(target)) {
    const stat = lstatSync(target, { throwIfNoEntry: !optional });
    if (stat && (target === file ? !stat.isFile() : !stat.isDirectory())) {
      throw new Error('Unexpected file type: ' + target);
    }
  }
  return file;
}

function copy(from, to, files) {
  for (const name of files) {
    const target = checked(to, name, true);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(checked(from, name), target);
  }
}

function inspect(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, item.name);
    if (item.isDirectory()) inspect(file);
    else if (!item.isFile() || !expected.has(relative(dist, file).split(sep).join('/'))) {
      throw new Error('Unexpected build output: ' + file);
    }
  }
}

for (const name of generated) checked(dist, name);
inspect(dist);
if (process.argv.includes('--pages')) {
  for (const name of expected) checked(dist, name);
  // A missing destination is fine. Never overwrite local edits or unknown files.
  for (const name of generated) {
    const target = checked(root, name, true);
    if (!existsSync(target)) continue;
    const current = readFileSync(target);
    if (current.equals(readFileSync(join(dist, name)))) continue;
    const committed = execFileSync('git', ['show', 'HEAD:' + name], { cwd: root });
    if (!committed.equals(current)) throw new Error('Review local changes first: ' + name);
  }
  copy(dist, root, generated);
} else {
  copy(root, dist, resources);
}
console.log(`${routes.length} pages, ${errorPages.length} error pages, sitemap and ${resources.length} static files verified in dist.`);

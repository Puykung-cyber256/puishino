// Copies the static site (including the built assets/css/styles.css) into dist/ for Vercel.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const OUT = 'dist';
// Brand reference images not used by the page stay out of the deploy.
const SKIP = new Set(['hero-reference.jpg', 'business-card.jpg', 'poster.jpg', 'puishino-logo.jpg']);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('index.html', `${OUT}/index.html`);
cpSync('assets', `${OUT}/assets`, {
  recursive: true,
  filter: (src) => !SKIP.has(src.split(/[\\/]/).pop()),
});
console.log('Copied site files to dist/');

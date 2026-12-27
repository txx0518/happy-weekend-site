// Generates the 12 themed SVG images used by the homepage wish click-popup.
// Usage: node tools/gen-wish-images.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets', 'img', 'wish');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const THEMES = [
  { slug: 'relax', e: '🛋️', lines: ['Time to relax.'], bg: ['#6a8fc7', '#3f5f96'] },
  { slug: 'food', e: '🍕', lines: ['Good food,', 'good company.'], bg: ['#e08a3c', '#a05a1c'] },
  { slug: 'friends', e: '👫', lines: ['Good friends,', 'good times.'], bg: ['#e066a0', '#9a4a8a'] },
  { slug: 'family', e: '👨‍👩‍👧‍👦', lines: ['Family weekend.'], bg: ['#e0784a', '#a0452a'] },
  { slug: 'work', e: '💼', lines: ['Enjoy your', 'time off.'], bg: ['#4a6fa5', '#2b4670'] },
  { slug: 'morning', e: '🌅', lines: ['Good morning,', 'happy weekend.'], bg: ['#ff9a5a', '#e9543d'] },
  { slug: 'friday', e: '🎉', lines: ['Happy Friday!'], bg: ['#7b5ea7', '#4d3a70'] },
  { slug: 'sunday', e: '🌤️', lines: ['Happy Sunday!'], bg: ['#4a9fd9', '#2c6fa8'] },
  { slug: 'fall', e: '🍂', lines: ['Happy fall', 'weekend.'], bg: ['#d97a2b', '#8f4a1c'] },
  { slug: 'blessing', e: '🙏', lines: ['Blessings for a', 'happy weekend.'], bg: ['#3a9a8f', '#1d6d66'] },
  { slug: 'reply', e: '💬', lines: ['Thanks, you too!'], bg: ['#4a9f8a', '#2c6c5d'] },
  { slug: 'weekend', e: '🎊', lines: ['Happy Weekend!'], bg: ['#5d6fd6', '#2f3b96'] },
];

function svg(t) {
  const { e, lines, bg } = t;
  const n = lines.length;
  const fs = n === 1 ? 56 : 42;
  const lh = Math.round(fs * 1.25);
  const startY = Math.round(396 - ((n - 1) * lh) / 2);
  const label = lines.join(' ');
  const head = lines
    .map(
      (ln, i) =>
        `  <text x="400" y="${startY + i * lh}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#ffffff" font-family="'Segoe UI', Arial, sans-serif">${esc(ln)}</text>`
    )
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img" aria-label="${escAttr(label)}">
  <title>${esc(label)}</title>
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bg[0]}"/>
      <stop offset="1" stop-color="${bg[1]}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g)"/>
  <circle cx="640" cy="90" r="170" fill="#ffffff" opacity="0.14"/>
  <circle cx="100" cy="540" r="190" fill="#ffffff" opacity="0.10"/>
  <circle cx="700" cy="520" r="70" fill="#ffffff" opacity="0.08"/>
  <text x="400" y="258" text-anchor="middle" font-size="128" font-family="'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif">${e}</text>
${head}
</svg>
`;
}

fs.mkdirSync(OUT, { recursive: true });
for (const t of THEMES) {
  fs.writeFileSync(path.join(OUT, t.slug + '.svg'), svg(t), 'utf8');
}
console.log('wish theme SVGs written:', THEMES.length, '->', OUT);

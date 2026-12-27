// Generates original SVG illustrations (static + animated) for the Happy Weekend site
// and replaces the "<ul class="ideas">" text lists in images / gif / meme pages with
// real <figure><img> galleries.
//
// Usage: node tools/gen-galleries.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG_DIR = path.join(ROOT, 'assets', 'img');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const GROUPS = {
  'happy-weekend-images/index.html': [
    {
      slug: 'images/beautiful',
      items: [
        { e: '🌅', lines: ['Happy Weekend'], bg: ['#ff9a5a', '#e9543d'] },
        { e: '☕', lines: ['Happy Weekend'], bg: ['#e8a87c', '#c06c3e'] },
        { e: '🌸', lines: ['Happy Weekend'], bg: ['#e676a8', '#8e6bc9'] },
        { e: '🏖️', lines: ['Happy Weekend'], bg: ['#2bb8a3', '#185a9d'] },
        { e: '🌄', lines: ['Happy Weekend'], bg: ['#6aa7e8', '#3b6fb5'] },
        { e: '🍵', lines: ['Slow morning,', 'happy weekend'], bg: ['#4aa8c9', '#3c6fd1'] },
        { e: '📚', lines: ['Slow down.', "It's the weekend."], bg: ['#d88c6a', '#a8674f'] },
        { e: '🌞', lines: ['Happy weekend,', 'friend.'], bg: ['#9070d8', '#5f7fd0'] },
      ],
    },
    {
      slug: 'images/quotes',
      items: [
        { e: '🌙', lines: ['Rest is not lazy —', "it's how you get ready", 'for Monday.'], bg: ['#434371', '#2b2b52'] },
        { e: '🌼', lines: ['Weekends are for the', 'little things that', 'make life big.'], bg: ['#e08a5b', '#b4542e'] },
        { e: '🏖️', lines: ['Take a break.', 'The world can wait', 'until Monday.'], bg: ['#3a9a8f', '#1d6d66'] },
        { e: '🌴', lines: ['Good things come', 'to those who relax.'], bg: ['#4b8b3b', '#2d5f24'] },
        { e: '☕', lines: ['A slow morning is', 'a small gift you', 'give yourself.'], bg: ['#8a6a45', '#5b4230'] },
        { e: '🌻', lines: ['Make today a', 'happy weekend.'], bg: ['#e0a92e', '#b07a18'] },
        { e: '🛋️', lines: ['This weekend I will do', 'nothing, and I will', 'start right now.'], bg: ['#7b5ea7', '#4d3a70'] },
        { e: '🌊', lines: ['Time slows down when', 'you enjoy the weekend.'], bg: ['#2f7fa8', '#1d5573'] },
      ],
    },
    {
      slug: 'images/funny',
      items: [
        { e: '😴', lines: ['Do not disturb', 'until Monday.'], bg: ['#6c7bd9', '#3d4a9e'] },
        { e: '🐶', lines: ['Weekend mode: on.'], bg: ['#e2a23b', '#b6781c'] },
        { e: '☕', lines: ['Running on caffeine', 'and weekend vibes.'], bg: ['#8b5e3c', '#5d3b23'] },
        { e: '📵', lines: ['Gone fishing.', 'See you Monday.'], bg: ['#4a7fb5', '#2c5580'] },
        { e: '🥞', lines: ["Weekend calories", "don't count."], bg: ['#d99a3c', '#a86f1f'] },
        { e: '🛋️', lines: ['My weekend plans.'], bg: ['#b06ab3', '#6f3d9e'] },
        { e: '🩴', lines: ['Two days of freedom —', "let's dance."], bg: ['#3e9b8c', '#256c62'] },
        { e: '🦥', lines: ['On weekend time.'], bg: ['#8a7f6d', '#5b5348'] },
      ],
    },
  ],

  'happy-weekend-gif/index.html': [
    {
      slug: 'gif/funny',
      items: [
        { e: '☕', lines: ['Happy weekend!'], bg: ['#a0673f', '#6a3d22'], a: 'bounce' },
        { e: '⏰', lines: ['Weekend mode'], bg: ['#e0a92e', '#b07a18'], a: 'wiggle' },
        { e: '🐱', lines: ['Weekend mode: on.'], bg: ['#6c7bd9', '#3d4a9e'], a: 'pulse' },
        { e: '🐶', lines: ['Happy weekend!'], bg: ['#e2a23b', '#b6781c'], a: 'wiggle' },
        { e: '🌞', lines: ['Happy weekend!'], bg: ['#ff9a5a', '#e9543d'], a: 'rise' },
        { e: '🎈', lines: ['Happy weekend'], bg: ['#e066a0', '#9a4a8a'], a: 'float' },
        { e: '🎉', lines: ['Happy weekend!'], bg: ['#7b5ea7', '#4d3a70'], a: 'pulse' },
        { e: '🙌', lines: ['Happy weekend!'], bg: ['#3e9b8c', '#256c62'], a: 'bounce' },
        { e: '🥞', lines: ['Happy weekend!'], bg: ['#d99a3c', '#a86f1f'], a: 'spin' },
        { e: '🕶️', lines: ['Happy weekend!'], bg: ['#6d6d7a', '#3f3f49'], a: 'slide' },
      ],
    },
    {
      slug: 'gif/goodmorning',
      items: [
        { e: '🌅', lines: ['Good morning and', 'happy weekend.'], bg: ['#ff9a5a', '#e9543d'], a: 'rise' },
        { e: '⏰', lines: ['Good morning,', 'weekend!'], bg: ['#f2b04a', '#c47b16'], a: 'wiggle' },
        { e: '😴', lines: ['Good morning —', "it's the weekend."], bg: ['#7c8cd9', '#3d4a9e'], a: 'pulse' },
        { e: '☕', lines: ['Good morning,', 'happy weekend!'], bg: ['#a0673f', '#6a3d22'], a: 'bounce' },
        { e: '🌸', lines: ['Good morning!', 'Happy weekend.'], bg: ['#e066a0', '#9a4a8a'], a: 'grow' },
      ],
    },
    {
      slug: 'gif/july4',
      items: [
        { e: '🎆', lines: ['Happy 4th of July', 'weekend!'], bg: ['#3a3d98', '#b22b3a'], a: 'pulse' },
        { e: '🇺🇸', lines: ['Happy weekend!'], bg: ['#2d4da8', '#a02334'], a: 'wiggle' },
        { e: '🎇', lines: ['Happy 4th of July'], bg: ['#3d44a0', '#bf3b2f'], a: 'pulse' },
        { e: '🍔', lines: ['Enjoy the long', 'weekend!'], bg: ['#d97a2b', '#a83a2b'], a: 'bounce' },
      ],
    },
    {
      slug: 'gif/halloween',
      items: [
        { e: '👻', lines: ['Happy Halloween', 'weekend!'], bg: ['#3c2a5e', '#16102b'], a: 'float' },
        { e: '🎃', lines: ['Happy weekend!'], bg: ['#d97706', '#7c2d12'], a: 'pulse' },
        { e: '🐈', lines: ['Have a spooky', 'weekend.'], bg: ['#2b2b3d', '#111122'], a: 'wiggle' },
        { e: '🧟', lines: ['Happy Halloween', 'weekend!'], bg: ['#5d4a7a', '#2c1e45'], a: 'bounce' },
      ],
    },
  ],

  'happy-weekend-meme/index.html': [
    {
      slug: 'meme/funny',
      items: [
        { e: '🏃', lines: ['Me at 4:59 p.m.', 'on Friday.'], bg: ['#5d6fd6', '#2f3b96'] },
        { e: '🐱', lines: ['Do not call. Do not text.', 'I am in weekend mode.'], bg: ['#6c7bd9', '#3d4a9e'] },
        { e: '🐶', lines: ['Weekend plans:', '100% complete.'], bg: ['#d99a3c', '#a86f1f'] },
        { e: '☕', lines: ['Weekend, here we go.'], bg: ['#8b5e3c', '#5d3b23'] },
        { e: '🙌', lines: ['Made it to Saturday!'], bg: ['#e0a92e', '#b07a18'] },
        { e: '📅', lines: ['Denied.'], bg: ['#d95f5f', '#8e2f2f'] },
        { e: '🥞', lines: ['All hail the', 'weekend breakfast.'], bg: ['#d98a3c', '#a05e1e'] },
        { e: '📱', lines: ['37 unread emails.', 'Reply on Monday.'], bg: ['#4a7fb5', '#2c5580'] },
        { e: '🐌', lines: ['My speed since Friday.'], bg: ['#8a7f6d', '#5b5348'] },
        { e: '🛏️', lines: ['Five more minutes.', 'Actually, ten.'], bg: ['#b06ab3', '#6f3d9e'] },
      ],
    },
    {
      slug: 'meme/work',
      items: [
        { e: '💻', lines: ['That is a problem', 'for Monday me.'], bg: ['#4a6fa5', '#2b4670'] },
        { e: '🪑', lines: ['Out of office?', 'I was never in.'], bg: ['#6b7a8f', '#3c4a5e'] },
        { e: '📧', lines: ['My weekend email policy:', 'I did not read it.'], bg: ['#c0504d', '#7a2e2c'] },
        { e: '🥱', lines: ['Monday me is a', 'completely different person.'], bg: ['#8a8f98', '#565b63'] },
        { e: '🌇', lines: ['Coworkers,', 'I am logging off.'], bg: ['#e08a3c', '#a05a1c'] },
        { e: '🛋️', lines: ['Any plans for the weekend?', 'Yes — resting.'], bg: ['#6c7bd9', '#3d4a9e'] },
        { e: '🪧', lines: ['Closed until Monday.'], bg: ['#8a7f6d', '#5b5348'] },
        { e: '☕', lines: ['Error 404:', 'weekend not found.'], bg: ['#a0673f', '#6a3d22'] },
      ],
    },
    {
      slug: 'meme/friends',
      items: [
        { e: '👫', lines: ['Our weekend plans,', 'every single time.'], bg: ['#e08a6a', '#a85a3a'] },
        { e: '⏰', lines: ["When your friend says", "'let's meet at 9 a.m.'"], bg: ['#e0a92e', '#b07a18'] },
        { e: '☀️', lines: ['Weekend forecast:', '100% chance of silliness.'], bg: ['#4a9fd9', '#2c6fa8'] },
        { e: '📱', lines: ["Texting 'happy weekend'", 'at 12:01 a.m.'], bg: ['#5d6fd6', '#2f3b96'] },
        { e: '💬', lines: ['The chat when someone', 'suggests weekend plans.'], bg: ['#4a9f8a', '#2c6c5d'] },
        { e: '🕶️', lines: ['Too cool for Monday.'], bg: ['#6d6d7a', '#3f3f49'] },
        { e: '👟', lines: ['Off duty for', 'the weekend.'], bg: ['#3e9b8c', '#256c62'] },
        { e: '🎟️', lines: ['Weekend plans: confirmed.'], bg: ['#b06ab3', '#6f3d9e'] },
      ],
    },
    {
      slug: 'meme/pictures',
      items: [
        { e: '😎', lines: ['Weekend mood:', 'activated.'], bg: ['#6d6d7a', '#3f3f49'] },
        { e: '🐕', lines: ['On happiness duty.'], bg: ['#d99a3c', '#a86f1f'] },
        { e: '🥞', lines: ['I am the plan.'], bg: ['#e0a92e', '#b07a18'] },
        { e: '🛏️', lines: ['Welcome to my', 'weekend headquarters.'], bg: ['#b06ab3', '#6f3d9e'] },
        { e: '🏖️', lines: ['Reserved for', 'the weekend.'], bg: ['#3e9b9a', '#256c6c'] },
      ],
    },
  ],
};

const SVG_CSS = `
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
@keyframes wiggle{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@keyframes rise{0%{transform:translateY(34px);opacity:.55}60%,100%{transform:translateY(0);opacity:1}}
@keyframes slide{0%{transform:translateY(-44px)}60%,100%{transform:translateY(0)}}
@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes grow{0%{transform:scale(.72)}60%,100%{transform:scale(1)}}
.anim{transform-box:fill-box;transform-origin:center}
.bounce{animation:bounce 1.4s ease-in-out infinite}
.wiggle{animation:wiggle 1.2s ease-in-out infinite}
.float{animation:float 1.8s ease-in-out infinite}
.pulse{animation:pulse 1.3s ease-in-out infinite}
.rise{animation:rise 2s ease-in-out infinite}
.slide{animation:slide 1.6s ease-in-out infinite}
.spin{animation:spin 2.2s linear infinite}
.grow{animation:grow 1.8s ease-in-out infinite}
`.trim();

function buildSvg(item, label) {
  const { e, lines, bg, a } = item;
  const n = lines.length;
  const fs = n === 1 ? 56 : n === 2 ? 42 : 34;
  const lh = Math.round(fs * 1.25);
  const startY = Math.round(396 - ((n - 1) * lh) / 2);
  const head = lines
    .map(
      (ln, i) =>
        `  <text x="400" y="${startY + i * lh}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#ffffff" font-family="'Segoe UI', Arial, sans-serif">${esc(ln)}</text>`
    )
    .join('\n');
  const emojiText = `<text x="400" y="258" text-anchor="middle" font-size="128" font-family="'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif">${e}</text>`;
  const emoji = a ? `  <g class="anim ${a}">${emojiText}</g>` : `  ${emojiText}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img" aria-label="${escAttr(label)}">
  <title>${esc(label)}</title>
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bg[0]}"/>
      <stop offset="1" stop-color="${bg[1]}"/>
    </linearGradient>
  </defs>
  <style>${SVG_CSS}</style>
  <rect width="800" height="600" fill="url(#g)"/>
  <circle cx="640" cy="90" r="170" fill="#ffffff" opacity="0.14"/>
  <circle cx="100" cy="540" r="190" fill="#ffffff" opacity="0.10"/>
  <circle cx="700" cy="520" r="70" fill="#ffffff" opacity="0.08"/>
${emoji}
${head}
</svg>
`;
}

let created = 0;
let mismatches = 0;

for (const [rel, groups] of Object.entries(GROUPS)) {
  const pagePath = path.join(ROOT, rel);
  const html = fs.readFileSync(pagePath, 'utf8');
  let gi = 0;

  const out = html.replace(/<ul class="ideas">\s*([\s\S]*?)\s*<\/ul>/g, (whole, inner) => {
    const group = groups[gi++];
    if (!group) return whole;
    const lis = [...inner.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1].trim());
    if (lis.length !== group.items.length) {
      mismatches++;
      console.warn(`[mismatch] ${rel} group ${gi}: list=${lis.length} items=${group.items.length}`);
    }
    const figures = [];
    for (let i = 0; i < lis.length; i++) {
      const item = group.items[i];
      if (!item) break;
      const num = String(i + 1).padStart(2, '0');
      const relFile = `${group.slug}-${num}.svg`;
      const absFile = path.join(IMG_DIR, relFile);
      fs.mkdirSync(path.dirname(absFile), { recursive: true });
      const alt = lis[i].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
      fs.writeFileSync(absFile, buildSvg(item, alt), 'utf8');
      created++;
      figures.push(
        `  <figure class="shot">\n    <img src="../assets/img/${relFile}" alt="${escAttr(alt)}" width="800" height="600" loading="lazy">\n    <figcaption>${lis[i]}</figcaption>\n  </figure>`
      );
    }
    return `<div class="gallery">\n${figures.join('\n')}\n</div>`;
  });

  if (gi !== groups.length) {
    mismatches++;
    console.warn(`[mismatch] ${rel}: found ${gi} lists but ${groups.length} groups`);
  }
  fs.writeFileSync(pagePath, out, 'utf8');
  console.log(`${rel}: processed ${gi} lists`);
}

console.log(`\nSVG files created: ${created} | mismatches: ${mismatches}`);

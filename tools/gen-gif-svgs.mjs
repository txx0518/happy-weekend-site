// Animated SVG scenes for the GIF page (replaces the emoji-only templates).
// Usage: node tools/gen-gif-svgs.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets', 'img', 'gif');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const CSS = `
.anim{transform-box:fill-box;transform-origin:center}
.bounce{animation:bounce 1.3s ease-in-out infinite}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
.wiggle{animation:wiggle 1.1s ease-in-out infinite}
@keyframes wiggle{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
.float{animation:float 1.6s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
.pulse{animation:pulse 1.3s ease-in-out infinite}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
.grow{animation:grow 1.8s ease-in-out infinite}
@keyframes grow{0%{transform:scale(.62)}60%,100%{transform:scale(1.06)}}
.slide{animation:slide 1.6s ease-out infinite}
@keyframes slide{0%{transform:translateY(-80px);opacity:0}25%{opacity:1}70%,100%{transform:translateY(0);opacity:1}}
.flip{animation:flip 1.6s ease-in-out infinite}
@keyframes flip{0%{transform:scaleY(1) translateY(0)}25%{transform:scaleY(.3) translateY(-16px)}50%{transform:scaleY(-1) translateY(-30px)}75%{transform:scaleY(.3) translateY(-16px)}100%{transform:scaleY(1) translateY(0)}}
.ring{animation:ring .32s ease-in-out infinite}
@keyframes ring{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}
.twinkle{animation:twinkle 1.1s ease-in-out infinite}
@keyframes twinkle{0%,100%{opacity:.25}50%{opacity:1}}
.flicker{animation:flicker 1.5s ease-in-out infinite}
@keyframes flicker{0%,100%{opacity:1}35%{opacity:.7}60%{opacity:.92}}
.steam{animation:steam 2s ease-out infinite}
@keyframes steam{0%{transform:translateY(6px);opacity:0}25%{opacity:.85}100%{transform:translateY(-36px);opacity:0}}
.sun-rise{animation:sunRise 2.6s ease-in-out infinite}
@keyframes sunRise{0%{transform:translateY(84px)}70%,100%{transform:translateY(0)}}
.spinSlow{animation:spinSlow 14s linear infinite}
@keyframes spinSlow{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.burst{animation:burst 1.8s ease-out infinite;opacity:0}
@keyframes burst{0%{transform:scale(.12);opacity:0}12%{opacity:1}65%{transform:scale(1);opacity:1}100%{transform:scale(1.28);opacity:0}}
.drop{animation:drop 2.8s linear infinite}
@keyframes drop{0%{transform:translateY(-160px) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(560px) rotate(540deg);opacity:.9}}
.flagwave{transform-origin:left center;animation:flagwave 1.1s ease-in-out infinite}
@keyframes flagwave{0%,100%{transform:skewY(-2.5deg)}50%{transform:skewY(2.5deg)}}
`;

const EMOJI_FONT = "'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";

function emoji(e, a) {
  const t = `<text x="400" y="258" text-anchor="middle" font-size="128" font-family="${EMOJI_FONT}">${e}</text>`;
  return a ? `<g class="anim ${a}">${t}</g>` : t;
}

function coffeeScene() {
  return `<g class="anim bounce">
  <ellipse cx="400" cy="352" rx="128" ry="18" fill="rgba(0,0,0,.22)"/>
  <path d="M486 252 q50 2 50 34 q0 32 -50 34" fill="none" stroke="#fff7ea" stroke-width="13" stroke-linecap="round"/>
  <rect x="312" y="226" width="176" height="124" rx="24" fill="#fff7ea"/>
  <rect x="300" y="214" width="200" height="24" rx="12" fill="#6b3f22"/>
  <ellipse cx="400" cy="226" rx="86" ry="10" fill="#7d4a2a"/>
  <g fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round">
    <path class="anim steam" style="animation-delay:0s" d="M368 192 q-12 -18 0 -34 q12 -16 0 -32"/>
    <path class="anim steam" style="animation-delay:-0.65s" d="M400 184 q-12 -18 0 -34 q12 -16 0 -32"/>
    <path class="anim steam" style="animation-delay:-1.3s" d="M432 192 q-12 -18 0 -34 q12 -16 0 -32"/>
  </g>
</g>`;
}

function alarmScene() {
  return `<g class="anim ring">
  <circle cx="330" cy="152" r="24" fill="#ffd166"/>
  <circle cx="470" cy="152" r="24" fill="#ffd166"/>
  <circle cx="400" cy="250" r="86" fill="#fff7ea"/>
  <circle cx="400" cy="250" r="86" fill="none" stroke="#2b2b3d" stroke-width="8"/>
  <line x1="400" y1="250" x2="400" y2="192" stroke="#2b2b3d" stroke-width="8" stroke-linecap="round"/>
  <line x1="400" y1="250" x2="448" y2="270" stroke="#2b2b3d" stroke-width="8" stroke-linecap="round"/>
  <circle cx="400" cy="250" r="8" fill="#2b2b3d"/>
  <line x1="356" y1="328" x2="336" y2="360" stroke="#2b2b3d" stroke-width="9" stroke-linecap="round"/>
  <line x1="444" y1="328" x2="464" y2="360" stroke="#2b2b3d" stroke-width="9" stroke-linecap="round"/>
</g>
<g class="anim twinkle" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none">
  <path d="M272 208 q-26 42 0 84"/>
  <path d="M240 182 q-40 68 0 136"/>
  <path d="M528 208 q26 42 0 84"/>
  <path d="M560 182 q40 68 0 136"/>
</g>`;
}

function sunScene() {
  const rays = [];
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    const x1 = 400 + Math.cos(a) * 88;
    const y1 = 206 + Math.sin(a) * 88;
    const x2 = 400 + Math.cos(a) * 114;
    const y2 = 206 + Math.sin(a) * 114;
    rays.push(`<line x1="${x1.toFixed(0)}" y1="${y1.toFixed(0)}" x2="${x2.toFixed(0)}" y2="${y2.toFixed(0)}"/>`);
  }
  return `<g class="anim sun-rise">
  <g class="anim spinSlow" stroke="#ffe066" stroke-width="8" stroke-linecap="round">${rays.join('')}</g>
  <circle cx="400" cy="206" r="64" fill="#ffe066"/>
</g>
<rect x="0" y="300" width="800" height="300" fill="rgba(0,0,0,.18)"/>`;
}

function balloonsScene() {
  const bs = [
    { x: 318, y: 214, c: '#ff6b81' },
    { x: 400, y: 178, c: '#ffd166' },
    { x: 482, y: 222, c: '#6bc5ff' },
  ];
  return bs
    .map(
      (o, i) => `<g class="anim float" style="animation-delay:-${i * 0.3}s">
  <ellipse cx="${o.x}" cy="${o.y}" rx="44" ry="54" fill="${o.c}"/>
  <path d="M${o.x - 8} ${o.y + 52} h16 l-8 16 z" fill="${o.c}"/>
  <path d="M${o.x} ${o.y + 68} q-14 24 0 46 q14 22 0 44" fill="none" stroke="#ffffff" stroke-width="4" opacity=".7"/>
</g>`
    )
    .join('\n');
}

function confettiScene() {
  let s = 7;
  const rnd = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  const colors = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#f78c6b', '#c77dff'];
  let out = '';
  for (let i = 0; i < 26; i++) {
    const x = Math.round(30 + rnd() * 720);
    const y = Math.round(20 + rnd() * 60);
    const d = (rnd() * 2.8).toFixed(2);
    out += `<rect class="anim drop" x="${x}" y="${y}" width="13" height="20" rx="3" fill="${colors[i % colors.length]}" style="animation-delay:-${d}s"/>\n`;
  }
  return out;
}

function firework(cx, cy, color, delay) {
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    const x2 = cx + Math.cos(a) * 86;
    const y2 = cy + Math.sin(a) * 86;
    rays += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }
  return `<g class="anim burst" style="animation-delay:${delay}s;color:${color}">
  <g stroke="currentColor" stroke-width="6" stroke-linecap="round">${rays}</g>
  <circle cx="${cx}" cy="${cy}" r="10" fill="currentColor"/>
</g>`;
}

function fireworksScene() {
  return [
    firework(270, 190, '#ffd166', 0),
    firework(530, 160, '#ff7b7b', -0.6),
    firework(400, 250, '#7cd6ff', -1.2),
  ].join('\n');
}

function sparklerScene() {
  let dots = '';
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI * 2 * i) / 16;
    const r = 46 + (i % 2) * 28;
    const x = (400 + Math.cos(a) * r).toFixed(0);
    const y = (206 + Math.sin(a) * r).toFixed(0);
    dots += `<circle cx="${x}" cy="${y}" r="${6 + (i % 3) * 2}" fill="${i % 2 ? '#ffe066' : '#ff9f43'}" class="anim twinkle" style="animation-delay:-${(i * 0.11).toFixed(2)}s"/>\n`;
  }
  return `<line x1="400" y1="340" x2="400" y2="214" stroke="#e9e0d3" stroke-width="8" stroke-linecap="round"/>
<circle cx="400" cy="206" r="13" fill="#ffffff" class="anim twinkle"/>
${dots}`;
}

function sparklesScene() {
  let out = '';
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12 + 0.3;
    const r = 88 + (i % 3) * 26;
    const x = (400 + Math.cos(a) * r).toFixed(0);
    const y = (206 + Math.sin(a) * r * 0.72).toFixed(0);
    out += `<circle cx="${x}" cy="${y}" r="${5 + (i % 3) * 3}" fill="${i % 2 ? '#ffe066' : '#ffffff'}" class="anim twinkle" style="animation-delay:-${(i * 0.13).toFixed(2)}s"/>\n`;
  }
  return `<text x="400" y="256" text-anchor="middle" font-size="120" font-family="${EMOJI_FONT}">🎇</text>\n${out}`;
}

function flagScene() {
  const h = 12.3;
  let stripes = '';
  for (let i = 0; i < 13; i++) {
    if (i % 2 === 1) stripes += `<rect x="260" y="${(150 + i * h).toFixed(1)}" width="300" height="${h.toFixed(1)}" fill="#ffffff"/>`;
  }
  let stars = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) stars += `<circle cx="${278 + c * 22}" cy="${166 + r * 20}" r="4.5" fill="#ffffff"/>`;
  return `<line x1="260" y1="140" x2="260" y2="380" stroke="#e9e0d3" stroke-width="10" stroke-linecap="round"/>
<g class="anim flagwave">
  <rect x="260" y="150" width="300" height="160" fill="#b22234"/>
  ${stripes}
  <rect x="260" y="150" width="118" height="82" fill="#3c3b6e"/>
  ${stars}
</g>`;
}

const GIFS = [
  { f: 'funny-01', lines: ['Happy weekend!'], bg: ['#a0673f', '#6a3d22'], scene: 'coffee' },
  { f: 'funny-02', lines: ['Weekend mode'], bg: ['#e0a92e', '#b07a18'], scene: 'alarm' },
  { f: 'funny-03', lines: ['Weekend mode: on.'], bg: ['#6c7bd9', '#3d4a9e'], emoji: '🐱', a: 'pulse' },
  { f: 'funny-04', lines: ['Happy weekend!'], bg: ['#e2a23b', '#b6781c'], emoji: '🐶', a: 'wiggle' },
  { f: 'funny-05', lines: ['Happy weekend!'], bg: ['#ff9a5a', '#e9543d'], scene: 'sun' },
  { f: 'funny-06', lines: ['Happy weekend'], bg: ['#e066a0', '#9a4a8a'], scene: 'balloons' },
  { f: 'funny-07', lines: ['Happy weekend!'], bg: ['#7b5ea7', '#4d3a70'], scene: 'confetti' },
  { f: 'funny-08', lines: ['Happy weekend!'], bg: ['#3e9b8c', '#256c62'], emoji: '🙌', a: 'bounce' },
  { f: 'funny-09', lines: ['Happy weekend!'], bg: ['#d99a3c', '#a86f1f'], emoji: '🥞', a: 'flip' },
  { f: 'funny-10', lines: ['Happy weekend!'], bg: ['#6d6d7a', '#3f3f49'], emoji: '🕶️', a: 'slide' },

  { f: 'goodmorning-01', lines: ['Good morning and', 'happy weekend.'], bg: ['#ff9a5a', '#e9543d'], scene: 'sun' },
  { f: 'goodmorning-02', lines: ['Good morning,', 'weekend!'], bg: ['#f2b04a', '#c47b16'], scene: 'alarm' },
  { f: 'goodmorning-03', lines: ['Good morning —', "it's the weekend."], bg: ['#7c8cd9', '#3d4a9e'], emoji: '😴', a: 'pulse' },
  { f: 'goodmorning-04', lines: ['Good morning,', 'happy weekend!'], bg: ['#a0673f', '#6a3d22'], scene: 'coffee' },
  { f: 'goodmorning-05', lines: ['Good morning!', 'Happy weekend.'], bg: ['#e066a0', '#9a4a8a'], emoji: '🌸', a: 'grow' },

  { f: 'july4-01', lines: ['Happy 4th of July', 'weekend!'], bg: ['#3a3d98', '#b22b3a'], scene: 'fireworks' },
  { f: 'july4-02', lines: ['Happy weekend!'], bg: ['#2d4da8', '#a02334'], scene: 'flag' },
  { f: 'july4-03', lines: ['Happy 4th of July'], bg: ['#3d44a0', '#bf3b2f'], scene: 'sparkles' },
  { f: 'july4-04', lines: ['Enjoy the long', 'weekend!'], bg: ['#d97a2b', '#a83a2b'], scene: 'sparkler' },

  { f: 'halloween-01', lines: ['Happy Halloween', 'weekend!'], bg: ['#3c2a5e', '#16102b'], emoji: '👻', a: 'float' },
  { f: 'halloween-02', lines: ['Happy weekend!'], bg: ['#d97706', '#7c2d12'], emoji: '🎃', a: 'flicker' },
  { f: 'halloween-03', lines: ['Have a spooky', 'weekend.'], bg: ['#2b2b3d', '#111122'], emoji: '🐈', a: 'wiggle' },
  { f: 'halloween-04', lines: ['Happy Halloween', 'weekend!'], bg: ['#5d4a7a', '#2c1e45'], emoji: '🧟', a: 'bounce' },
];

function headline(lines) {
  const n = lines.length;
  const fs = n === 1 ? 56 : n === 2 ? 42 : 34;
  const lh = Math.round(fs * 1.25);
  const y0 = Math.round(396 - ((n - 1) * lh) / 2);
  return lines
    .map(
      (ln, i) =>
        `  <text x="400" y="${y0 + i * lh}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#ffffff" font-family="'Segoe UI', Arial, sans-serif">${esc(ln)}</text>`
    )
    .join('\n');
}

function build(g) {
  const label = g.lines.join(' ');
  let inner = '';
  switch (g.scene) {
    case 'coffee': inner = coffeeScene(); break;
    case 'alarm': inner = alarmScene(); break;
    case 'sun': inner = sunScene(); break;
    case 'balloons': inner = balloonsScene(); break;
    case 'confetti': inner = confettiScene(); break;
    case 'fireworks': inner = fireworksScene(); break;
    case 'flag': inner = flagScene(); break;
    case 'sparkler': inner = sparklerScene(); break;
    case 'sparkles': inner = sparklesScene(); break;
    default: inner = emoji(g.emoji, g.a); break;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img" aria-label="${escAttr(label)}">
  <title>${esc(label)}</title>
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${g.bg[0]}"/>
      <stop offset="1" stop-color="${g.bg[1]}"/>
    </linearGradient>
  </defs>
  <style>${CSS.trim()}</style>
  <rect width="800" height="600" fill="url(#g)"/>
  <circle cx="640" cy="90" r="170" fill="#ffffff" opacity="0.14"/>
  <circle cx="100" cy="540" r="190" fill="#ffffff" opacity="0.10"/>
${inner}
${headline(g.lines)}
</svg>
`;
}

fs.mkdirSync(OUT, { recursive: true });
for (const g of GIFS) fs.writeFileSync(path.join(OUT, g.f + '.svg'), build(g), 'utf8');
console.log('gif scene SVGs written:', GIFS.length, '->', OUT);

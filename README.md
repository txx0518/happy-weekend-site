# Happy Weekend — static site

英语祝福语主题静态站，6 个页面，一页一意图。

## 本地预览

```bash
cd happy-weekend-site
node serve.mjs
# 打开 http://localhost:8080
```

也可以直接双击 `index.html`（页面全部用相对链接，`file://` 下也能点）。

## 结构

```
happy-weekend-site/
├── index.html                       首页 · Happy Weekend Wishes (祝福语/问候语)
├── happy-weekend-images/index.html  Happy Weekend Images
├── happy-weekend-gif/index.html     Happy Weekend GIFs
├── happy-weekend-quotes/index.html  Happy Weekend Quotes
├── happy-weekend-meme/index.html    Happy Weekend Memes
├── happy-weekend-meaning/index.html Happy Weekend Meaning
├── assets/css/style.css             全站样式
├── assets/js/ghost.js               点图库图片 → 弹鬼脸
├── assets/js/wish-pop.js            首页点祝福语 → 弹主题图
├── assets/img/images/               24 张 SVG 插图（图片页）
├── assets/img/gif/                  23 张 SVG 动画（GIF 页）
├── assets/img/meme/                 31 张 SVG 梗图（梗图页）
├── assets/img/wish/                 12 张主题 SVG（首页祝福语弹图）
├── tools/gen-galleries.mjs          重新生成图片/梗图页 SVG 并替换图库的脚本
├── tools/gen-gif-svgs.mjs           重新生成 GIF 页动画场景 SVG
├── tools/gen-wish-images.mjs        重新生成首页主题图
├── 404.html
├── robots.txt
├── sitemap.xml
├── serve.mjs                        本地预览用 Node 静态服务器
└── README.md
```

## 页面一览

| 页面 | URL | Title | 正文词数 |
|---|---|---|---|
| 首页 · 祝福语 | `/` | Happy Weekend Wishes, Messages & Greetings | 1452 |
| 图片 | `/happy-weekend-images/` | Happy Weekend Images: Beautiful, Funny & Free Pictures | 1005 |
| GIF | `/happy-weekend-gif/` | Happy Weekend GIFs: Funny Animated Images to Share | 1227 |
| 文案 | `/happy-weekend-quotes/` | Happy Weekend Quotes: Inspirational & Funny Sayings | 1095 |
| 梗图 | `/happy-weekend-meme/` | Happy Weekend Memes: Funny Memes & Pictures to Share | 1072 |
| 含义/语法 | `/happy-weekend-meaning/` | Happy Weekend Meaning: What It Means & How to Use It | 1131 |

每页都有：唯一 title（≤60 字符）、唯一 meta description（120–160 字符）、唯一 H1、H2/H3 结构、面包屑、FAQ、Related 内链、canonical、OG 标签、JSON-LD（BreadcrumbList + FAQPage；首页 WebSite；含义页 Article）。

## 上线前要处理

1. ~~**替换域名占位符**~~：已替换为 GitHub Pages 地址 `https://txx0518.github.io/happy-weekend-site/`（若以后绑定自有域名需同步改 `sitemap.xml`、`robots.txt`）。
2. **canonical / JSON-LD 里的相对 URL**：目前用 `./`、`../` 相对路径，上线后建议改为带域名的绝对 URL。
3. **图片 / GIF 素材**：图片、GIF、梗图页已用**本地生成的原创 SVG 插图/动画**（共 78 个文件，无版权问题），页面用 `<img>` + 描述性 alt 真图展示。如需换成真实照片/真实 GIF，按同名替换 `assets/img/images|gif|meme/` 里的文件即可（或改 HTML 里对应的 `src`）。重新生成：`node tools/gen-galleries.mjs`。
4. **提交收录**：部署后在 Google Search Console / Bing Webmaster 提交 `sitemap.xml`。
5. **补 trust 页**：About / Contact / Privacy 可后续加。

## 已做的自动检查

- 6 页 `<main>` 正文词数 1005–1452（目标 1000–1500）
- 6 页 title / meta description 唯一，长度合格
- 每页 1 个 H1，H2/H3 与页面主题一致
- 全站内链无缺失（相对链接全部指向存在的文件）
- 每页 JSON-LD 可被 JSON.parse
- 本地 HTTP 预览 6 个 URL 均返回 200

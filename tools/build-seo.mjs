// Paso de build: copia public/ a dist/ y normaliza el SEO de todo el HTML.
//
// public/ sigue siendo la fuente y NO se modifica: el bot puede seguir
// publicando como siempre y cada artículo nuevo sale ya corregido.
// Lo ejecuta wrangler en cada despliegue (ver "build" en wrangler.jsonc).
// Sin dependencias. Uso manual:  node tools/build-seo.mjs

import { cp, rm, readFile, writeFile, readdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "public");
const OUT = path.join(ROOT, "dist");
const SITE = "https://lajugadasegura00.com";
const TITLE_SUFFIX = " — LaJugadaSegura00";
const TITLE_MAX = 60;

// Enlaces "Sigue leyendo" por artículo (slugs en inglés; el español se deduce
// del selector de idioma). Un artículo que no esté aquí usa DEFAULT_RELATED.
const RELATED = {
  "aviator-signals-prediction-bots": ["who-checks-a-slots-rng-is-fair", "how-to-verify-casino-license", "what-is-the-house-edge"],
  "baccarat-basic-strategy": ["what-is-the-house-edge", "blackjack-basic-strategy", "european-vs-american-roulette"],
  "big-bass-bonanza-rtp": ["what-is-rtp", "gates-of-olympus-rtp", "high-vs-low-volatility-slots"],
  "el-nino-lottery-odds": ["what-is-the-house-edge", "what-is-rtp", "slot-machine-myths-hot-cold-streaks"],
  "blackjack-trainer": ["blackjack-basic-strategy", "what-is-the-house-edge", "how-live-dealer-casino-games-work"],
  "european-vs-american-roulette": ["roulette-payouts-odds-chart", "does-the-martingale-work", "what-is-the-house-edge", "blackjack-basic-strategy", "how-live-dealer-casino-games-work"],
  "roulette-payouts-odds-chart": ["european-vs-american-roulette", "does-the-martingale-work", "what-is-the-house-edge"],
  "does-the-martingale-work": ["roulette-payouts-odds-chart", "bankroll-management-101", "european-vs-american-roulette"],
  "why-streamers-recommend-casinos": ["how-to-verify-casino-license", "aviator-signals-prediction-bots", "how-casino-vip-loyalty-programs-work"],
  "spain-combined-deposit-limits-2027": ["deposit-limits-and-self-exclusion-tools", "how-to-verify-casino-license", "bankroll-management-101"],
  "counting-cards-online-blackjack": ["blackjack-basic-strategy", "blackjack-trainer", "how-live-dealer-casino-games-work"],
  "craps-for-beginners-best-bets": ["what-is-the-house-edge", "baccarat-basic-strategy", "slots-vs-table-games-odds"],
  "deposit-limits-and-self-exclusion-tools": ["bankroll-management-101", "how-to-verify-casino-license", "slot-machine-myths-hot-cold-streaks"],
  "gates-of-olympus-rtp": ["sweet-bonanza-rtp", "sugar-rush-rtp", "high-vs-low-volatility-slots"],
  "how-casino-vip-loyalty-programs-work": ["how-wagering-requirements-work", "what-is-a-no-deposit-bonus", "bankroll-management-101"],
  "how-live-dealer-casino-games-work": ["european-vs-american-roulette", "blackjack-basic-strategy", "who-checks-a-slots-rng-is-fair"],
  "how-long-casino-withdrawals-take": ["how-to-verify-casino-license", "how-wagering-requirements-work", "what-is-a-no-deposit-bonus"],
  "slot-machine-myths-hot-cold-streaks": ["who-checks-a-slots-rng-is-fair", "what-is-rtp", "high-vs-low-volatility-slots"],
  "slot-paylines-vs-ways-to-win": ["what-is-rtp", "big-bass-bonanza-rtp", "high-vs-low-volatility-slots"],
  "slots-vs-table-games-odds": ["what-is-the-house-edge", "what-is-rtp", "blackjack-basic-strategy"],
  "sugar-rush-rtp": ["sweet-bonanza-rtp", "gates-of-olympus-rtp", "what-is-rtp"],
  "sweet-bonanza-rtp": ["gates-of-olympus-rtp", "sugar-rush-rtp", "what-is-rtp"],
  "understanding-betting-odds-explained": ["what-is-the-house-edge", "bankroll-management-101", "slots-vs-table-games-odds"],
  "what-is-a-no-deposit-bonus": ["how-wagering-requirements-work", "how-long-casino-withdrawals-take", "how-to-verify-casino-license"],
  "what-is-the-house-edge": ["what-is-rtp", "slots-vs-table-games-odds", "european-vs-american-roulette"],
  "who-checks-a-slots-rng-is-fair": ["slot-machine-myths-hot-cold-streaks", "how-to-verify-casino-license", "what-is-rtp"],
  "wolf-gold-rtp": ["what-is-rtp", "progressive-jackpots-explained", "high-vs-low-volatility-slots"],
};
// Páginas en portugués: archivo -> versión inglesa. Solo existen las que se
// listan aquí; el selector de idioma y hreflang salen de esta tabla.
const PT = {
  "pt/index.html": "index.html",
  "pt/blog/tabela-de-blackjack.html": "blog/blackjack-basic-strategy.html",
};
const PT_OF = Object.fromEntries(Object.entries(PT).map(([pt, en]) => [en, pt]));

const DEFAULT_RELATED = ["what-is-rtp", "what-is-the-house-edge", "bankroll-management-101", "how-to-verify-casino-license"];

const TITLES = {
  "blog/index.html": "Casino Guides: RTP, Odds, Bonuses & Strategy | LaJugadaSegura00",
  "es/blog/index.html": "Guías de casino: RTP, cuotas y bonos | LaJugadaSegura00",
};

const T = {
  en: { home: "Home", eyebrow: "RELATED GUIDES", keep: "Keep reading", read: "Read the guide →" },
  es: { home: "Inicio", eyebrow: "GUÍAS RELACIONADAS", keep: "Sigue leyendo", read: "Leer la guía →" },
  pt: { home: "Início" },
};

// Firma editorial de los artículos (seudónimo declarado en "Sobre nosotros").
const AUTHOR = "Zoe Perks";
const AUTHOR_PAGE = { en: "/legal/about#zoe-perks", es: "/es/legal/sobre-nosotros#zoe-perks", pt: "/legal/about#zoe-perks" };
const BY = { en: "By", es: "Por", pt: "Por" };
const MONTHS_ES = { January: "enero", February: "febrero", March: "marzo", April: "abril", May: "mayo", June: "junio", July: "julio",
  August: "agosto", September: "septiembre", October: "octubre", November: "noviembre", December: "diciembre" };

const isEs = (rel) => rel.startsWith("es/");
const isPt = (rel) => rel.startsWith("pt/");
const isPost = (rel) => /^(es\/|pt\/)?blog\/(?!index\.html$)[^/]+\.html$/.test(rel);
const skip = (rel) => rel.startsWith("admin/") || rel === "404.html";
const first = (html, re) => (html.match(re) || [])[1];

/** blog/index.html -> /blog/   ·   blog/x.html -> /blog/x */
const cleanPath = (p) => p.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
const urlOf = (rel) => "/" + cleanPath(rel);
const cleanAbsolute = (s) =>
  s.replace(/https:\/\/lajugadasegura00\.com\/[^\s"'<>]*?\.html/g, (u) => SITE + "/" + cleanPath(u.slice(SITE.length + 1)));

async function htmlFiles(dir, base = "") {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const rel = base + e.name;
    if (e.isDirectory()) out.push(...(await htmlFiles(path.join(dir, e.name), rel + "/")));
    else if (e.name.endsWith(".html")) out.push(rel);
  }
  return out;
}

/** Resuelve un href relativo respecto a la página, como lo hace el navegador. */
function resolve(href, rel) {
  const u = new URL(href, "http://x/" + rel);
  return { file: u.pathname.slice(1), tail: u.search + u.hash };
}

/** Archivo equivalente en el otro idioma, según el selector EN/ES. */
function alternateOf(html, rel) {
  const block = first(html, /<div class="lang-switch">([\s\S]*?)<\/div>/) || "";
  for (const m of block.matchAll(/href="([^"#]+)"/g)) {
    let { file } = resolve(m[1], rel);
    if (file === "" || file.endsWith("/")) file += "index.html";
    if (!isPt(rel) && !isPt(file) && isEs(file) !== isEs(rel) && existsSync(path.join(SRC, file))) return file;
  }
  return null;
}

function imageSize(file) {
  let b;
  try { b = readFileSync(file); } catch { return null; }
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length && b[i] === 0xff) {
      const k = b[i + 1];
      if (k >= 0xc0 && k <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(k)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}

function normalize(html, rel, ctx) {
  const lang = isPt(rel) ? "pt" : isEs(rel) ? "es" : "en";
  const t = T[lang];
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);

  // 1. Canonical, og:url y JSON-LD apuntan a la URL final, no a la que redirige.
  html = cleanAbsolute(html);

  // 2. Encabezados con el párrafo metido dentro: <h2>Título\nTexto…</h2>
  html = html.replace(/<h2>([^<\n]+)\n([\s\S]*?)<\/h2>/g, (_, h, body) =>
    `<h2>${h.trim()}</h2>\n` +
    body.trim().split(/\n+/).map((p) => `    <p>${p.trim()}</p>`).join("\n"));

  // 3. Toda página indexable necesita un H1.
  if (!noindex && !/<h1[\s>]/.test(html))
    html = html.replace(/(<div class="section-head">\s*<span class="eyebrow">[^<]*<\/span>\s*)<h2>([\s\S]*?)<\/h2>/,
      '$1<h1 style="font-size:34px;">$2</h1>');

  // 4. Título: Google ya muestra el nombre del sitio; no gastar ancho en él.
  if (TITLES[rel]) html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${TITLES[rel].replace(/&/g, "&amp;")}</title>`);
  html = html.replace(/<title>([^<]*)<\/title>/, (all, s) =>
    s.length > TITLE_MAX && s.endsWith(TITLE_SUFFIX) ? `<title>${s.slice(0, -TITLE_SUFFIX.length)}</title>` : all);

  // 5. hreflang recíproco EN/ES (y PT donde exista).
  const alt = ctx.alternates.get(rel);
  const en = lang === "pt" ? PT[rel] : lang === "en" ? rel : alt;
  const es = en && ctx.alternates.get(en);
  const pt = en && ctx.sources.has(PT_OF[en]) ? PT_OF[en] : null;
  const paired = en && es && ctx.alternates.get(es) === en;
  if (!noindex && paired && !/rel="alternate" hreflang/.test(html)) {
    const tags = [["en", en], ["es", es], ...(pt ? [["pt", pt]] : []), ["x-default", en]]
      .map(([l, f]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${urlOf(f)}">`).join("\n");
    html = html.replace(/(<link rel="canonical"[^>]*>)/, `$1\n${tags}`);
  }
  if (pt && lang !== "pt")
    html = html.replace(/(<div class="lang-switch">[\s\S]*?)(\s*<\/div>)/, (_, a, z) => `${a}\n        <a href="${urlOf(pt)}">PT</a>${z}`);

  if (isPost(rel)) {
    const h1 = first(html, /<h1>([\s\S]*?)<\/h1>/) || "";
    // 6. Migas de pan (visibles y JSON-LD) y guías relacionadas donde falten.
    if (!/class="breadcrumbs"/.test(html)) {
      html = html.replace("</header>", () =>
        `</header>\n<nav class="breadcrumbs" aria-label="Breadcrumb"><div class="wrap"><a href="../index.html">${t.home}</a>` +
        `<span class="sep">›</span>${lang === "pt" ? "" : `<a href="index.html">Blog</a><span class="sep">›</span>`}<span class="bc-current">${h1}</span></div></nav>`);
    }
    // Firma visible y en JSON-LD; el bot escribe el mes en inglés también en /es/.
    html = html.replace(/(<div class="article-meta">)([^<]*)(<\/div>)/, (_, a, meta, z) => {
      const signature = `${BY[lang]} <a href="${AUTHOR_PAGE[lang]}" rel="author">${AUTHOR}</a>`;
      const parts = meta.split(" · ").filter((x) => !/LaJugadaSegura00/.test(x))
        .map((x) => (lang === "es" ? x.replace(/^[A-Z][a-z]+(?= \d{4}$)/, (m) => MONTHS_ES[m] || m) : x));
      return a + [signature, ...parts].join(" · ") + z;
    });
    html = html.replace(/"author": \{"@type": "Organization", "name": "LaJugadaSegura00"\}/,
      `"author": {"@type": "Person", "name": "${AUTHOR}", "url": "${SITE}${AUTHOR_PAGE[lang]}"}`);

    let extra = "";
    if (lang !== "pt" && !/class="section related"/.test(html)) {
      const enRel = lang === "en" ? rel : alt;
      const slug = enRel ? path.basename(enRel, ".html") : "";
      const cards = (RELATED[slug] || DEFAULT_RELATED)
        .filter((s) => s !== slug)
        .map((s) => (lang === "en" ? `blog/${s}.html` : ctx.alternates.get(`blog/${s}.html`)))
        .filter((f) => f && ctx.sources.has(f))
        .slice(0, 3)
        .map((f) => {
          const s = ctx.sources.get(f);
          const cat = first(s, /<span class="post-cat">([^<]*)/) || "";
          return `<a href="${path.basename(f)}" class="related-card"><span class="post-cat">${cat}</span>` +
            `<h3>${first(s, /<h1>([\s\S]*?)<\/h1>/)}</h3><span class="read-more">${t.read}</span></a>`;
        });
      if (cards.length)
        extra += `<section class="section related"><div class="wrap"><div class="section-head"><span class="eyebrow">${t.eyebrow}</span>` +
          `<h2>${t.keep}</h2></div><div class="related-grid">${cards.join("")}</div></div></section>\n`;
    }
    if (!/"BreadcrumbList"/.test(html)) {
      const base = SITE + (lang === "en" ? "/" : `/${lang}/`);
      const items = [[t.home, base], ...(lang === "pt" ? [] : [["Blog", base + "blog/"]]), [h1.replace(/&amp;/g, "&"), SITE + urlOf(rel)]];
      extra += `<script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      }).replace(/</g, "\\u003c")}</script>\n`;
    }
    if (extra) html = html.replace("<footer>", () => extra + "<footer>");

    // 7. Pie completo (aviso legal, +18, privacidad) en los artículos con pie mínimo.
    if (!/class="legal-links"/.test(html) && ctx.footer[lang])
      html = html.replace(/<footer>[\s\S]*?<\/footer>/, () => ctx.footer[lang]);
  }

  // 8. Enlaces internos directos a la URL final, sin pasar por redirección.
  html = html.replace(/(<a\b[^>]*?\shref=")([^"]+)"/g, (all, pre, href) => {
    if (/^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) return all;
    const { file, tail } = resolve(href, rel);
    return /\.html$/.test(file) ? `${pre}/${cleanPath(file)}${tail}"` : all;
  });

  // 9. Dimensiones de imagen (evita saltos de diseño) y carga diferida.
  html = html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = first(tag, /\ssrc="([^"]+)"/);
    if (!src || /^(https?:|data:)/.test(src)) return tag;
    let add = "";
    const size = !/\swidth=/.test(tag) && imageSize(path.join(SRC, resolve(src, rel).file));
    if (size) add += ` width="${size[0]}" height="${size[1]}"`;
    if (/article-hero-img/.test(tag)) add += /fetchpriority/.test(tag) ? "" : ' fetchpriority="high"';
    else if (!/logo\.png/.test(src) && !/\sloading=/.test(tag)) add += ' loading="lazy"';
    return tag.replace(/\s*\/?>$/, add + ">");
  });
  return html;
}

await rm(OUT, { recursive: true, force: true });
await cp(SRC, OUT, { recursive: true });

const files = (await htmlFiles(SRC)).filter((f) => !skip(f));
const ctx = { sources: new Map(), alternates: new Map(), footer: {} };
for (const f of files) ctx.sources.set(f, await readFile(path.join(SRC, f), "utf8"));
for (const [f, html] of ctx.sources) ctx.alternates.set(f, alternateOf(html, f));
for (const [lang, f] of [["en", "blog/what-is-rtp.html"], ["es", "es/blog/que-es-el-rtp.html"]])
  ctx.footer[lang] = ((ctx.sources.get(f) || "").match(/<footer>[\s\S]*?<\/footer>/) || [])[0];

let failed = 0;
for (const [f, html] of ctx.sources) {
  try {
    await writeFile(path.join(OUT, f), normalize(html, f, ctx));
  } catch (e) {
    failed++; // Se publica el original: un artículo raro no debe tumbar el despliegue.
    console.error(`[seo] ${f}: ${e.message}`);
  }
}
const sm = path.join(OUT, "sitemap.xml");
await writeFile(sm, cleanAbsolute(await readFile(sm, "utf8")));
console.log(`[seo] ${files.length} páginas normalizadas, ${failed} con error`);

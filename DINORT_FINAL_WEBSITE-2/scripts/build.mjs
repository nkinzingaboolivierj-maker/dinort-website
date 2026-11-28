#!/usr/bin/env node
/**
 * DINORT work renderer. No dependencies. Node 18 or newer.
 *
 *   node scripts/build.mjs           validate content/work.json and rewrite the marked blocks in the pages
 *   node scripts/build.mjs --check   validate only, and fail if any page is out of date (use in CI)
 *
 * Pages hold blocks like:
 *   <!-- BUILD:work categories=film,animation-3d limit=6 filters=true featured=true -->
 *   ...generated HTML...
 *   <!-- /BUILD:work -->
 * Everything between the two comments is replaced. Edit content/work.json, never the generated HTML.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');
const errors = [];
const fail = (m) => errors.push(m);

const data = JSON.parse(readFileSync(join(root, 'content/work.json'), 'utf8'));
const cats = data.categories || {};
const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---- validate ---------------------------------------------------------------
for (const e of data.entries || []) {
  for (const k of ['video', 'poster']) if (typeof e[k] === 'string') e[k] = e[k].replace(/^\/+/, ''); // CMS may store /assets/...
}
const seen = new Set();
const safePath = /^assets\/[A-Za-z0-9._\-\/]+$/;
const allowedVideo = /\.(mp4|webm)$/i;
const allowedImage = /\.(webp|jpg|jpeg|png|avif)$/i;
for (const e of data.entries || []) {
  const where = `entry "${e.slug || e.title || '?'}"`;
  for (const k of ['slug', 'title', 'category', 'description', 'alt', 'video', 'poster']) {
    if (!e[k] || typeof e[k] !== 'string') fail(`${where}: missing field "${k}"`);
  }
  if (e.slug && !/^[a-z0-9-]+$/.test(e.slug)) fail(`${where}: slug must be lowercase letters, digits and hyphens`);
  if (seen.has(e.slug)) fail(`${where}: duplicate slug`);
  seen.add(e.slug);
  if (e.category && !cats[e.category]) fail(`${where}: unknown category "${e.category}"`);
  if (e.video && (!safePath.test(e.video) || !allowedVideo.test(e.video))) fail(`${where}: video must be an .mp4 or .webm under assets/`);
  if (e.poster && (!safePath.test(e.poster) || !allowedImage.test(e.poster))) fail(`${where}: poster must be an image under assets/`);
  if (e.published) {
    for (const k of ['video', 'poster']) {
      if (e[k] && !existsSync(join(root, e[k]))) fail(`${where}: file not found: ${e[k]}`);
    }
  }
}

const entries = (data.entries || [])
  .filter((e) => e.published)
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

const fmt = (s) => {
  const t = Math.round(Number(s) || 0);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

const card = (e) => `
    <li class="film-item" data-category="${esc(e.category)}">
      <a class="film-card" href="${esc(e.video)}" aria-label="Play ${esc(e.title)}, ${fmt(e.duration)}" data-video="${esc(e.video)}" data-title="${esc(e.title)}" data-desc="${esc(e.description)}" data-kind="${esc(e.kind || '')}" data-category-label="${esc(cats[e.category] || '')}">
        <span class="film-thumb">
          <img src="${esc(e.poster)}" alt="${esc(e.alt)}" width="1280" height="720" loading="lazy" decoding="async">
          <span class="film-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" focusable="false"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
          <span class="film-duration" aria-hidden="true">${fmt(e.duration)}</span>
        </span>
        <span class="film-meta">
          <span class="film-cat">${esc(cats[e.category] || '')}</span>
          <span class="film-title">${esc(e.title)}</span>
          <span class="film-desc">${esc(e.description)}</span>${e.kind ? `\n          <span class="film-kind">${esc(e.kind)}</span>` : ''}
        </span>
      </a>
    </li>`;

function render(attrs) {
  const opt = Object.fromEntries(
    [...attrs.matchAll(/(\w+)=([^\s]+)/g)].map((m) => [m[1], m[2]])
  );
  let list = entries;
  if (opt.categories) {
    const want = opt.categories.split(',');
    list = list.filter((e) => want.includes(e.category));
  }
  if (opt.featured === 'true') list = list.filter((e) => e.featured);
  if (opt.limit) list = list.slice(0, Number(opt.limit));
  if (!list.length) {
    return `\n<p class="film-empty">New work will be added here soon.</p>\n`;
  }
  let html = '\n';
  if (opt.filters === 'true') {
    const present = Object.keys(cats).filter((c) => list.some((e) => e.category === c));
    html += `<div class="film-filters" role="group" aria-label="Filter work by discipline" data-film-filters>
  <button type="button" class="film-filter" data-filter="all" aria-pressed="true">All</button>
${present.map((c) => `  <button type="button" class="film-filter" data-filter="${esc(c)}" aria-pressed="false">${esc(cats[c])}</button>`).join('\n')}
</div>\n`;
  }
  html += `<ul class="film-grid" data-film-grid>${list.map(card).join('')}\n</ul>\n`;
  return html;
}

// ---- rewrite pages ----------------------------------------------------------
const re = /(<!-- BUILD:work([^>]*?)-->)([\s\S]*?)(<!-- \/BUILD:work -->)/g;
let touched = 0;
let stale = [];
for (const f of readdirSync(root).filter((n) => n.endsWith('.html'))) {
  const p = join(root, f);
  const src = readFileSync(p, 'utf8');
  if (!src.includes('BUILD:work')) continue;
  const out = src.replace(re, (_m, open, attrs, _old, close) => `${open}${render(attrs)}${close}`);
  if (out !== src) {
    if (checkOnly) stale.push(f);
    else {
      writeFileSync(p, out);
      touched++;
    }
  }
}

if (errors.length) {
  console.error('Content errors:\n - ' + errors.join('\n - '));
  process.exit(1);
}
if (checkOnly && stale.length) {
  console.error('Out of date (run: node scripts/build.mjs): ' + stale.join(', '));
  process.exit(1);
}
console.log(
  checkOnly
    ? `OK. ${entries.length} published entries, pages are up to date.`
    : `OK. ${entries.length} published entries rendered, ${touched} page(s) rewritten.`
);

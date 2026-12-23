#!/usr/bin/env node
// Do different products come out looking different? Reads the pages collect.mjs saved for the
// from-scratch cases (NN-brief-*) and lists each page's typefaces and ground, then what repeats.
// Usage: node evals/ui-director/distinct.mjs [run]   (default: the newest run)
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const results = join(resolve(import.meta.dirname), 'results');
const run = process.argv[2] ?? readdirSync(results).filter((d) => existsSync(join(results, d, 'pages'))).sort().pop();
const pages = join(results, run, 'pages');
const generic = /^(system-ui|ui-|-apple-system|blinkmacsystemfont|sans-serif|serif|monospace|cursive|inherit|var\()/i;

// A page's CSS without comments and without its print, dark and other @media blocks.
function baseCss(html) {
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
  let out = '', i = 0;
  for (let at; (at = css.indexOf('@media', i)) >= 0;) {
    out += css.slice(i, at);
    let depth = 0;
    for (i = css.indexOf('{', at); i < css.length; i++) {
      if (css[i] === '{') depth++;
      if (css[i] === '}' && --depth === 0) { i++; break; }
    }
  }
  return out + css.slice(i);
}

// The value with its custom properties resolved, first definition wins.
const value = (css, v, depth = 0) => depth > 4 ? v : v.replace(/var\((--[\w-]+)[^)]*\)/g, (all, name) => {
  const def = css.match(new RegExp(`${name}\\s*:\\s*([^;}]+)`))?.[1].trim();
  return def ? value(css, def, depth + 1) : all;
});

// The first face of every font-family and font shorthand, without the generic ones.
const faces = (css) => [...new Set([...css.matchAll(/[{;\s](font-family|font)\s*:\s*([^;}]+)/gi)]
  .map(([, prop, raw]) => {
    const first = value(css, raw).split(',')[0].trim();
    const face = prop === 'font' ? first.match(/["']([^"']+)["']$|(?:px|rem|em|%|vw|\)|\/[\d.]+)\s+([A-Z][\w ]+)$/)?.slice(1).find(Boolean) : first;
    return face?.replace(/["']/g, '').trim();
  })
  .filter((f) => f && /^[A-Z][\w .-]+$/i.test(f) && !generic.test(f)))];

// The page's background: body, then html, then :root.
function ground(css) {
  for (const tag of ['body', 'html', ':root']) {
    for (const [, block] of css.matchAll(new RegExp(`(?:^|[\\s,}])${tag}\\s*(?:,[^{]*)?\\{([^}]*)\\}`, 'g'))) {
      const v = block.match(/background(?:-color)?\s*:\s*([^;]+)/)?.[1].trim();
      if (v) return value(css, v).slice(0, 40);
    }
  }
  return '?';
}

for (const arm of ['with-skill', 'without-skill']) {
  const seen = new Map();
  console.log(`\n${arm}`);
  for (const id of readdirSync(pages).filter((d) => /^\d+-brief-/.test(d)).sort()) {
    const file = join(pages, id, `${arm}.html`);
    if (!existsSync(file)) { console.log(`  ${id.padEnd(20)} no page`); continue; }
    const css = baseCss(readFileSync(file, 'utf8')), f = faces(css);
    console.log(`  ${id.padEnd(20)} ${ground(css).padEnd(26)} ${f.join(', ') || 'system fonts'}`);
    for (const face of f) seen.set(face, [...(seen.get(face) ?? []), id]);
  }
  const repeats = [...seen].filter(([, ids]) => ids.length > 1);
  console.log(`  shared typefaces: ${repeats.map(([f, ids]) => `${f} (${ids.length})`).join(', ') || 'none'}`);
}

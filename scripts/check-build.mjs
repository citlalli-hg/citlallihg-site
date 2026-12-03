#!/usr/bin/env node
/**
 * Verifica el HTML generado antes de publicar o de aprobar un pull request.
 *
 * Revisa estructura, metadatos, enlaces internos, anclas y, en producción,
 * que ninguna página se publique con noindex ni con URLs locales.
 *
 * Uso:
 *   node scripts/check-build.mjs            (staging)
 *   node scripts/check-build.mjs --index    (producción)
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

const ROOT = 'public';
const expectIndex = process.argv.includes('--index');
const errors = [];
const warnings = [];

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = join(dir, entry.name);
  return entry.isDirectory() ? walk(full) : [full];
});

if (!existsSync(ROOT)) {
  console.error('No existe public/. Ejecuta `hugo --minify` antes de verificar.');
  process.exit(1);
}

const files = walk(ROOT);

for (const name of ['llms.txt', 'llms-full.txt']) {
  const file = join(ROOT, name);
  if (!existsSync(file)) errors.push('Falta public/' + name + ': ejecuta scripts/generate-llms.mjs.');
  else if (readFileSync(file, 'utf8').length < 200) errors.push('public/' + name + ' está vacío.');
}
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const rel = (file) => '/' + file.slice(ROOT.length + 1).split('\\').join('/');

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const resolveTarget = (path) => {
  let target = join(ROOT, decodeURIComponent(path));
  if (path.endsWith('/')) target = join(target, 'index.html');
  return target;
};

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const page = rel(file);

  // Las páginas de alias son redirecciones generadas por Hugo: no son contenido.
  if (/<meta http-equiv="?refresh/i.test(html)) continue;

  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${page}: sin <title>.`);
  if (!/<meta name="?description"?/.test(html)) errors.push(`${page}: sin meta description.`);
  if (!/rel="?canonical"?/.test(html)) errors.push(`${page}: sin canonical.`);
  if (!/<html[^>]+lang="?[a-z-]+/i.test(html)) errors.push(`${page}: sin atributo lang.`);

  const h1s = (html.match(/<h1\b/g) || []).length;
  if (h1s !== 1) errors.push(`${page}: ${h1s} etiquetas <h1> (debe haber una).`);

  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\salt(=|\s|>)/.test(img)) errors.push(`${page}: imagen sin alt.`);
  }

  const hreflangs = [...html.matchAll(/hreflang="?([A-Za-z-]+)"?/g)].map((match) => match[1].toLowerCase());
  const languages = [...new Set(hreflangs.filter((lang) => lang !== 'x-default').map((lang) => lang.slice(0, 2)))];
  if (languages.length < 2 && !page.endsWith('/404.html')) {
    warnings.push(`${page}: sin versión en el otro idioma (hreflang).`);
  }

  if (expectIndex && !/content="index,follow/.test(html)) {
    errors.push(`${page}: se publicaría con noindex.`);
  }
  if (!expectIndex && /content="index,follow/.test(html)) {
    warnings.push(`${page}: indexable en un entorno que no es producción.`);
  }
  if (expectIndex && /(localhost|127\.0\.0\.1)/.test(html)) {
    errors.push(`${page}: contiene una URL local.`);
  }

  for (const match of html.matchAll(/(?:href|src)="?(\/[^"\s>]*)"?/g)) {
    const url = match[1];
    if (url.startsWith('//') || url.startsWith('/cdn-cgi/')) continue;

    const [path, hash] = url.split('#');
    const target = resolveTarget(path);

    if (!existsSync(target)) {
      errors.push(`${page}: enlace interno roto ${url}`);
      continue;
    }

    if (hash) {
      const id = decodeURIComponent(hash);
      if (id && !/^top$/.test(id)) {
        const content = readFileSync(target, 'utf8');
        const found = new RegExp(`id="?${escape(id)}["'\\s>]|name="?${escape(id)}["'\\s>]`).test(content);
        if (!found) errors.push(`${page}: ancla inexistente ${url}`);
      }
    }
  }
}

const sitemaps = files.filter((file) => file.endsWith('sitemap.xml'));
for (const sitemap of sitemaps) {
  const xml = readFileSync(sitemap, 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(match[1]);
    if (url.host !== 'citlallihg.com') {
      warnings.push(`${sitemap}: URL fuera del dominio en el sitemap (${match[1]}).`);
      continue;
    }
    const target = resolveTarget(url.pathname);
    if (!existsSync(target)) errors.push(`${sitemap}: la URL del sitemap no existe (${url.pathname}).`);
  }
}

if (!existsSync(join(ROOT, 'robots.txt'))) errors.push('Falta robots.txt.');
if (!existsSync(join(ROOT, '404.html'))) errors.push('Falta 404.html.');

console.log(`\nPáginas revisadas: ${htmlFiles.length}\n`);
for (const warning of warnings) console.log(`  aviso  ${warning}`);
for (const error of errors) console.log(`  error  ${error}`);
if (!warnings.length && !errors.length) console.log('  Build en orden.');
console.log('');
process.exit(errors.length ? 1 : 0);

#!/usr/bin/env node
/**
 * Verificador de traducciones ES/EN del sitio.
 *
 * Cubre artículos, casos, servicios, páginas e índices; exige los campos
 * propios de cada tipo, compara estructura, imágenes, textos alternativos,
 * metadatos y detecta inglés atrasado respecto al español.
 *
 * Uso:
 *   node scripts/check-traduccion.mjs
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const SECTIONS = [
  { name: 'artículos', es: 'content/es/escritos', en: 'content/en/writing', type: 'article' },
  { name: 'casos', es: 'content/es/casos', en: 'content/en/work', type: 'case' },
  { name: 'servicios', es: 'content/es/servicios', en: 'content/en/services', type: 'service' }
];

const PAGES = [
  { key: 'home', es: 'content/es/_index.md', en: 'content/en/_index.md', type: 'index' },
  { key: 'about', es: 'content/es/sobre-mi.md', en: 'content/en/about.md', type: 'page' },
  { key: 'contact', es: 'content/es/contacto.md', en: 'content/en/contact.md', type: 'page' },
  { key: 'glossary', es: 'content/es/glosario.md', en: 'content/en/glossary.md', type: 'page' }
];

const REQUIRED = {
  article: ['title', 'description', 'date', 'translationKey'],
  case: ['title', 'description', 'role', 'year', 'product', 'scope', 'tags', 'result', 'result_label', 'result_detail', 'translationKey'],
  service: ['title', 'description', 'deliverables', 'translationKey'],
  page: ['title', 'description', 'translationKey'],
  index: ['title']
};

const BANNED = ['delve', 'tapestry', 'seamless', 'leverage', 'robust', 'in today’s', "it's not just", 'at the end of the day', 'game-changer', 'dive into', 'elevate'];
const SPANISH = ['investigación', 'embudo', 'pantalla', 'usuario', 'usuarios', 'suscripción', 'hipótesis', 'hallazgo', 'evidencia', 'métrica', 'lanzamiento', 'iteración', 'alcance', 'requisito', 'accesibilidad', 'negocio', 'solución', 'decisión', 'equipo'];
const PROPER = ['Hernández', 'México', 'Citlallihg', 'Behance', 'Medium', 'LinkedIn', 'Wordbox', 'STAR', 'Remote Config'];

const errors = [];
const warnings = [];

function parse(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const meta = {};
  let block = null;
  if (match) {
    for (const line of match[1].split(/\r?\n/)) {
      const item = line.match(/^\s+-\s+(.*)$/);
      if (item && block) {
        meta[block].push(item[1].trim().replace(/^["']|["']$/g, ''));
        continue;
      }
      const kv = line.match(/^([\w-]+):\s*(.*)$/);
      if (!kv) continue;
      const [, key, value] = kv;
      if (value === '') {
        block = key;
        meta[key] = [];
        continue;
      }
      block = null;
      const arr = value.match(/^\[(.*)\]$/);
      meta[key] = arr
        ? arr[1].split(',').map((part) => part.trim().replace(/^["']|["']$/g, '')).filter(Boolean)
        : value.trim().replace(/^["']|["']$/g, '');
    }
  }
  return { meta, body: match ? raw.slice(match[0].length) : raw };
}

function readDir(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
    .map((file) => {
      const full = join(dir, file);
      return { file: full, ...parse(readFileSync(full, 'utf8')) };
    });
}

function readFile(file) {
  return { file, ...parse(readFileSync(file, 'utf8')) };
}

const clean = (value) => value
  .replace(/\{\{[<%][\s\S]*?[>%]\}\}/g, ' ')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/<[^>]+>/g, ' ');

const words = (value) => (value.match(/[A-Za-zÀ-ÿ0-9]+/g) || []).length;
const images = (body) => [...body.matchAll(/\{\{<\s*img\s+src="([^"]+)"/g)].map((m) => m[1]).sort();
const alts = (body) => [...body.matchAll(/\{\{<\s*img\s+[^>]*alt="([^"]*)"/g)].map((m) => m[1]);
const headings = (body) => (clean(body).match(/^## /gm) || []).length;
const numbers = (body) => [...new Set(clean(body).match(/\b\d[\d.,]*\b/g) || [])];
const lastCommit = (file) => {
  try {
    return Number(execFileSync('git', ['log', '-1', '--format=%ct', '--', file], { encoding: 'utf8' }).trim()) || 0;
  } catch {
    return 0;
  }
};

function pairKey(page, section) {
  return page.meta.translationKey || (page.file.endsWith('_index.md') ? 'index:' + section : page.file.split(/[\\/]/).pop().replace(/\.md$/, ''));
}

const pairs = [];

for (const section of SECTIONS) {
  const esPages = readDir(section.es);
  const enPages = readDir(section.en);
  const esIndex = readFile(join(section.es, '_index.md'));
  const enIndex = readFile(join(section.en, '_index.md'));
  pairs.push({ key: pairKey(esIndex, section.name), type: 'index', section: section.name, es: esIndex, en: enIndex });

  const enByKey = new Map(enPages.map((page) => [pairKey(page, section.name), page]));
  for (const page of esPages) {
    const key = pairKey(page, section.name);
    pairs.push({ key, type: section.type, section: section.name, es: page, en: enByKey.get(key) || null });
    enByKey.delete(key);
  }
  for (const [key, page] of enByKey) {
    pairs.push({ key, type: section.type, section: section.name, es: null, en: page });
  }
}

for (const page of PAGES) {
  pairs.push({ key: page.key, type: page.type, section: 'páginas', es: readFile(page.es), en: readFile(page.en) });
}

for (const pair of pairs) {
  const label = `«${pair.key}»`;
  if (!pair.es) { errors.push(`Falta la versión en español de ${label}.`); continue; }
  if (!pair.en) { errors.push(`Falta la versión en inglés de ${label}.`); continue; }

  for (const field of REQUIRED[pair.type] || REQUIRED.page) {
    for (const side of ['es', 'en']) {
      const value = pair[side].meta[field];
      if (!value || (Array.isArray(value) && !value.length)) {
        errors.push(`${label}: falta «${field}» en ${side.toUpperCase()}.`);
      }
    }
  }

  const es = pair.es;
  const en = pair.en;

  for (const side of ['es', 'en']) {
    const stamp = pair[side].meta.translatedAt;
    if (stamp && !/^\d{4}-\d{2}-\d{2}$/.test(String(stamp))) {
      errors.push(`${label}: translatedAt inválido en ${side.toUpperCase()} (usa YYYY-MM-DD).`);
    }
  }

  if (en.meta.translatedAt && es.meta.date && String(en.meta.translatedAt) < String(es.meta.date)) {
    warnings.push(`${label}: translatedAt (${en.meta.translatedAt}) es anterior a la fecha del original (${es.meta.date}).`);
  }

  if (pair.key !== 'home' && es.meta.title && es.meta.title === en.meta.title) {
    warnings.push(`${label}: el título en inglés es idéntico al español.`);
  }

  if (pair.type === 'article' && es.meta.date !== en.meta.date) {
    errors.push(`${label}: fechas distintas (ES ${es.meta.date}, EN ${en.meta.date}).`);
  }

  const hEs = headings(es.body);
  const hEn = headings(en.body);
  if (hEs !== hEn) {
    const message = `${label}: ${hEs} secciones en ES y ${hEn} en EN.`;
    if (pair.type === 'article') errors.push(message); else warnings.push(message);
  }

  for (const [field, name] of [['learnings', 'aprendizajes'], ['scope', 'puntos de alcance'], ['particulars', 'particularidades']]) {
    const nEs = (es.meta[field] || []).length;
    const nEn = (en.meta[field] || []).length;
    if (nEs !== nEn) errors.push(`${label}: ${nEs} ${name} en ES y ${nEn} en EN.`);
  }

  const iEs = images(es.body).join('|');
  const iEn = images(en.body).join('|');
  if (iEs !== iEn) errors.push(`${label}: las imágenes no coinciden entre idiomas.`);

  const altEs = alts(es.body);
  const altEn = alts(en.body);
  altEs.forEach((alt, index) => {
    if (alt && altEn[index] && alt === altEn[index]) {
      warnings.push(`${label}: el alt de la imagen ${index + 1} es idéntico en ambos idiomas.`);
    }
  });

  const enClean = clean(en.body);
  let stripped = enClean;
  for (const noun of PROPER) stripped = stripped.split(noun).join('');
  const accents = stripped.match(/[áéíóúñ¿¡]/gi);
  if (accents) errors.push(`${label}: el inglés conserva caracteres del español (${[...new Set(accents)].join(' ')}).`);

  const leftover = SPANISH.filter((word) => new RegExp(`\\b${word}\\b`, 'i').test(enClean));
  if (leftover.length) errors.push(`${label}: palabras en español dentro del inglés: ${leftover.join(', ')}.`);

  const hits = BANNED.filter((phrase) => enClean.toLowerCase().includes(phrase));
  if (hits.length) warnings.push(`${label}: frases marcadas de IA: ${hits.join(', ')}.`);

  for (const side of ['es', 'en']) {
    const desc = String(pair[side].meta.description || '');
    if (desc.length > 160) warnings.push(`${label}: la descripción en ${side.toUpperCase()} tiene ${desc.length} caracteres.`);
  }

  if (pair.type === 'article') {
    const wEs = words(clean(es.body));
    const wEn = words(clean(en.body));
    if (wEs && (wEn / wEs < 0.6 || wEn / wEs > 1.6)) {
      warnings.push(`${label}: el inglés tiene ${wEn} palabras frente a ${wEs} del español.`);
    }
    const missing = numbers(es.body).filter((number) => !enClean.includes(number));
    if (missing.length) warnings.push(`${label}: cifras que no aparecen en inglés: ${missing.join(', ')}.`);
  }

  const esTime = lastCommit(es.file);
  const enTime = lastCommit(en.file);
  if (esTime && enTime && esTime > enTime + 86400) {
    const esDate = new Date(esTime * 1000).toISOString().slice(0, 10);
    const enDate = new Date(enTime * 1000).toISOString().slice(0, 10);
    warnings.push(`${label}: el inglés está atrasado (ES ${esDate}, EN ${enDate}).`);
  }
}

function tomlKeys(file) {
  const keys = new Map();
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([\w]+)\s*=\s*"(.*)"/);
    if (match) keys.set(match[1], match[2]);
  }
  return keys;
}

const i18nEs = tomlKeys('i18n/es.toml');
const i18nEn = tomlKeys('i18n/en.toml');
for (const key of i18nEs.keys()) if (!i18nEn.has(key)) errors.push(`i18n: falta «${key}» en inglés.`);
for (const key of i18nEn.keys()) if (!i18nEs.has(key)) errors.push(`i18n: falta «${key}» en español.`);
for (const [key, value] of i18nEn) if (!value.trim()) warnings.push(`i18n: «${key}» está vacío en inglés.`);

const counts = pairs.reduce((acc, pair) => {
  acc[pair.type] = (acc[pair.type] || 0) + 1;
  return acc;
}, {});
const complete = pairs.filter((pair) => pair.es && pair.en).length;

console.log(`\nPares revisados: ${complete}/${pairs.length} (${Object.entries(counts).map(([type, count]) => `${type}: ${count}`).join(', ')})`);
console.log(`i18n: ${i18nEs.size} claves ES · ${i18nEn.size} claves EN\n`);

for (const item of warnings) console.log(`  aviso   ${item}`);
for (const item of errors) console.log(`  error   ${item}`);
if (!warnings.length && !errors.length) console.log('  Todo en orden.');
console.log('');

process.exit(errors.length ? 1 : 0);

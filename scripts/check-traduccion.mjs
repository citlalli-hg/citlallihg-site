#!/usr/bin/env node
/**
 * Estándar de traducción del sitio.
 *
 * Cada pieza existe en español y en inglés, emparejadas por `translationKey`.
 * Este verificador no juzga estilo: comprueba que el par exista, que la
 * estructura coincida y que no haya español dentro del inglés.
 *
 * Sale con código 1 si hay errores (bloquea la publicación).
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ES_DIR = 'content/es/escritos';
const EN_DIR = 'content/en/writing';
const REQUIRED = ['title', 'description', 'date', 'translationKey'];

const BANNED = ['delve', 'tapestry', 'seamless', 'leverage', 'robust', 'in today’s', "it's not just", 'at the end of the day', 'game-changer', 'dive into', 'unlock', 'elevate'];
const SPANISH = ['investigación', 'embudo', 'pantalla', 'usuario', 'usuarios', 'suscripción', 'hipótesis', 'hallazgo', 'evidencia', 'métrica', 'lanzamiento', 'iteración', 'alcance', 'requisito', 'accesibilidad', 'negocio', 'solución', 'decisión', 'equipo'];
const PROPER_NOUNS = ['Hernández', 'México'];

const read = (dir) => existsSync(dir)
  ? readdirSync(dir).filter(f => f.endsWith('.md') && !f.startsWith('_')).map(f => {
      const raw = readFileSync(join(dir, f), 'utf8');
      const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      const meta = {};
      if (m) for (const line of m[1].split(/\r?\n/)) {
        const kv = line.match(/^([\w-]+):\s*(.*)$/);
        if (!kv) continue;
        const [, key, value] = kv;
        const arr = value.match(/^\[(.*)\]$/);
        meta[key] = arr
          ? arr[1].split(',').map(s => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean)
          : value.trim().replace(/^["']|["']$/g, '');
      }
      return { file: f, raw, meta, body: m ? raw.slice(m[0].length) : raw };
    })
  : [];

const clean = (s) => s
  .replace(/\{\{[<%][\s\S]*?[>%]\}\}/g, ' ')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/<[^>]+>/g, ' ');

const words = (s) => (s.match(/[A-Za-zÀ-ÿ0-9]+/g) || []).length;
const imageSources = (s) => [...s.matchAll(/\{\{<\s*img\s+src="([^"]+)"/g)].map(m => m[1]).sort();
const linkTargets = (s) => [...s.matchAll(/\]\(([^)\s]+)\)/g)].map(m => m[1]).sort();

const errors = [];
const warnings = [];

const es = read(ES_DIR);
const en = read(EN_DIR);
const keyOf = (p) => p.meta.translationKey || p.file.replace(/\.md$/, '');
const esByKey = new Map(es.map(p => [keyOf(p), p]));
const enByKey = new Map(en.map(p => [keyOf(p), p]));

const report = (list, label) => { for (const item of list) console.log(`  ${label}  ${item}`); };

// 1. Campos obligatorios y pares completos
for (const [dir, pages] of [['ES', es], ['EN', en]]) {
  for (const p of pages) {
    for (const field of REQUIRED) {
      if (!p.meta[field] || (Array.isArray(p.meta[field]) && !p.meta[field].length)) {
        errors.push(`${dir} «${p.meta.title || p.file}»: falta el campo obligatorio «${field}».`);
      }
    }
  }
}
for (const p of es) {
  if (!enByKey.has(keyOf(p))) errors.push(`Falta la versión en inglés de «${p.meta.title || p.file}» (translationKey: ${keyOf(p)}).`);
}
for (const p of en) {
  if (!esByKey.has(keyOf(p))) errors.push(`La versión en inglés «${p.meta.title || p.file}» no tiene original en español (translationKey: ${keyOf(p)}).`);
}

// 2. Coherencia del par
for (const [key, p] of esByKey) {
  const q = enByKey.get(key);
  if (!q) continue;

  if (p.meta.date !== q.meta.date) {
    errors.push(`«${key}»: fechas distintas (ES ${p.meta.date}, EN ${q.meta.date}).`);
  }
  if (p.meta.title && p.meta.title === q.meta.title) {
    warnings.push(`«${key}»: el título en inglés es idéntico al español; revisa si quedó sin traducir.`);
  }
  if (Array.isArray(p.meta.temas) && Array.isArray(q.meta.temas) && p.meta.temas.length !== q.meta.temas.length) {
    warnings.push(`«${key}»: ${p.meta.temas.length} temas en ES y ${q.meta.temas.length} en EN.`);
  }
  const desc = String(q.meta.description || '');
  if (desc.length > 160) warnings.push(`«${key}»: la descripción en inglés tiene ${desc.length} caracteres (máximo recomendado 160).`);
  if (Boolean(p.meta.demo) !== Boolean(q.meta.demo)) {
    warnings.push(`«${key}»: la marca «demo» no coincide entre idiomas.`);
  }

  const hES = (clean(p.body).match(/^## /gm) || []).length;
  const hEN = (clean(q.body).match(/^## /gm) || []).length;
  if (hES !== hEN) errors.push(`«${key}»: ${hES} secciones en ES y ${hEN} en EN.`);

  const iES = imageSources(p.body).join('|');
  const iEN = imageSources(q.body).join('|');
  if (iES !== iEN) errors.push(`«${key}»: las imágenes no coinciden entre idiomas.`);

  const lES = linkTargets(p.body).join('|');
  const lEN = linkTargets(q.body).join('|');
  if (lES !== lEN) warnings.push(`«${key}»: los enlaces no coinciden entre idiomas.`);

  const wES = words(clean(p.body));
  const wEN = words(clean(q.body));
  if (wES && (wEN / wES < 0.6 || wEN / wES > 1.6)) {
    warnings.push(`«${key}»: el inglés tiene ${wEN} palabras frente a ${wES} del español; revisa omisiones o relleno.`);
  }

  const eb = clean(p.body);
  const enb = clean(q.body);
  const missing = [...new Set(eb.match(/\b\d[\d.,]*\b/g) || [])].filter(n => !enb.includes(n));
  if (missing.length) warnings.push(`«${key}»: cifras que no aparecen en inglés: ${missing.join(', ')}.`);

  let stripped = enb;
  for (const noun of PROPER_NOUNS) stripped = stripped.split(noun).join('');
  const accents = stripped.match(/[áéíóúñ¿¡]/gi);
  if (accents) errors.push(`«${key}»: el inglés conserva caracteres del español (${[...new Set(accents)].join(' ')}).`);

  const leftover = SPANISH.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(enb));
  if (leftover.length) errors.push(`«${key}»: palabras en español dentro del inglés: ${leftover.join(', ')}.`);

  const hits = BANNED.filter(b => enb.toLowerCase().includes(b));
  if (hits.length) warnings.push(`«${key}»: frases marcadas de IA: ${hits.join(', ')}.`);
}

const pairs = [...esByKey.keys()].filter(k => enByKey.has(k)).length;
console.log(`\nPares revisados: ${pairs} (ES ${es.length}, EN ${en.length})\n`);
report(warnings, 'aviso ');
report(errors, 'error ');
if (!warnings.length && !errors.length) console.log('  Todo en orden.');
console.log('');
process.exit(errors.length ? 1 : 0);

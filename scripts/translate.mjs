#!/usr/bin/env node
/**
 * Fase 3: borrador de traducción ES → EN con Claude y revisión posterior.
 *
 * Nunca escribe dentro de content/: deja el borrador en drafts/en/ para que
 * Claude o una persona lo revisen antes de moverlo.
 *
 * Uso:
 *   node scripts/translate.mjs content/es/escritos/foo.md
 *   node scripts/translate.mjs content/es/escritos/foo.md --brief
 *   node scripts/translate.mjs content/es/escritos/foo.md --review drafts/en/writing/foo.md
 *
 * Variables:
 *   ANTHROPIC_API_KEY   clave de Anthropic (sin ella, genera el brief)
 *   ANTHROPIC_MODEL     modelo, por defecto claude-sonnet-4-5
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';

const args = process.argv.slice(2);
const source = args.find((arg) => !arg.startsWith('--'));
const outIndex = args.indexOf('--out');
const reviewIndex = args.indexOf('--review');
const briefOnly = args.includes('--brief') || !process.env.ANTHROPIC_API_KEY;
const reviewPath = reviewIndex >= 0 ? args[reviewIndex + 1] : null;
const outPath = outIndex >= 0 ? args[outIndex + 1] : null;
const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-5';
const apiKey = process.env.ANTHROPIC_API_KEY;

if (!source) {
  console.error('Uso: node scripts/translate.mjs <archivo-es> [--brief] [--out ruta] [--review borrador]');
  process.exit(1);
}
if (!existsSync(source)) {
  console.error('No existe el archivo: ' + source);
  process.exit(1);
}

const SECTIONS = {
  escritos: { en: 'writing', type: 'article' },
  casos: { en: 'work', type: 'case' },
  servicios: { en: 'services', type: 'service' }
};

const PAGES = {
  '_index': { en: '_index', type: 'index' },
  'sobre-mi': { en: 'about', type: 'page' },
  'contacto': { en: 'contact', type: 'page' },
  'glosario': { en: 'glossary', type: 'page' }
};

const PROPER = ['Hernández', 'México', 'Citlallihg', 'Behance', 'Medium', 'LinkedIn', 'Wordbox', 'STAR', 'Remote Config'];

function parse(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const meta = {};
  let block = null;
  if (match) {
    for (const line of match[1].split(/\r?\n/)) {
      const item = line.match(/^\s+-\s+(.*)$/);
      if (item && block) { meta[block].push(item[1].trim().replace(/^["']|["']$/g, '')); continue; }
      const kv = line.match(/^([\w-]+):\s*(.*)$/);
      if (!kv) continue;
      const [, key, value] = kv;
      if (value === '') { block = key; meta[key] = []; continue; }
      block = null;
      const arr = value.match(/^\[(.*)\]$/);
      meta[key] = arr ? arr[1].split(',').map((part) => part.trim().replace(/^["']|["']$/g, '')).filter(Boolean) : value.trim().replace(/^["']|["']$/g, '');
    }
  }
  return { meta, body: match ? raw.slice(match[0].length) : raw };
}

function serialize(meta) {
  const lines = ['---'];
  for (const [key, value] of Object.entries(meta)) {
    if (value === undefined || value === null || value === '') continue;
    if (Array.isArray(value)) {
      if (!value.length) continue;
      lines.push(key + ': [' + value.map((item) => JSON.stringify(String(item))).join(', ') + ']');
    } else if (['date', 'translatedAt', 'weight'].includes(key)) {
      lines.push(key + ': ' + value);
    } else {
      lines.push(key + ': ' + JSON.stringify(String(value)));
    }
  }
  lines.push('---');
  return lines.join('\n');
}

function walk(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function urlFor(file, root) {
  const rel = file.replace(/\\/g, '/').replace(root + '/', '').replace(/\.md$/, '');
  if (rel === '_index') return '/';
  if (rel.endsWith('/_index')) return '/' + rel.slice(0, -'/_index'.length) + '/';
  return '/' + rel + '/';
}

function targetFor(file) {
  const esRoot = 'content/es';
  const rel = file.replace(/\\/g, '/').replace(esRoot + '/', '');
  const parts = rel.split('/');
  if (parts.length === 1) {
    const page = PAGES[parts[0].replace(/\.md$/, '')];
    if (!page) throw new Error('No sé a qué página corresponde ' + file);
    return { path: 'content/en/' + page.en + '.md', type: page.type };
  }
  const section = SECTIONS[parts[0]];
  if (!section) throw new Error('No sé a qué sección corresponde ' + file);
  const isIndex = parts[parts.length - 1] === '_index.md';
  return { path: 'content/en/' + section.en + '/' + parts.slice(1).join('/'), type: isIndex ? 'index' : section.type };
}

const sourceRaw = readFileSync(source, 'utf8');
const sourceDoc = parse(sourceRaw);
const target = targetFor(source);

function existingTargetPath(translationKey) {
  for (const file of walk('content/en')) {
    const doc = parse(readFileSync(file, 'utf8'));
    if (translationKey && doc.meta.translationKey === translationKey) return file;
  }
  return null;
}

const existing = existingTargetPath(sourceDoc.meta.translationKey);
const targetPath = existing || target.path;

const glossaryPath = 'docs/glosario-traduccion.md';
const glossary = existsSync(glossaryPath) ? readFileSync(glossaryPath, 'utf8') : '';

const pairLinks = [];
const esFiles = walk('content/es');
const enByKey = new Map();
for (const file of walk('content/en')) {
  const doc = parse(readFileSync(file, 'utf8'));
  if (doc.meta.translationKey) enByKey.set(doc.meta.translationKey, file);
}
for (const file of esFiles) {
  const doc = parse(readFileSync(file, 'utf8'));
  const en = enByKey.get(doc.meta.translationKey);
  if (en) pairLinks.push('- ' + urlFor(file, 'content/es') + ' → ' + urlFor(en, 'content/en'));
}
pairLinks.push('- /escritos/ → /en/writing/', '- /casos/ → /en/work/', '- /servicios/ → /en/services/', '- /glosario/ → /en/glossary/', '- /sobre-mi/ → /en/about/', '- /contacto/ → /en/contact/');

const typeFields = {
  article: 'title, description, themes (array)',
  case: 'title, description, tags (array), role, result, resultLabel, resultDetail',
  service: 'title, description, seoTitle, eyebrow, deliverables (array)',
  page: 'title, description, seoTitle, eyebrow',
  index: 'title, description, seoTitle'
};

const schema = `{
  "title": "...",
  "description": "...",
  "seoTitle": "...",
  "eyebrow": "...",
  "themes": ["..."],
  "tags": ["..."],
  "deliverables": ["..."],
  "role": "...",
  "result": "...",
  "resultLabel": "...",
  "resultDetail": "...",
  "body": "Markdown completo, con shortcodes intactos y alt traducidos"
}`;

const system = `Eres traductor profesional de español a inglés para Citlallihg, el sitio de Citlalli Hernández (diseñadora de producto y UX en México).
Reglas:
- Traduce, no transcreas: conserva la voz directa, el criterio y el humor seco.
- Nada de clichés de IA: delve, leverage, seamless, robust, game-changer, unlock, elevate.
- Mantén cifras, fechas, nombres propios y nombres de producto.
- Sentence case en títulos; voz activa; frases cortas.
- Conserva los shortcodes de Hugo ({{< img >}}, {{< nota >}}, etc.) y el mismo número de secciones ##.
- Traduce los alt de las imágenes; no cambies los src.
- Los enlaces internos deben apuntar a la página en inglés equivalente.
- Devuelve SOLO un objeto JSON válido, sin markdown alrededor ni explicaciones.`;

const user = `Traduce este contenido al inglés.

TIPO: ${target.type}
CAMPOS A TRADUCIR: ${typeFields[target.type]}

FRONT MATTER EN ESPAÑOL:
${JSON.stringify(sourceDoc.meta, null, 2)}

CUERPO EN ESPAÑOL:
${sourceDoc.body}

GLOSARIO Y ESTILO:
${glossary}

EQUIVALENCIAS DE ENLACES INTERNOS:
${pairLinks.join('\n')}

DEVUELVE EXACTAMENTE ESTE JSON:
${schema}

No incluyas \`\`\`json. No agregues campos fuera del esquema.`;

function draftPath() {
  if (outPath) return outPath;
  return join('drafts/en', targetPath.replace(/\\/g, '/').replace(/^content\/en\//, ''));
}

function writePrompt(promptPath, text) {
  mkdirSync(dirname(promptPath), { recursive: true });
  writeFileSync(promptPath, text + '\n', 'utf8');
}

async function callClaude(systemPrompt, userPrompt) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model,
      max_tokens: 12000,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }]
    })
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error('Anthropic ' + response.status + ': ' + text.slice(0, 300));
  }
  const data = await response.json();
  return data.content.map((item) => item.text || '').join('\n');
}

function extractJson(text) {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end < start) throw new Error('La respuesta no contiene JSON.');
  return JSON.parse(text.slice(start, end + 1));
}

function validate(body) {
  const issues = [];
  const esHeadings = (sourceDoc.body.match(/^## /gm) || []).length;
  const enHeadings = (body.match(/^## /gm) || []).length;
  if (esHeadings !== enHeadings) issues.push(`Secciones: ${esHeadings} en ES y ${enHeadings} en EN.`);
  const esImages = [...sourceDoc.body.matchAll(/\{\{<\s*img\s+src="([^"]+)"/g)].map((m) => m[1]);
  const enImages = [...body.matchAll(/\{\{<\s*img\s+src="([^"]+)"/g)].map((m) => m[1]);
  if (esImages.join('|') !== enImages.join('|')) issues.push('Las imágenes no coinciden.');
  const esNotas = (sourceDoc.body.match(/\{\{<\s*nota\s*>\}\}/g) || []).length;
  const enNotas = (body.match(/\{\{<\s*nota\s*>\}\}/g) || []).length;
  if (esNotas !== enNotas) issues.push('Los bloques nota no coinciden.');
  let stripped = body;
  for (const noun of PROPER) stripped = stripped.split(noun).join('');
  if (/[áéíóúñ¿¡]/i.test(stripped)) issues.push('El borrador conserva caracteres del español.');
  return issues;
}

function validateMeta(meta) {
  const issues = [];
  const fields = ['title', 'description', 'seoTitle', 'eyebrow', 'role', 'result', 'result_label', 'result_detail'];
  for (const field of fields) {
    const value = meta[field];
    if (typeof value !== 'string') continue;
    let stripped = value;
    for (const noun of PROPER) stripped = stripped.split(noun).join('');
    if (/[áéíóúñ¿¡]/i.test(stripped)) issues.push(`El campo ${field} conserva español.`);
  }
  for (const field of ['temas', 'tags', 'deliverables']) {
    for (const item of meta[field] || []) {
      let stripped = String(item);
      for (const noun of PROPER) stripped = stripped.split(noun).join('');
      if (/[áéíóúñ¿¡]/i.test(stripped)) issues.push(`El campo ${field} conserva español: ${item}`);
    }
  }
  return issues;
}

async function translate() {
  if (briefOnly) {
    const promptPath = draftPath().replace(/\.md$/, '') + '.prompt.md';
    writePrompt(promptPath, system + '\n\n---\n\n' + user);
    console.log('Brief de traducción: ' + promptPath);
    console.log('Sin ANTHROPIC_API_KEY no se llama a Claude. Pásale el brief al agente revisor.');
    return;
  }

  const text = await callClaude(system, user);
  const draft = extractJson(text);
  if (!draft.title || !draft.body) throw new Error('El borrador no trae title y body.');

  const meta = { ...sourceDoc.meta };
  meta.title = draft.title;
  meta.description = draft.description || meta.description;
  if (draft.seoTitle) meta.seoTitle = draft.seoTitle; else delete meta.seoTitle;
  if (draft.eyebrow) meta.eyebrow = draft.eyebrow; else delete meta.eyebrow;
  if (draft.themes) meta.temas = draft.themes;
  if (draft.tags) meta.tags = draft.tags;
  if (draft.deliverables) meta.deliverables = draft.deliverables;
  if (draft.role) meta.role = draft.role;
  if (draft.result) meta.result = draft.result;
  if (draft.resultLabel) meta.result_label = draft.resultLabel;
  if (draft.resultDetail) meta.result_detail = draft.resultDetail;
  meta.translatedAt = new Date().toISOString().slice(0, 10);
  delete meta.draft;

  const output = serialize(meta) + '\n\n' + draft.body.trim() + '\n';
  const destination = draftPath();
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, output, 'utf8');

  const issues = [...validateMeta(meta), ...validate(draft.body)];
  console.log('Borrador: ' + destination);
  console.log('Modelo: ' + model);
  if (issues.length) {
    console.log('\nRevisar antes de mover:');
    for (const issue of issues) console.log('  - ' + issue);
  } else {
    console.log('Validación estructural: sin avisos.');
  }
  console.log('\nSiguiente: revisar con Claude y mover a ' + targetPath);
}

async function review() {
  if (!reviewPath || !existsSync(reviewPath)) {
    console.error('Indica un borrador existente con --review <ruta>.');
    process.exit(1);
  }
  const draft = readFileSync(reviewPath, 'utf8');
  const reviewSystem = `Eres editor bilingüe ES→EN del sitio de Citlallihg. Revisas una traducción contra el original en español.
Busca: omisiones, cambios de sentido, calcos, español residual, alt sin traducir, enlaces al idioma equivocado, clichés de IA y pérdida de voz.
Devuelve SOLO JSON válido: {"verdict":"ok"|"issues","issues":[{"severity":"alta"|"media"|"baja","quote":"...","suggestion":"..."}]}`;
  const reviewUser = `ORIGINAL EN ESPAÑOL:\n${sourceRaw}\n\nBORRADOR EN INGLÉS:\n${draft}\n\nGLOSARIO:\n${glossary}`;

  if (briefOnly) {
    const path = draftPath().replace(/\.md$/, '') + '.review-prompt.md';
    writePrompt(path, reviewSystem + '\n\n---\n\n' + reviewUser);
    console.log('Brief de revisión: ' + path);
    return;
  }

  const text = await callClaude(reviewSystem, reviewUser);
  const result = extractJson(text);
  const lines = ['# Revisión de traducción', '', 'Veredicto: ' + result.verdict, ''];
  for (const issue of result.issues || []) {
    lines.push(`- **${issue.severity}** «${issue.quote}» → ${issue.suggestion}`);
  }
  const path = draftPath().replace(/\.md$/, '') + '.review.md';
  writePrompt(path, lines.join('\n'));
  console.log('Revisión: ' + path);
  console.log('Veredicto: ' + result.verdict + ' · ' + (result.issues || []).length + ' observaciones');
}

try {
  if (reviewPath) await review();
  else await translate();
} catch (error) {
  console.error('Error: ' + error.message);
  process.exit(1);
}

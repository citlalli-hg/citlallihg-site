import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');
const SITE = (process.env.SITE_URL || 'https://citlallihg.com').replace(/\/$/, '');
const SITE_TITLE = 'Citlallihg';
const SITE_DESC = 'Citlalli Hernández, diseñadora de producto y UX. Casos, escritos y estrategia de producto.';

const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–',
  hellip: '…', aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ',
  Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú', Ntilde: 'Ñ',
  laquo: '«', raquo: '»', middot: '·', bull: '•', deg: '°', times: '×', copy: '©', reg: '®'
};

function decodeEntities(value) {
  return String(value)
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-zA-Z]+);/g, (m, name) => ENTITIES[name] || m);
}

function attr(tag, name) {
  const match = tag.match(new RegExp(name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i'));
  return decodeEntities(match ? (match[1] ?? match[2] ?? match[3] ?? '') : '');
}

function absolute(href, base) {
  try {
    return new URL(href, base).href;
  } catch {
    return href;
  }
}

function inline(value) {
  return value
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
    .replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, '*$1*')
    .replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, '*$1*')
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`')
    .replace(/<[^>]+>/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function listItems(value, marker) {
  return value.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, item) => {
    return marker + ' ' + inline(item).replace(/\n+/g, ' ') + '\n';
  });
}

function htmlToMarkdown(html, pageUrl) {
  let source = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|noscript|template)[\s\S]*?<\/\1>/gi, '')
    .replace(/<select[^>]*>[\s\S]*?<\/select>/gi, '')
    .replace(/<div[^>]*class="?intro-veil[^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<div[^>]*class="?hero-meta[^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<p[^>]*class="?standfirst[^>]*>[\s\S]*?<\/p>/gi, '')
    .replace(/<p[^>]*class="?article-note[^>]*>[\s\S]*?<\/p>/gi, '')
    .replace(/<footer[^>]*class="?article-foot[^>]*>[\s\S]*?<\/footer>/gi, '')
    .replace(/<source[^>]*>/gi, '');

  source = source.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/gi, (_, code) => {
    const text = decodeEntities(code.replace(/<[^>]+>/g, '')).trim();
    return '\n```\n' + text + '\n```\n\n';
  });

  source = source.replace(/<figure[^>]*>([\s\S]*?)<\/figure>/gi, (_, figure) => {
    const image = figure.match(/<img[^>]*>/i);
    const caption = figure.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i);
    let out = '';
    if (image) {
      const alt = attr(image[0], 'alt');
      if (alt) out = `![${inline(alt)}](${absolute(attr(image[0], 'src'), pageUrl)})`;
    }
    if (caption) {
      const text = inline(caption[1]).replace(/\n+/g, ' ');
      if (text) out += (out ? '\n\n' : '') + '*' + text + '*';
    }
    return '\n' + out + '\n\n';
  });

  source = source.replace(/<img[^>]*>/gi, (tag) => {
    const alt = attr(tag, 'alt');
    if (!alt) return '';
    return `![${inline(alt)}](${absolute(attr(tag, 'src'), pageUrl)})`;
  });

  source = source.replace(/<a\b[^>]*href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a>/gi, (_, q1, q2, q3, text) => {
    const href = q1 ?? q2 ?? q3 ?? '';
    const label = inline(text);
    if (!label) return '';
    return `[${label}](${absolute(href, pageUrl)})`;
  });

  source = source.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, text) => {
    return '\n' + '#'.repeat(Number(level)) + ' ' + inline(text) + '\n\n';
  });

  source = source.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, text) => {
    const body = inline(text).replace(/\n+/g, '\n> ');
    return '\n> ' + body + '\n\n';
  });

  source = source.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_, items) => '\n' + listItems(items, '-') + '\n');
  source = source.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, items) => '\n' + listItems(items, '1.') + '\n');

  source = source.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, text) => '\n' + inline(text) + '\n\n');
  source = source.replace(/<dt[^>]*>([\s\S]*?)<\/dt>/gi, (_, text) => '**' + inline(text) + '**\n');
  source = source.replace(/<dd[^>]*>([\s\S]*?)<\/dd>/gi, (_, text) => inline(text) + '\n');
  source = source.replace(/<hr[^>]*>/gi, '\n---\n\n');
  source = source.replace(/<br\s*\/?>/gi, '\n');
  source = source.replace(/<[^>]+>/g, '');

  return decodeEntities(source)
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name === 'index.html') out.push(full);
  }
  return out;
}

function groupFor(url) {
  const pathname = new URL(url).pathname;
  if (pathname === '/') return 'Inicio';
  if (pathname.startsWith('/servicios') || pathname.startsWith('/en/services')) return 'Servicios';
  if (pathname.startsWith('/casos') || pathname.startsWith('/en/work')) return 'Casos';
  if (pathname.startsWith('/escritos') || pathname.startsWith('/en/writing')) return 'Escritos';
  if (pathname.startsWith('/glosario') || pathname.startsWith('/en/glossary')) return 'Glosario';
  if (pathname.startsWith('/en/')) return 'English';
  return 'Páginas';
}

const pages = [];

for (const file of walk(PUBLIC)) {
  const html = fs.readFileSync(file, 'utf8');
  const main = html.match(/<main\b[^>]*id\s*=\s*["']?contenido["']?[^>]*>([\s\S]*?)<\/main>/i);
  if (!main) continue;

  const relative = path.relative(PUBLIC, file).replace(/\\/g, '/');
  const dir = path.posix.dirname(relative);
  const url = SITE + '/' + (dir === '.' ? '' : dir + '/');
  const mdUrl = url + 'index.md';

  const titleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const h1Tag = main[1].match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = inline(h1Tag ? h1Tag[1] : titleTag ? titleTag[1].split(' · ')[0] : '');
  const description = attr(html.match(/<meta[^>]*name\s*=\s*["']?description["']?[^>]*>/i)?.[0] || '', 'content');
  const lang = html.match(/<html[^>]*lang\s*=\s*["']?([a-zA-Z-]+)/i)?.[1] || 'es-MX';
  const time = main[1].match(/<time[^>]*datetime\s*=\s*["']([^"']+)["']/i)?.[1]
    || html.match(/article:published_time"\s+content\s*=\s*["']([^"']+)["']/i)?.[1]
    || '';

  let body = htmlToMarkdown(main[1], url);
  if (!body) continue;

  const bodyLines = body.split('\n');
  const titleIndex = bodyLines.findIndex((line, index) => index < 12 && line.trim() === '# ' + title);
  if (titleIndex >= 0) {
    bodyLines.splice(titleIndex, 1);
    if (bodyLines[titleIndex] === '') bodyLines.splice(titleIndex, 1);
    body = bodyLines.join('\n');
  }

  const markdown = [
    '# ' + (title || SITE_TITLE),
    '',
    description ? '> ' + description : '',
    '',
    '- URL: ' + url,
    '- Idioma: ' + lang,
    time ? '- Publicado: ' + time.slice(0, 10) : '',
    '',
    '---',
    '',
    body
  ].filter((line, index, all) => !(line === '' && all[index - 1] === '')).join('\n');

  fs.writeFileSync(path.join(path.dirname(file), 'index.md'), markdown + '\n', 'utf8');
  pages.push({ url, mdUrl, title, description, lang, group: groupFor(url), markdown });
}

pages.sort((a, b) => a.url.localeCompare(b.url));

const groups = ['Inicio', 'Servicios', 'Casos', 'Escritos', 'Glosario', 'Páginas', 'English'];
const lines = [
  '# ' + SITE_TITLE,
  '',
  '> ' + SITE_DESC,
  '',
  'Sitio: ' + SITE + '/',
  'Markdown completo: ' + SITE + '/llms-full.txt',
  ''
];

for (const group of groups) {
  const items = pages.filter((page) => page.group === group);
  if (!items.length) continue;
  lines.push('## ' + group, '');
  for (const item of items) {
    const suffix = item.description ? ': ' + item.description : '';
    lines.push(`- [${item.title}](${item.mdUrl})${suffix}`);
  }
  lines.push('');
}

fs.writeFileSync(path.join(PUBLIC, 'llms.txt'), lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n', 'utf8');

const full = [
  '# ' + SITE_TITLE + ' — contenido completo',
  '',
  '> ' + SITE_DESC,
  '',
  'Generado: ' + new Date().toISOString().slice(0, 10),
  '',
  '---'
];

for (const page of pages) {
  full.push('', page.markdown, '', '---');
}

fs.writeFileSync(path.join(PUBLIC, 'llms-full.txt'), full.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n', 'utf8');

if (!pages.length) {
  console.error('No se generó ningún Markdown: revisa que public/ tenga páginas con <main id="contenido">.');
  process.exit(1);
}

console.log(`Markdown por página: ${pages.length}`);
console.log(`llms.txt: ${lines.length} líneas`);
console.log(`llms-full.txt: ${full.join('\n').length} caracteres`);

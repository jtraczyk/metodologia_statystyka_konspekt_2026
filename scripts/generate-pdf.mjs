/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Generates the unified, print-ready course compendium PDF:
 *   ./zasoby/konspekt-metodologia-i-statystyka.pdf
 *   ./public/zasoby/konspekt-metodologia-i-statystyka.pdf
 * directly from the authoritative source files:
 *   - ./konspekt/index.qmd & ./konspekt/01..12.qmd
 *   - ./zasoby/sciagawka-dobor-testu-i-apa7.md
 *   - ./SLOWNIK.md
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const KONSPEKT_DIR = path.join(ROOT, 'konspekt');
const ZASOBY_DIR = path.join(ROOT, 'zasoby');
const OUT_PDF = path.join(ZASOBY_DIR, 'konspekt-metodologia-i-statystyka.pdf');
const OUT_PUBLIC_PDF = path.join(ROOT, 'public', 'zasoby', 'konspekt-metodologia-i-statystyka.pdf');

const PORTAL_URL = 'https://jtraczyk.github.io/metodologia-i-statystyka/';

const SECTIONS = [
  {
    part: null,
    label: 'Wprowadzenie',
    file: path.join(KONSPEKT_DIR, 'index.qmd'),
    anchor: 'sec-index',
  },
  {
    part: 'Część I · Podstawy metodologii i pomiaru',
    label: 'Moduł 01',
    file: path.join(KONSPEKT_DIR, '01-nauka-a-wiedza-potoczna.qmd'),
    anchor: 'sec-mod-01',
  },
  {
    part: null,
    label: 'Moduł 02',
    file: path.join(KONSPEKT_DIR, '02-teoria-model-i-hipotezy.qmd'),
    anchor: 'sec-mod-02',
  },
  {
    part: null,
    label: 'Moduł 03',
    file: path.join(KONSPEKT_DIR, '03-operacjonalizacja-pomiar-i-proba.qmd'),
    anchor: 'sec-mod-03',
  },
  {
    part: 'Część II · Opis danych i wnioskowanie z próby',
    label: 'Moduł 04',
    file: path.join(KONSPEKT_DIR, '04-statystyka-opisowa-i-wizualizacja.qmd'),
    anchor: 'sec-mod-04',
  },
  {
    part: null,
    label: 'Moduł 05',
    file: path.join(KONSPEKT_DIR, '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci.qmd'),
    anchor: 'sec-mod-05',
  },
  {
    part: 'Część III · Plany badawcze i kontrola trafności',
    label: 'Moduł 06',
    file: path.join(KONSPEKT_DIR, '06-modele-badawcze-eksperyment-a-korelacja.qmd'),
    anchor: 'sec-mod-06',
  },
  {
    part: null,
    label: 'Moduł 07',
    file: path.join(KONSPEKT_DIR, '07-trafnosc-rzetelnosc-i-kontrola.qmd'),
    anchor: 'sec-mod-07',
  },
  {
    part: 'Część IV · Modele statystyczne, otwarta nauka i etyka',
    label: 'Moduł 08',
    file: path.join(KONSPEKT_DIR, '08-porownywanie-grup-test-t.qmd'),
    anchor: 'sec-mod-08',
  },
  {
    part: null,
    label: 'Moduł 09',
    file: path.join(KONSPEKT_DIR, '09-korelacja-i-wspolzmiennosc.qmd'),
    anchor: 'sec-mod-09',
  },
  {
    part: null,
    label: 'Moduł 10',
    file: path.join(KONSPEKT_DIR, '10-regresja-liniowa-i-diagnostyka.qmd'),
    anchor: 'sec-mod-10',
  },
  {
    part: null,
    label: 'Moduł 11',
    file: path.join(KONSPEKT_DIR, '11-wielkosc-efektu-moc-i-otwarta-nauka.qmd'),
    anchor: 'sec-mod-11',
  },
  {
    part: null,
    label: 'Moduł 12',
    file: path.join(KONSPEKT_DIR, '12-zrodla-danych-i-etyka-badan.qmd'),
    anchor: 'sec-mod-12',
  },
  {
    part: 'Dodatki praktyczne i słownik pojęć',
    label: 'Dodatek A',
    file: path.join(ZASOBY_DIR, 'sciagawka-dobor-testu-i-apa7.md'),
    anchor: 'sec-apa7',
  },
  {
    part: null,
    label: 'Dodatek B',
    file: path.join(ROOT, 'SLOWNIK.md'),
    anchor: 'sec-slownik',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMath(tex, displayMode) {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return `<code>${escapeHtml(tex)}</code>`;
  }
}

function resolvePdfHref(rawHref) {
  const clean = rawHref.trim();
  const qmdMatch = clean.match(/^(?:\.\.\/konspekt\/)?([0-9]{2})-[^)#/]+\.qmd/);
  if (qmdMatch) return `#sec-mod-${qmdMatch[1]}`;
  if (/^(?:\.\.\/konspekt\/)?index\.qmd/.test(clean)) return '#sec-index';
  if (/SLOWNIK\.md$/i.test(clean)) return '#sec-slownik';
  if (clean.endsWith('sciagawka-dobor-testu-i-apa7.md')) return '#sec-apa7';
  if (clean.includes('dane/') || clean.includes('cwiczenia/')) return PORTAL_URL;
  if (/^https?:\/\//i.test(clean)) return clean;
  return PORTAL_URL;
}

function renderInline(raw) {
  raw = raw.replace(/`(\$\$[\s\S]+?\$\$|\$[^`\n]+\$)`/g, '$1');
  const placeholders = [];
  const stash = (html) => {
    const token = `\x00PH${placeholders.length}\x00`;
    placeholders.push(html);
    return token;
  };

  let text = raw
    .replace(/\\\$/g, () => stash('&#36;'))
    .replace(/\\\*/g, () => stash('&#42;'))
    .replace(/<br\s*\/?>/gi, () => stash('<br />'))
    .replace(/`([^`]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`))
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) =>
      stash(`<div class="math-block">${renderMath(tex, true)}</div>`)
    )
    .replace(/\$([^$\n]+)\$/g, (_, tex) =>
      stash(`<span class="math-inline">${renderMath(tex, false)}</span>`)
    );

  text = escapeHtml(text);

  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const formattedLabel = label
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    const resolved = resolvePdfHref(href);
    return stash(`<a href="${escapeHtml(resolved)}">${formattedLabel}</a>`);
  });

  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  let prev;
  do {
    prev = text;
    text = text.replace(/\x00PH(\d+)\x00/g, (_, idx) => placeholders[Number(idx)]);
  } while (text !== prev);

  return text;
}

const LANG_LABELS = {
  r: 'Kod w języku R',
  python: 'Python',
  py: 'Python',
  jamovi: 'Ścieżka analizy w pakiecie jamovi',
  text: 'Schemat / Wzór',
  bash: 'Terminal',
};

function renderBlocks(lines, h2Out) {
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      html.push('<hr />');
      i++;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const langRaw = trimmed.slice(3).trim().toLowerCase();
      const langLabel = LANG_LABELS[langRaw] || (langRaw ? langRaw.toUpperCase() : 'Kod');
      i++;
      const codeLines = [];
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim().startsWith('```')) i++;
      html.push(
        `<div class="code-card"><div class="code-header">${escapeHtml(langLabel)}</div><pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre></div>`
      );
      continue;
    }

    if (trimmed === '<details>' || trimmed.startsWith('<details ')) {
      i++;
      let summaryText = 'Szczegóły i rozwiązanie';
      if (i < lines.length && lines[i].trim().startsWith('<summary>')) {
        summaryText = lines[i]
          .trim()
          .replace(/^<summary>/, '')
          .replace(/<\/summary>$/, '')
          .trim();
        i++;
      }
      const innerLines = [];
      let depth = 1;
      while (i < lines.length && depth > 0) {
        const t = lines[i].trim();
        if (t === '<details>' || t.startsWith('<details ')) depth++;
        if (t === '</details>') {
          depth--;
          if (depth === 0) {
            i++;
            break;
          }
        }
        innerLines.push(lines[i]);
        i++;
      }
      html.push(
        `<div class="callout callout-note"><div class="callout-title">${renderInline(summaryText)}</div><div class="callout-body">${renderBlocks(innerLines, null)}</div></div>`
      );
      continue;
    }

    if (trimmed.startsWith('::: {')) {
      const typeMatch = trimmed.match(/\.callout-(note|tip|warning|important)/);
      const calloutType = typeMatch ? typeMatch[1] : 'note';
      i++;
      const innerLines = [];
      while (i < lines.length && lines[i].trim() !== ':::') {
        innerLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim() === ':::') i++;

      let calloutTitle = '';
      if (innerLines.length > 0 && /^#{2,4}\s+/.test(innerLines[0].trim())) {
        calloutTitle = innerLines.shift().trim().replace(/^#{2,4}\s+/, '');
      }

      const badgeLabel = {
        note: 'Studium przypadku / Przykład',
        tip: 'Wskazówka / Laboratorium interaktywne',
        warning: 'Ważna przestroga metodologiczna',
        important: 'Zasada kluczowa',
      }[calloutType];

      html.push(
        `<div class="callout callout-${calloutType}">` +
          `<div class="callout-badge">${badgeLabel}</div>` +
          (calloutTitle ? `<div class="callout-title">${renderInline(calloutTitle)}</div>` : '') +
          `<div class="callout-body">${renderBlocks(innerLines, null)}</div>` +
          `</div>`
      );
      continue;
    }

    if (trimmed.startsWith('$$')) {
      let tex = '';
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        tex = trimmed.slice(2, -2).trim();
        i++;
      } else {
        const mathLines = [trimmed.slice(2)];
        i++;
        while (i < lines.length && !lines[i].trim().endsWith('$$')) {
          mathLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) {
          mathLines.push(lines[i].trim().slice(0, -2));
          i++;
        }
        tex = mathLines.join('\n').trim();
      }
      html.push(`<div class="math-block">${renderMath(tex, true)}</div>`);
      continue;
    }

    const hMatch = trimmed.match(/^(#{2,4})\s+(.+?)(?:\s+\{[^}]+\})?$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const rawTitle = hMatch[2].trim();
      const plainTitle = rawTitle
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/\$([^$]+)\$/g, '$1');
      if (level === 2 && h2Out) {
        h2Out.push(plainTitle);
      }
      html.push(`<h${level}>${renderInline(rawTitle)}</h${level}>`);
      i++;
      continue;
    }

    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|\s*[-:]+/.test(lines[i + 1].trim())) {
      const parseRow = (r) => {
        const stripped = r.trim().replace(/^\|/, '').replace(/\|$/, '');
        const cells = [];
        let cur = '';
        let inMath = false;
        let inCode = false;
        for (let k = 0; k < stripped.length; k++) {
          const ch = stripped[k];
          const prev = k > 0 ? stripped[k - 1] : '';
          if (ch === '`' && prev !== '\\' && !inMath) {
            inCode = !inCode;
            cur += ch;
          } else if (ch === '$' && prev !== '\\' && !inCode) {
            inMath = !inMath;
            cur += ch;
          } else if (ch === '|' && !inMath && !inCode) {
            cells.push(cur.trim());
            cur = '';
          } else {
            cur += ch;
          }
        }
        cells.push(cur.trim());
        return cells;
      };
      const headers = parseRow(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      const thead =
        '<thead><tr>' + headers.map((h) => `<th>${renderInline(h)}</th>`).join('') + '</tr></thead>';
      const tbody =
        '<tbody>' +
        rows
          .map((r) => '<tr>' + r.map((c) => `<td>${renderInline(c)}</td>`).join('') + '</tr>')
          .join('') +
        '</tbody>';
      html.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    if (trimmed.startsWith('>')) {
      const qParagraphs = [[]];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        const cleanQ = lines[i].trim().replace(/^>\s?/, '');
        if (cleanQ === '') {
          if (qParagraphs[qParagraphs.length - 1].length > 0) qParagraphs.push([]);
        } else {
          qParagraphs[qParagraphs.length - 1].push(cleanQ);
        }
        i++;
      }
      const nonEmptyParas = qParagraphs.filter((p) => p.length > 0).map((p) => p.join(' '));
      const parasHtml = nonEmptyParas.map((p) => `<p>${renderInline(p)}</p>`).join('');
      html.push(`<blockquote>${parasHtml}</blockquote>`);
      continue;
    }

    if (/^-\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length) {
        const l = lines[i];
        const t = l.trim();
        if (!t) break;
        if (/^-\s+/.test(t) && !/^\s{2,}-/.test(l)) {
          items.push({ main: t.replace(/^-\s+/, ''), subs: [] });
          i++;
        } else if (/^\s{2,}-\s+/.test(l) && items.length > 0) {
          items[items.length - 1].subs.push(t.replace(/^-\s+/, ''));
          i++;
        } else if (/^\s{2,}/.test(l) && items.length > 0) {
          const last = items[items.length - 1];
          if (last.subs.length > 0) {
            last.subs[last.subs.length - 1] += ' ' + t;
          } else {
            last.main += ' ' + t;
          }
          i++;
        } else {
          break;
        }
      }
      const liHtml = items
        .map((it) => {
          const subHtml =
            it.subs.length > 0
              ? `<ul>${it.subs.map((s) => `<li>${renderInline(s)}</li>`).join('')}</ul>`
              : '';
          return `<li>${renderInline(it.main)}${subHtml}</li>`;
        })
        .join('');
      html.push(`<ul>${liHtml}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length) {
        const l = lines[i];
        const t = l.trim();
        if (!t) break;
        if (/^\d+\.\s+/.test(t) && !/^\s{2,}/.test(l)) {
          items.push({ main: t.replace(/^\d+\.\s+/, ''), subs: [] });
          i++;
        } else if (/^\s{2,}-\s+/.test(l) && items.length > 0) {
          items[items.length - 1].subs.push(t.replace(/^-\s+/, ''));
          i++;
        } else if (/^\s{2,}/.test(l) && items.length > 0) {
          items[items.length - 1].main += ' ' + t;
          i++;
        } else {
          break;
        }
      }
      const liHtml = items
        .map((it) => {
          const subHtml =
            it.subs.length > 0
              ? `<ul>${it.subs.map((s) => `<li>${renderInline(s)}</li>`).join('')}</ul>`
              : '';
          return `<li>${renderInline(it.main)}${subHtml}</li>`;
        })
        .join('');
      html.push(`<ol>${liHtml}</ol>`);
      continue;
    }

    const pLines = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s|---+$|```|<details|:::|\$\$|\||>\s?|-\s+|\d+\.\s+)/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    html.push(`<p>${renderInline(pLines.join(' '))}</p>`);
  }

  return html.join('\n');
}

function loadKatexCssInline() {
  const katexDist = path.join(ROOT, 'node_modules', 'katex', 'dist');
  let css = fs.readFileSync(path.join(katexDist, 'katex.min.css'), 'utf-8');
  // Inline woff2 fonts as base64 data URIs so headless Chrome needs zero external/file font fetches
  css = css.replace(/url\(fonts\/([^)]+\.woff2)\)/g, (full, fontFile) => {
    const fontPath = path.join(katexDist, 'fonts', fontFile);
    if (!fs.existsSync(fontPath)) return full;
    const b64 = fs.readFileSync(fontPath).toString('base64');
    return `url(data:font/woff2;base64,${b64})`;
  });
  return css;
}

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Nie znaleziono przeglądarki Chrome ani Edge do wygenerowania pliku PDF.');
}

function generatePdf() {
  const compiledSections = [];
  for (const sec of SECTIONS) {
    const raw = fs.readFileSync(sec.file, 'utf-8').replace(/\r\n/g, '\n');
    const lines = raw.split('\n');
    let title = sec.label;
    let bodyStart = 0;
    for (let idx = 0; idx < lines.length; idx++) {
      const m = lines[idx].trim().match(/^#\s+(.+?)(?:\s+\{[^}]+\})?$/);
      if (m) {
        title = m[1].trim();
        bodyStart = idx + 1;
        break;
      }
    }
    const h2List = [];
    const bodyHtml = renderBlocks(lines.slice(bodyStart), h2List);
    compiledSections.push({
      ...sec,
      rawTitle: title,
      titleHtml: renderInline(title),
      h2List,
      bodyHtml,
    });
  }

  const logoPath = path.join(ZASOBY_DIR, 'obrazy', 'logo-cridm.png');
  const logoImgHtml = fs.existsSync(logoPath)
    ? `<img src="data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}" alt="CRIDM" class="cover-logo" />`
    : '';

  const tocHtml = compiledSections
    .map((s) => {
      const partHeading = s.part ? `<div class="toc-part">${escapeHtml(s.part)}</div>` : '';
      const subItems =
        s.h2List.length > 0 && s.anchor !== 'sec-slownik'
          ? `<div class="toc-subs">${s.h2List.map((h) => `<span>• ${escapeHtml(h)}</span>`).join(' &nbsp; ')}</div>`
          : '';
      return (
        partHeading +
        `<div class="toc-item">` +
        `<a href="#${s.anchor}"><span class="toc-badge">${escapeHtml(s.label)}</span> ${s.titleHtml}</a>` +
        subItems +
        `</div>`
      );
    })
    .join('\n');

  const chaptersHtml = compiledSections
    .map((s) => {
      const partBanner = s.part ? `<div class="chapter-part-banner">${escapeHtml(s.part)}</div>` : '';
      return (
        `<section class="chapter" id="${s.anchor}">` +
        partBanner +
        `<div class="chapter-kicker">${escapeHtml(s.label)}</div>` +
        `<h1>${s.titleHtml}</h1>` +
        s.bodyHtml +
        `</section>`
      );
    })
    .join('\n');

  const katexCss = loadKatexCssInline();

  const fullHtml = `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <title>Metodologia badań psychologicznych i statystyka — Konspekt kursu</title>
  <style>
    ${katexCss}
    @page {
      size: A4;
      margin: 20mm 18mm 20mm 18mm;
    }
    * { box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
      font-size: 10pt;
      line-height: 1.56;
      color: #1e293b;
      margin: 0;
      padding: 0;
    }
    a {
      color: #1e3a5f;
      text-decoration: underline;
      text-decoration-color: #94a3b8;
    }
    .cover {
      min-height: 245mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-top: 6px solid #e28b1f;
      padding-top: 18mm;
      page-break-after: always;
    }
    .cover-logo {
      height: 46px;
      width: auto;
      object-fit: contain;
      margin-bottom: 14mm;
    }
    .cover-kicker {
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #9a5508;
      margin-bottom: 4mm;
    }
    .cover-title {
      font-size: 26pt;
      font-weight: 800;
      line-height: 1.18;
      color: #1f2d35;
      margin: 0 0 5mm 0;
    }
    .cover-subtitle {
      font-size: 13pt;
      color: #475569;
      margin: 0 0 12mm 0;
      max-width: 145mm;
    }
    .cover-meta {
      border-top: 1px solid #cbd5e1;
      padding-top: 6mm;
      font-size: 10.5pt;
      color: #334155;
    }
    .cover-meta strong {
      color: #1f2d35;
    }
    .cover-portal {
      margin-top: 6mm;
      padding: 4mm 5mm;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #344b57;
      border-radius: 4px;
      font-size: 9.5pt;
    }
    .toc-section {
      page-break-after: always;
    }
    .toc-title {
      font-size: 18pt;
      font-weight: 800;
      color: #1f2d35;
      border-bottom: 2px solid #344b57;
      padding-bottom: 2.5mm;
      margin: 0 0 5mm 0;
    }
    .toc-part {
      font-size: 9pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #9a5508;
      margin-top: 4.5mm;
      margin-bottom: 1.5mm;
    }
    .toc-item {
      padding: 1.4mm 0;
      border-bottom: 1px dotted #e2e8f0;
    }
    .toc-item a {
      font-weight: 700;
      font-size: 10pt;
      color: #1f2d35;
      text-decoration: none;
    }
    .toc-badge {
      display: inline-block;
      min-width: 24mm;
      color: #344b57;
      font-weight: 800;
    }
    .toc-subs {
      font-size: 8.3pt;
      color: #64748b;
      margin-top: 0.6mm;
      padding-left: 24mm;
      line-height: 1.4;
    }
    .chapter {
      page-break-before: always;
    }
    .chapter-part-banner {
      display: inline-block;
      padding: 1mm 2.5mm;
      background: #344b57;
      color: #fde9cb;
      font-size: 8.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      border-radius: 3px;
      margin-bottom: 2mm;
    }
    .chapter-kicker {
      font-size: 9pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #9a5508;
      margin-bottom: 1mm;
    }
    h1 {
      font-size: 17.5pt;
      font-weight: 800;
      line-height: 1.24;
      color: #1f2d35;
      margin: 0 0 4.5mm 0;
      padding-bottom: 2.5mm;
      border-bottom: 2px solid #cbd5e1;
      page-break-after: avoid;
    }
    h2 {
      font-size: 13pt;
      font-weight: 700;
      color: #1f2d35;
      margin: 6mm 0 2.5mm 0;
      padding-bottom: 1mm;
      border-bottom: 1px solid #e2e8f0;
      page-break-after: avoid;
    }
    h3 {
      font-size: 11pt;
      font-weight: 700;
      color: #344b57;
      margin: 4.5mm 0 1.8mm 0;
      page-break-after: avoid;
    }
    h4 {
      font-size: 10pt;
      font-weight: 700;
      color: #344b57;
      margin: 3.5mm 0 1.5mm 0;
      page-break-after: avoid;
    }
    p {
      margin: 0 0 2.6mm 0;
      orphans: 3;
      widows: 3;
    }
    ul, ol {
      margin: 0 0 3mm 0;
      padding-left: 5.5mm;
    }
    li {
      margin-bottom: 1.2mm;
    }
    li > ul {
      margin-top: 1mm;
      margin-bottom: 1mm;
    }
    hr {
      border: 0;
      border-top: 1px solid #e2e8f0;
      margin: 4.5mm 0;
    }
    code {
      font-family: Consolas, 'Courier New', monospace;
      font-size: 8.8pt;
      background: #f1f5f9;
      padding: 0.2mm 1.1mm;
      border-radius: 2.5px;
      color: #0f172a;
    }
    .code-card {
      margin: 3.2mm 0;
      border: 1px solid #cbd5e1;
      border-radius: 5px;
      overflow: hidden;
      background: #f8fafc;
      break-inside: avoid;
    }
    .code-header {
      background: #e2e8f0;
      color: #1e293b;
      font-size: 8pt;
      font-weight: 700;
      padding: 1.2mm 3mm;
      border-bottom: 1px solid #cbd5e1;
    }
    .code-card pre {
      margin: 0;
      padding: 2.5mm 3mm;
      font-family: Consolas, 'Courier New', monospace;
      font-size: 8.3pt;
      line-height: 1.42;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .code-card code {
      background: transparent;
      padding: 0;
      font-size: inherit;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 3.2mm 0;
      font-size: 8.7pt;
      line-height: 1.4;
    }
    thead {
      display: table-header-group;
    }
    tr {
      break-inside: avoid;
    }
    th {
      background: #f1f5f9;
      color: #1f2d35;
      font-weight: 700;
      text-align: left;
      padding: 1.8mm 2.2mm;
      border: 1px solid #cbd5e1;
    }
    td {
      padding: 1.7mm 2.2mm;
      border: 1px solid #cbd5e1;
      vertical-align: top;
    }
    tbody tr:nth-child(even) {
      background: #fafbfc;
    }
    blockquote {
      margin: 3mm 0;
      padding: 2.5mm 3.5mm;
      background: #fef9f0;
      border-left: 3.5px solid #e28b1f;
      border-radius: 0 4px 4px 0;
      color: #1e293b;
      break-inside: avoid;
    }
    blockquote p:last-child {
      margin-bottom: 0;
    }
    .callout {
      margin: 3.5mm 0;
      padding: 2.8mm 3.5mm;
      border-radius: 5px;
      border: 1px solid #cbd5e1;
      border-left-width: 4px;
      break-inside: avoid;
    }
    .callout-note { border-left-color: #2a7b6f; background: #f2fbf9; }
    .callout-tip { border-left-color: #e28b1f; background: #fef8ec; }
    .callout-warning { border-left-color: #d97706; background: #fffbeb; }
    .callout-important { border-left-color: #e11d48; background: #fff1f2; }
    .callout-badge {
      font-size: 7.8pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #475569;
      margin-bottom: 0.8mm;
    }
    .callout-title {
      font-size: 9.8pt;
      font-weight: 700;
      color: #1f2d35;
      margin-bottom: 1.5mm;
    }
    .callout-body p:last-child {
      margin-bottom: 0;
    }
    .math-block {
      margin: 2.5mm 0;
      padding: 1.8mm 2.5mm;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 4px;
      overflow-x: hidden;
      break-inside: avoid;
    }
    .katex { font-size: 1.02em; }
  </style>
</head>
<body>
  <div class="cover">
    <div>
      ${logoImgHtml}
      <div class="cover-kicker">Skrypt akademicki · Uniwersytet SWPS</div>
      <h1 class="cover-title" style="border:0; padding:0;">Metodologia badań psychologicznych i statystyka</h1>
      <p class="cover-subtitle">
        Zintegrowany konspekt kursu: 12 modułów tematycznych, protokoły analiz w pakietach jamovi i R, standard raportowania wyników APA 7 oraz ujednolicony słownik terminologiczny PL–EN.
      </p>
    </div>
    <div class="cover-meta">
      <div><strong>Autor:</strong> dr hab. Jakub Traczyk, prof. USWPS</div>
      <div>Centrum Badań nad Wspieraniem Podejmowania Decyzji (CRIDM) · Uniwersytet SWPS</div>
      <div>Edycja akademicka 2026/2027</div>
      <div class="cover-portal">
        <strong>Interaktywny portal kursu (7 laboratoriów symulacyjnych, zbiory danych CSV, ćwiczenia i quizy):</strong><br />
        <a href="${PORTAL_URL}">${PORTAL_URL}</a>
      </div>
    </div>
  </div>

  <div class="toc-section">
    <div class="toc-title">Spis treści</div>
    ${tocHtml}
  </div>

  ${chaptersHtml}
</body>
</html>`;

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'konspekt-pdf-'));
  const tmpHtml = path.join(tmpDir, 'konspekt.html');
  fs.writeFileSync(tmpHtml, fullHtml, 'utf-8');

  fs.mkdirSync(path.dirname(OUT_PDF), { recursive: true });
  fs.mkdirSync(path.dirname(OUT_PUBLIC_PDF), { recursive: true });

  const browserExe = findBrowserExecutable();
  const fileUrl = 'file:///' + tmpHtml.replace(/\\/g, '/');

  const footerTemplate = `<div style="width:100%; font-family:'Segoe UI',Arial,sans-serif; font-size:8px; color:#64748b; padding:0 18mm; display:flex; justify-content:space-between;"><span>Metodologia badań psychologicznych i statystyka · J. Traczyk (USWPS / CRIDM)</span><span>Strona <span class="pageNumber"></span> z <span class="totalPages"></span></span></div>`;

  execFileSync(
    browserExe,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--display-header-footer',
      '--header-template=<div></div>',
      `--footer-template=${footerTemplate}`,
      `--print-to-pdf=${OUT_PDF}`,
      fileUrl,
    ],
    { stdio: 'inherit' }
  );

  fs.copyFileSync(OUT_PDF, OUT_PUBLIC_PDF);
  fs.rmSync(tmpDir, { recursive: true, force: true });

  const sizeKb = Math.round(fs.statSync(OUT_PDF).size / 1024);
  console.log(`Generated ${OUT_PDF} (${sizeKb} KB) and synced to ${OUT_PUBLIC_PDF}`);
}

generatePdf();

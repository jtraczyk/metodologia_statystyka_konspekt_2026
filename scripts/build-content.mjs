/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Synchronizes ./konspekt/*.qmd and ./SLOWNIK.md into:
 *   - ./src/data/courseChapters.ts
 *   - ./src/data/glossaryTerms.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const KONSPEKT_DIR = path.join(ROOT, 'konspekt');
const SLOWNIK_PATH = path.join(ROOT, 'SLOWNIK.md');
const OUT_CHAPTERS = path.join(ROOT, 'src', 'data', 'courseChapters.ts');
const OUT_GLOSSARY = path.join(ROOT, 'src', 'data', 'glossaryTerms.ts');
const GITHUB_BLOB_BASE = 'https://github.com/jtraczyk/metodologia_statystyka_2026/blob/main/';

const CHAPTER_FILES = [
  { file: 'index.qmd', number: 0 },
  { file: '01-nauka-a-wiedza-potoczna.qmd', number: 1 },
  { file: '02-teoria-model-i-hipotezy.qmd', number: 2 },
  { file: '03-operacjonalizacja-pomiar-i-proba.qmd', number: 3 },
  { file: '04-statystyka-opisowa-i-wizualizacja.qmd', number: 4 },
  { file: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci.qmd', number: 5 },
  { file: '06-modele-badawcze-eksperyment-a-korelacja.qmd', number: 6 },
  { file: '07-trafnosc-rzetelnosc-i-kontrola.qmd', number: 7 },
  { file: '08-porownywanie-grup-test-t.qmd', number: 8 },
  { file: '09-korelacja-i-wspolzmiennosc.qmd', number: 9 },
  { file: '10-regresja-liniowa-i-diagnostyka.qmd', number: 10 },
  { file: '11-wielkosc-efektu-moc-i-otwarta-nauka.qmd', number: 11 },
  { file: '12-zrodla-danych-i-etyka-badan.qmd', number: 12 },
];

const LAB_BUTTONS_BY_CALLOUT_ID = {
  'lab-callout-1-3': [
    { tab: 1, label: 'Otwórz Laboratorium 1 (Wykres skrzynkowy) →' },
    { tab: 3, label: 'Otwórz Laboratorium 3 (Rozkłady i Q–Q) →' },
  ],
  'lab-callout-2-4': [
    { tab: 2, label: 'Otwórz Laboratorium 2 (CTG) →' },
    { tab: 4, label: 'Otwórz Laboratorium 4 (Przedziały ufności) →' },
  ],
  'lab-callout-5': [
    { tab: 5, label: 'Otwórz Laboratorium 5 (Test t i moc testu) →' },
  ],
  'lab-callout-5-power': [
    { tab: 5, label: 'Otwórz Laboratorium 5 (Analiza mocy) →' },
  ],
  'lab-callout-6': [
    { tab: 6, label: 'Otwórz Laboratorium 6 (Korelacja) →' },
  ],
  'lab-callout-7': [
    { tab: 7, label: 'Otwórz Laboratorium 7 (Regresja 2D i 3D) →' },
  ],
};

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/\$[^$]*\$/g, '')
    .replace(/[ąćęłńóśźż]/g, (c) =>
      ({ ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z' }[c] || c)
    )
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function renderInline(raw) {
  const placeholders = [];
  const stash = (html) => {
    const token = `\x00PH${placeholders.length}\x00`;
    placeholders.push(html);
    return token;
  };

  // 1. Escaped dollar \$
  let text = raw.replace(/\\\$/g, () => stash('&#36;'));

  // 2. Inline code `...`
  text = text.replace(/`([^`]+)`/g, (_, code) =>
    stash(`<code>${escapeHtml(code)}</code>`)
  );

  // 3. Inline math $...$
  text = text.replace(/\$([^$\n]+)\$/g, (_, tex) =>
    stash(
      `<span class="inline-block align-baseline" data-math="${escapeHtml(tex.trim())}" data-display="false"></span>`
    )
  );

  // 4. Escape remaining HTML entities
  text = escapeHtml(text);

  // 5. Links [label](href)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const cleanHref = href.trim();
    if (/^[0-9]{2}-[^)]+\.qmd$/.test(cleanHref) || cleanHref === 'index.qmd') {
      const targetSlug = cleanHref.replace(/\.qmd$/, '');
      return `<a href="#${targetSlug}" data-goto-chapter="${targetSlug}" class="text-[#9a5508] font-semibold underline hover:text-[#e28b1f]">${label}</a>`;
    }
    if (cleanHref.startsWith('../')) {
      const repoRel = cleanHref.replace(/^\.\.\//, '');
      if (repoRel === 'zasoby/konspekt-kursu-2026.pdf') {
        return `<a href="./zasoby/konspekt-kursu-2026.pdf" target="_blank" rel="noopener noreferrer" class="text-[#9a5508] font-semibold underline hover:text-[#e28b1f]">${label}</a>`;
      }
      return `<a href="${GITHUB_BLOB_BASE}${repoRel}" target="_blank" rel="noopener noreferrer" class="text-[#9a5508] font-semibold underline hover:text-[#e28b1f]">${label}</a>`;
    }
    return `<a href="${cleanHref}" target="_blank" rel="noopener noreferrer" class="text-[#9a5508] font-semibold underline hover:text-[#e28b1f]">${label}</a>`;
  });

  // 6. Bold & italic
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  // 7. Restore placeholders
  return text.replace(/\x00PH(\d+)\x00/g, (_, idx) => placeholders[Number(idx)]);
}

function renderBlocks(lines, subsectionsOut) {
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      html.push('<hr />');
      i++;
      continue;
    }

    // Callout block ::: {.callout-...}
    if (trimmed.startsWith('::: {')) {
      const headerSpec = trimmed;
      const typeMatch = headerSpec.match(/\.callout-(note|tip|warning|important)/);
      const idMatch = headerSpec.match(/#([a-zA-Z0-9_-]+)/);
      const calloutType = typeMatch ? typeMatch[1] : 'note';
      const calloutId = idMatch ? idMatch[1] : '';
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

      const bodyHtml = renderBlocks(innerLines, null);
      const styles = {
        note: 'border-[#84c5ba] bg-[#ecf7f4]/65 text-[#1f2d35]',
        tip: 'border-[#f4cc92] bg-[#fef5e7]/80 text-[#1f2d35]',
        warning: 'border-amber-300 bg-amber-50/85 text-[#1f2d35]',
        important: 'border-rose-300 bg-rose-50/80 text-[#1f2d35]',
      }[calloutType];

      const badgeLabel = {
        note: 'Studium przypadku / Uwaga',
        tip: 'Wskazówka / Laboratorium',
        warning: 'Ważna przestroga metodologiczna',
        important: 'Zasada kluczowa',
      }[calloutType];

      const labButtons = LAB_BUTTONS_BY_CALLOUT_ID[calloutId] || [];
      const buttonsHtml =
        labButtons.length > 0
          ? `<div class="mt-3 pt-3 border-t border-[#f4cc92]/70 flex flex-wrap gap-2">` +
            labButtons
              .map(
                (b) =>
                  `<button type="button" data-switch-tab="${b.tab}" class="px-3.5 py-2 bg-[#344b57] hover:bg-[#253640] text-white font-semibold text-xs rounded-xl shadow-2xs transition-colors cursor-pointer">${escapeHtml(b.label)}</button>`
              )
              .join('') +
            `</div>`
          : '';

      html.push(
        `<div class="my-5 p-4 sm:p-5 rounded-2xl border-l-4 border ${styles}">` +
          `<div class="text-[11px] font-bold uppercase tracking-wider opacity-75 mb-1">${badgeLabel}</div>` +
          (calloutTitle
            ? `<div class="font-bold text-sm sm:text-base mb-2">${renderInline(calloutTitle)}</div>`
            : '') +
          `<div class="space-y-2 text-xs sm:text-sm leading-relaxed">${bodyHtml}</div>` +
          buttonsHtml +
          `</div>`
      );
      continue;
    }

    // Display math $$...$$
    if (trimmed.startsWith('$$')) {
      if (trimmed.endsWith('$$') && trimmed.length > 4) {
        const tex = trimmed.slice(2, -2).trim();
        html.push(
          `<div class="my-3 overflow-x-auto py-1" data-math="${escapeHtml(tex)}" data-display="true"></div>`
        );
        i++;
        continue;
      }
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
      const tex = mathLines.join('\n').trim();
      html.push(
        `<div class="my-3 overflow-x-auto py-1" data-math="${escapeHtml(tex)}" data-display="true"></div>`
      );
      continue;
    }

    // Headings H2 / H3
    const hMatch = trimmed.match(/^(#{2,3})\s+(.+?)(?:\s+\{[^}]+\})?$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const rawTitle = hMatch[2].trim();
      const plainTitle = rawTitle
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/\$([^$]+)\$/g, '$1');
      const id = slugify(plainTitle);
      if (level === 2 && subsectionsOut) {
        subsectionsOut.push({ id, title: plainTitle });
      }
      html.push(`<h${level} id="${id}">${renderInline(rawTitle)}</h${level}>`);
      i++;
      continue;
    }

    // Markdown table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|\s*[-:]+/.test(lines[i + 1].trim())) {
      const parseRow = (r) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = parseRow(lines[i]);
      i += 2; // skip header + alignment row
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      const thead =
        '<thead><tr>' +
        headers.map((h) => `<th>${renderInline(h)}</th>`).join('') +
        '</tr></thead>';
      const tbody =
        '<tbody>' +
        rows
          .map((r) => '<tr>' + r.map((c) => `<td>${renderInline(c)}</td>`).join('') + '</tr>')
          .join('') +
        '</tbody>';
      html.push(`<div class="overflow-x-auto my-4"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Blockquote >
    if (trimmed.startsWith('>')) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      html.push(`<blockquote>${renderInline(qLines.join(' '))}</blockquote>`);
      continue;
    }

    // Unordered list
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
              ? `<ul class="mt-1.5 space-y-1">${it.subs.map((s) => `<li>${renderInline(s)}</li>`).join('')}</ul>`
              : '';
          return `<li>${renderInline(it.main)}${subHtml}</li>`;
        })
        .join('');
      html.push(`<ul>${liHtml}</ul>`);
      continue;
    }

    // Ordered list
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
              ? `<ul class="mt-1.5 space-y-1">${it.subs.map((s) => `<li>${renderInline(s)}</li>`).join('')}</ul>`
              : '';
          return `<li>${renderInline(it.main)}${subHtml}</li>`;
        })
        .join('');
      html.push(`<ol>${liHtml}</ol>`);
      continue;
    }

    // Paragraph (collect consecutive text lines)
    const pLines = [trimmed];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s|---+$|:::|\$\$|\||>\s?|-\s+|\d+\.\s+)/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    html.push(`<p>${renderInline(pLines.join(' '))}</p>`);
  }

  return html.join('\n');
}

function buildChapters() {
  const chapters = [];

  for (const entry of CHAPTER_FILES) {
    const fullPath = path.join(KONSPEKT_DIR, entry.file);
    const raw = fs.readFileSync(fullPath, 'utf-8').replace(/\r\n/g, '\n');
    const lines = raw.split('\n');

    let title = entry.file;
    let bodyStart = 0;
    for (let idx = 0; idx < lines.length; idx++) {
      const m = lines[idx].trim().match(/^#\s+(.+?)(?:\s+\{[^}]+\})?$/);
      if (m) {
        title = m[1]
          .replace(/\*\*([^*]+)\*\*/g, '$1')
          .replace(/\*([^*]+)\*/g, '$1')
          .replace(/\$([^$]+)\$/g, '$1')
          .trim();
        bodyStart = idx + 1;
        break;
      }
    }

    const subsections = [];
    const htmlContent = renderBlocks(lines.slice(bodyStart), subsections);
    const plainText = raw
      .replace(/:::[^\n]*/g, ' ')
      .replace(/[#*`>|_]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const slug = entry.file.replace(/\.qmd$/, '');

    chapters.push({
      id: slug,
      slug,
      number: entry.number,
      title,
      subsections,
      excerpt: plainText.slice(0, 220) + '...',
      searchableText: (title + ' ' + plainText).toLowerCase(),
      htmlContent,
    });
  }

  const out =
    `/**\n` +
    ` * @license\n` +
    ` * SPDX-License-Identifier: Apache-2.0\n` +
    ` * AUTO-GENERATED by scripts/build-content.mjs from ./konspekt/*.qmd\n` +
    ` */\n\n` +
    `export interface SubsectionItem {\n  id: string;\n  title: string;\n}\n\n` +
    `export interface CourseChapter {\n` +
    `  id: string;\n` +
    `  slug: string;\n` +
    `  number: number;\n` +
    `  title: string;\n` +
    `  subsections: SubsectionItem[];\n` +
    `  excerpt: string;\n` +
    `  searchableText: string;\n` +
    `  htmlContent: string;\n` +
    `}\n\n` +
    `export const COURSE_CHAPTERS: CourseChapter[] = ${JSON.stringify(chapters, null, 2)};\n`;

  fs.writeFileSync(OUT_CHAPTERS, out, 'utf-8');
  console.log(`Wrote ${chapters.length} chapters to ${OUT_CHAPTERS}`);
}

function buildGlossary() {
  const raw = fs.readFileSync(SLOWNIK_PATH, 'utf-8').replace(/\r\n/g, '\n');
  const lines = raw.split('\n');
  const sections = [];
  let currentSec = null;

  const shortNames = [
    'Metodologia i plany',
    'Trafność i rzetelność',
    'Statystyka opisowa',
    'Wnioskowanie i moc',
    'Korelacja, regresja i etyka',
  ];

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    const h2 = t.match(/^##\s+\d+\.\s+(.+)$/);
    if (h2) {
      const idx = sections.length;
      currentSec = {
        id: `sec-${idx + 1}`,
        title: h2[1].trim(),
        shortTitle: shortNames[idx] || h2[1].trim(),
        terms: [],
      };
      sections.push(currentSec);
      continue;
    }

    if (
      currentSec &&
      t.startsWith('|') &&
      !t.startsWith('| Termin polski') &&
      !/^\|\s*[-:]+/.test(t)
    ) {
      const cols = t
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((c) =>
          c
            .trim()
            .replace(/\*\*([^*]+)\*\*/g, '$1')
            .replace(/\*([^*]+)\*/g, '$1')
        );
      if (cols.length >= 3) {
        currentSec.terms.push({
          termPl: cols[0],
          termEn: cols[1],
          definition: cols[2],
        });
      }
    }
  }

  const out =
    `/**\n` +
    ` * @license\n` +
    ` * SPDX-License-Identifier: Apache-2.0\n` +
    ` * AUTO-GENERATED by scripts/build-content.mjs from ./SLOWNIK.md\n` +
    ` */\n\n` +
    `export interface GlossaryTerm {\n  termPl: string;\n  termEn: string;\n  definition: string;\n}\n\n` +
    `export interface GlossarySection {\n  id: string;\n  title: string;\n  shortTitle: string;\n  terms: GlossaryTerm[];\n}\n\n` +
    `export const GLOSSARY_SECTIONS: GlossarySection[] = ${JSON.stringify(sections, null, 2)};\n`;

  fs.writeFileSync(OUT_GLOSSARY, out, 'utf-8');
  const totalTerms = sections.reduce((s, c) => s + c.terms.length, 0);
  console.log(`Wrote ${sections.length} glossary sections (${totalTerms} terms) to ${OUT_GLOSSARY}`);
}

buildChapters();
buildGlossary();

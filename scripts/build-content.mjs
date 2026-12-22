/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Synchronizes:
 *   - ./konspekt/*.qmd, ./zasoby/sciagawka-dobor-testu-i-apa7.md, ./cwiczenia/*.md -> ./src/data/courseChapters.ts
 *   - ./SLOWNIK.md -> ./src/data/glossaryTerms.ts
 *   - ./dane/*.csv -> ./public/dane/*.csv and ./src/data/courseDatasets.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const KONSPEKT_DIR = path.join(ROOT, 'konspekt');
const CWICZENIA_DIR = path.join(ROOT, 'cwiczenia');
const ZASOBY_DIR = path.join(ROOT, 'zasoby');
const DANE_DIR = path.join(ROOT, 'dane');
const PUBLIC_DANE_DIR = path.join(ROOT, 'public', 'dane');
const SLOWNIK_PATH = path.join(ROOT, 'SLOWNIK.md');

const OUT_CHAPTERS = path.join(ROOT, 'src', 'data', 'courseChapters.ts');
const OUT_GLOSSARY = path.join(ROOT, 'src', 'data', 'glossaryTerms.ts');
const OUT_DATASETS = path.join(ROOT, 'src', 'data', 'courseDatasets.ts');

const GITHUB_BLOB_BASE = 'https://github.com/jtraczyk/metodologia-i-statystyka/blob/main/';

const CONTENT_ENTRIES = [
  // Core Textbook Modules (00 - 12)
  { dir: KONSPEKT_DIR, file: 'index.qmd', slug: 'index', number: 0, badge: '00', category: 'module', relatedLabs: [] },
  { dir: KONSPEKT_DIR, file: '01-nauka-a-wiedza-potoczna.qmd', slug: '01-nauka-a-wiedza-potoczna', number: 1, badge: '01', category: 'module', relatedLabs: [] },
  { dir: KONSPEKT_DIR, file: '02-teoria-model-i-hipotezy.qmd', slug: '02-teoria-model-i-hipotezy', number: 2, badge: '02', category: 'module', relatedLabs: [] },
  { dir: KONSPEKT_DIR, file: '03-operacjonalizacja-pomiar-i-proba.qmd', slug: '03-operacjonalizacja-pomiar-i-proba', number: 3, badge: '03', category: 'module', relatedLabs: [] },
  {
    dir: KONSPEKT_DIR,
    file: '04-statystyka-opisowa-i-wizualizacja.qmd',
    slug: '04-statystyka-opisowa-i-wizualizacja',
    number: 4,
    badge: '04',
    category: 'module',
    relatedLabs: [
      { tab: 1, label: 'Lab 1: Statystyki opisowe' },
      { tab: 3, label: 'Lab 3: Rozkłady i Q–Q' },
    ],
  },
  {
    dir: KONSPEKT_DIR,
    file: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci.qmd',
    slug: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci',
    number: 5,
    badge: '05',
    category: 'module',
    relatedLabs: [
      { tab: 2, label: 'Lab 2: Twierdzenie graniczne (CTG)' },
      { tab: 4, label: 'Lab 4: Przedziały ufności' },
    ],
  },
  { dir: KONSPEKT_DIR, file: '06-modele-badawcze-eksperyment-a-korelacja.qmd', slug: '06-modele-badawcze-eksperyment-a-korelacja', number: 6, badge: '06', category: 'module', relatedLabs: [] },
  { dir: KONSPEKT_DIR, file: '07-trafnosc-rzetelnosc-i-kontrola.qmd', slug: '07-trafnosc-rzetelnosc-i-kontrola', number: 7, badge: '07', category: 'module', relatedLabs: [] },
  {
    dir: KONSPEKT_DIR,
    file: '08-porownywanie-grup-test-t.qmd',
    slug: '08-porownywanie-grup-test-t',
    number: 8,
    badge: '08',
    category: 'module',
    relatedLabs: [{ tab: 5, label: 'Lab 5: Test t i moc testu' }],
  },
  {
    dir: KONSPEKT_DIR,
    file: '09-korelacja-i-wspolzmiennosc.qmd',
    slug: '09-korelacja-i-wspolzmiennosc',
    number: 9,
    badge: '09',
    category: 'module',
    relatedLabs: [{ tab: 6, label: 'Lab 6: Korelacja' }],
  },
  {
    dir: KONSPEKT_DIR,
    file: '10-regresja-liniowa-i-diagnostyka.qmd',
    slug: '10-regresja-liniowa-i-diagnostyka',
    number: 10,
    badge: '10',
    category: 'module',
    relatedLabs: [{ tab: 7, label: 'Lab 7: Regresja 2D i 3D' }],
  },
  {
    dir: KONSPEKT_DIR,
    file: '11-wielkosc-efektu-moc-i-otwarta-nauka.qmd',
    slug: '11-wielkosc-efektu-moc-i-otwarta-nauka',
    number: 11,
    badge: '11',
    category: 'module',
    relatedLabs: [{ tab: 5, label: 'Lab 5: Analiza mocy' }],
  },
  { dir: KONSPEKT_DIR, file: '12-zrodla-danych-i-etyka-badan.qmd', slug: '12-zrodla-danych-i-etyka-badan', number: 12, badge: '12', category: 'module', relatedLabs: [] },

  // Integrated Cheat Sheet & Practical Exercises
  {
    dir: ZASOBY_DIR,
    file: 'sciagawka-dobor-testu-i-apa7.md',
    slug: 'apa7-sciagawka',
    number: 13,
    badge: 'APA',
    category: 'reference',
    relatedLabs: [
      { tab: 5, label: 'Lab 5: Test t' },
      { tab: 6, label: 'Lab 6: Korelacja' },
      { tab: 7, label: 'Lab 7: Regresja APA 7' },
    ],
  },
  {
    dir: CWICZENIA_DIR,
    file: '01-rozpoznawanie-zmiennych-i-skal.md',
    slug: 'cwiczenie-01',
    number: 14,
    badge: 'ĆW 1',
    category: 'practice',
    relatedLabs: [{ tab: 1, label: 'Lab 1: Statystyki opisowe' }],
  },
  {
    dir: CWICZENIA_DIR,
    file: '02-formulowanie-i-korekta-hipotez.md',
    slug: 'cwiczenie-02',
    number: 15,
    badge: 'ĆW 2',
    category: 'practice',
    relatedLabs: [],
  },
  {
    dir: CWICZENIA_DIR,
    file: '03-symulacje-wnioskowania-i-raportowanie-apa.md',
    slug: 'cwiczenie-03',
    number: 16,
    badge: 'ĆW 3',
    category: 'practice',
    relatedLabs: [
      { tab: 5, label: 'Lab 5: Test t i moc' },
      { tab: 7, label: 'Lab 7: Regresja APA 7' },
    ],
  },
  {
    dir: CWICZENIA_DIR,
    file: '04-etyka-badan-i-parafrazowanie-naukowe.md',
    slug: 'cwiczenie-04',
    number: 17,
    badge: 'ĆW 4',
    category: 'practice',
    relatedLabs: [],
  },
  {
    dir: CWICZENIA_DIR,
    file: '05-trafnosc-plany-badawcze-i-bledy.md',
    slug: 'cwiczenie-05',
    number: 18,
    badge: 'ĆW 5',
    category: 'practice',
    relatedLabs: [],
  },
  {
    dir: CWICZENIA_DIR,
    file: '06-interpretacja-p-se-i-przedzialow-ufnosci.md',
    slug: 'cwiczenie-06',
    number: 19,
    badge: 'ĆW 6',
    category: 'practice',
    relatedLabs: [
      { tab: 2, label: 'Lab 2: Twierdzenie graniczne (CTG)' },
      { tab: 4, label: 'Lab 4: Przedziały ufności' },
    ],
  },
  {
    dir: CWICZENIA_DIR,
    file: '07-kiedy-korelacja-klamie-zmienna-zaklocajaca.md',
    slug: 'cwiczenie-07',
    number: 20,
    badge: 'ĆW 7',
    category: 'practice',
    relatedLabs: [{ tab: 6, label: 'Lab 6: Korelacja' }],
  },
  {
    dir: CWICZENIA_DIR,
    file: '08-recenzja-raportu-test-t-i-apa7.md',
    slug: 'cwiczenie-08',
    number: 21,
    badge: 'ĆW 8',
    category: 'practice',
    relatedLabs: [{ tab: 5, label: 'Lab 5: Test t i moc' }],
  },
  {
    dir: CWICZENIA_DIR,
    file: '09-kryzys-replikacyjny-qrp-i-prerejestracja.md',
    slug: 'cwiczenie-09',
    number: 22,
    badge: 'ĆW 9',
    category: 'practice',
    relatedLabs: [{ tab: 5, label: 'Lab 5: Analiza mocy' }],
  },
  {
    dir: CWICZENIA_DIR,
    file: '10-pulapki-psychometryczne-i-kontrola-eksperymentalna.md',
    slug: 'cwiczenie-10',
    number: 23,
    badge: 'ĆW 10',
    category: 'practice',
    relatedLabs: [],
  },
];

const EXERCISE_FILE_TO_SLUG = {
  '01-rozpoznawanie-zmiennych-i-skal.md': 'cwiczenie-01',
  '02-formulowanie-i-korekta-hipotez.md': 'cwiczenie-02',
  '03-symulacje-wnioskowania-i-raportowanie-apa.md': 'cwiczenie-03',
  '04-etyka-badan-i-parafrazowanie-naukowe.md': 'cwiczenie-04',
  '05-trafnosc-plany-badawcze-i-bledy.md': 'cwiczenie-05',
  '06-interpretacja-p-se-i-przedzialow-ufnosci.md': 'cwiczenie-06',
  '07-kiedy-korelacja-klamie-zmienna-zaklocajaca.md': 'cwiczenie-07',
  '08-recenzja-raportu-test-t-i-apa7.md': 'cwiczenie-08',
  '09-kryzys-replikacyjny-qrp-i-prerejestracja.md': 'cwiczenie-09',
  '10-pulapki-psychometryczne-i-kontrola-eksperymentalna.md': 'cwiczenie-10',
};

const LAB_BUTTONS_BY_CALLOUT_ID = {
  'lab-callout-1': [
    { tab: 1, label: 'Otwórz bezpośrednio Laboratorium 1 (Wykres skrzynkowy) →' },
  ],
  'lab-callout-2': [
    { tab: 2, label: 'Otwórz bezpośrednio Laboratorium 2 (CTG) →' },
  ],
  'lab-callout-3': [
    { tab: 3, label: 'Otwórz bezpośrednio Laboratorium 3 (Rozkłady i Q–Q) →' },
  ],
  'lab-callout-4': [
    { tab: 4, label: 'Otwórz bezpośrednio Laboratorium 4 (Przedziały ufności) →' },
  ],
  'lab-callout-1-3': [
    { tab: 1, label: 'Otwórz Laboratorium 1 (Wykres skrzynkowy) →' },
    { tab: 3, label: 'Otwórz Laboratorium 3 (Rozkłady i Q–Q) →' },
  ],
  'lab-callout-2-4': [
    { tab: 2, label: 'Otwórz Laboratorium 2 (CTG) →' },
    { tab: 4, label: 'Otwórz Laboratorium 4 (Przedziały ufności) →' },
  ],
  'lab-callout-5': [
    { tab: 5, label: 'Otwórz bezpośrednio Laboratorium 5 (Test t i moc testu) →' },
  ],
  'lab-callout-5-power': [
    { tab: 5, label: 'Otwórz bezpośrednio Laboratorium 5 (Analiza mocy) →' },
  ],
  'lab-callout-6': [
    { tab: 6, label: 'Otwórz bezpośrednio Laboratorium 6 (Korelacja) →' },
  ],
  'lab-callout-7': [
    { tab: 7, label: 'Otwórz bezpośrednio Laboratorium 7 (Regresja 2D i 3D) →' },
  ],
};

const TUTORIAL_DECK_BY_CALLOUT_ID = {
  'lab-callout-1': { id: 'lab-1', tocLabel: 'Samouczek: Lab 1 (Wykres skrzynkowy i wiolinowy)' },
  'lab-callout-2': { id: 'lab-2', tocLabel: 'Samouczek: Lab 2 (Centralne twierdzenie graniczne)' },
  'lab-callout-3': { id: 'lab-3', tocLabel: 'Samouczek: Lab 3 (Rozkłady, wynik z i Q–Q)' },
  'lab-callout-4': { id: 'lab-4', tocLabel: 'Samouczek: Lab 4 (Przedziały ufności i wartość p)' },
  'lab-callout-5': { id: 'lab-5', tocLabel: 'Samouczek: Lab 5 (Test t Studenta i błędy α/β)' },
  'lab-callout-5-power': { id: 'lab-5-power', tocLabel: 'Samouczek: Lab 5 (Analiza mocy i przeszacowanie efektu)' },
  'lab-callout-6': { id: 'lab-6', tocLabel: 'Samouczek: Lab 6 (Korelacja r i wartości odstające)' },
  'lab-callout-7': { id: 'lab-7', tocLabel: 'Samouczek: Lab 7 (Regresja 2D/3D, VIF i odległość Cooka)' },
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

function resolveLinkHtml(labelHtml, rawHref) {
  const cleanHref = rawHref.trim();

  // Direct konspekt chapter links (either "08-....qmd" or "../konspekt/08-....qmd")
  const qmdMatch = cleanHref.match(/^(?:\.\.\/konspekt\/)?([0-9]{2}-[^)#/]+|index)\.qmd(?:#.*)?$/);
  if (qmdMatch) {
    const targetSlug = qmdMatch[1];
    return `<a href="#konspekt/${targetSlug}" data-goto-chapter="${targetSlug}" class="text-[#9a5508] font-semibold underline decoration-[#f4cc92] underline-offset-2 hover:text-[#e28b1f]">${labelHtml}</a>`;
  }

  // Glossary SLOWNIK.md -> open interactive Glossary modal in-app
  if (/^(?:\.\.\/)?SLOWNIK\.md$/i.test(cleanHref)) {
    return `<button type="button" data-open-glossary="true" class="inline text-[#9a5508] font-semibold underline decoration-[#f4cc92] underline-offset-2 hover:text-[#e28b1f] cursor-pointer">${labelHtml}</button>`;
  }

  // APA 7 Cheat sheet -> open integrated APA 7 section in-app
  if (cleanHref.endsWith('zasoby/sciagawka-dobor-testu-i-apa7.md')) {
    return `<a href="#konspekt/apa7-sciagawka" data-goto-chapter="apa7-sciagawka" class="text-[#9a5508] font-semibold underline decoration-[#f4cc92] underline-offset-2 hover:text-[#e28b1f]">${labelHtml}</a>`;
  }

  // Exercises folder or specific exercise file -> open integrated exercise in-app
  if (cleanHref === '../cwiczenia/' || cleanHref === '../cwiczenia') {
    return `<a href="#konspekt/cwiczenie-01" data-goto-chapter="cwiczenie-01" class="text-[#9a5508] font-semibold underline decoration-[#f4cc92] underline-offset-2 hover:text-[#e28b1f]">${labelHtml}</a>`;
  }
  const exMatch = cleanHref.match(/(?:\.\.\/)?cwiczenia\/([^)#/]+\.md)$/);
  if (exMatch && EXERCISE_FILE_TO_SLUG[exMatch[1]]) {
    const exSlug = EXERCISE_FILE_TO_SLUG[exMatch[1]];
    return `<a href="#konspekt/${exSlug}" data-goto-chapter="${exSlug}" class="text-[#9a5508] font-semibold underline decoration-[#f4cc92] underline-offset-2 hover:text-[#e28b1f]">${labelHtml}</a>`;
  }

  // Datasets folder or specific CSV dataset -> open Datasets view in-app
  if (cleanHref.endsWith('dane/README.md') || cleanHref === '../dane/' || cleanHref === '../dane') {
    return `<a href="#dane" data-open-datasets="all" class="text-[#9a5508] font-semibold underline decoration-[#f4cc92] underline-offset-2 hover:text-[#e28b1f]">${labelHtml}</a>`;
  }
  const csvMatch = cleanHref.match(/(?:\.\.\/)?dane\/([^)#/]+\.csv)$/);
  if (csvMatch) {
    const csvFile = csvMatch[1];
    return `<a href="#dane/${csvFile}" data-open-datasets="${escapeHtml(csvFile)}" class="text-[#1f5e54] font-semibold underline decoration-[#84c5ba] underline-offset-2 hover:text-[#2a7b6f]" title="Zobacz opis zmiennych i pobierz zbiór CSV">${labelHtml}</a>`;
  }

  // Local PDF
  if (
    cleanHref.endsWith('zasoby/konspekt-kursu-2026.pdf') ||
    cleanHref.endsWith('zasoby/konspekt-metodologia-i-statystyka.pdf')
  ) {
    return `<a href="./zasoby/konspekt-metodologia-i-statystyka.pdf" target="_blank" rel="noopener noreferrer" class="text-[#9a5508] font-semibold underline hover:text-[#e28b1f]">${labelHtml}</a>`;
  }

  if (cleanHref.startsWith('../')) {
    const repoRel = cleanHref.replace(/^\.\.\//, '');
    return `<a href="${GITHUB_BLOB_BASE}${repoRel}" target="_blank" rel="noopener noreferrer" class="text-[#9a5508] font-semibold underline hover:text-[#e28b1f]">${labelHtml}</a>`;
  }

  return `<a href="${escapeHtml(cleanHref)}" target="_blank" rel="noopener noreferrer" class="text-[#9a5508] font-semibold underline hover:text-[#e28b1f]">${labelHtml}</a>`;
}

function renderInline(raw) {
  // 0. Unwrap LaTeX math mistakenly wrapped in code backticks (e.g. `$r(N - 2)$`)
  raw = raw.replace(/`(\$\$[\s\S]+?\$\$|\$[^`\n]+\$)`/g, '$1');

  const placeholders = [];
  const stash = (html) => {
    const token = `\x00PH${placeholders.length}\x00`;
    placeholders.push(html);
    return token;
  };

  // 1. Escaped characters (\$ and \*)
  let text = raw
    .replace(/\\\$/g, () => stash('&#36;'))
    .replace(/\\\*/g, () => stash('&#42;'));

  // 2. Explicit <br> tags in markdown tables
  text = text.replace(/<br\s*\/?>/gi, () => stash('<br />'));

  // 3. Inline code `...`
  text = text.replace(/`([^`]+)`/g, (_, code) =>
    stash(`<code>${escapeHtml(code)}</code>`)
  );

  // 4a. Display math $$...$$ (e.g. inside indented list items)
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) =>
    stash(
      `<div class="my-2.5 overflow-x-auto py-1" data-math="${escapeHtml(tex.trim())}" data-display="true"></div>`
    )
  );

  // 4b. Inline math $...$
  text = text.replace(/\$([^$\n]+)\$/g, (_, tex) =>
    stash(
      `<span class="inline-block align-baseline" data-math="${escapeHtml(tex.trim())}" data-display="false"></span>`
    )
  );

  // 5. Escape remaining HTML entities
  text = escapeHtml(text);

  // 6. Links [label](href) — stash resolved anchor/button so nested * inside URLs won't break
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const formattedLabel = label
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return stash(resolveLinkHtml(formattedLabel, href));
  });

  // 7. Bold (**...**) FIRST (non-greedy so nested *...* inside bold works!), then Italic (*...*)
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  // 8. Restore placeholders (loop twice in case link labels contained stashed code/math)
  let prev;
  do {
    prev = text;
    text = text.replace(/\x00PH(\d+)\x00/g, (_, idx) => placeholders[Number(idx)]);
  } while (text !== prev);

  return text;
}

const LANG_LABELS = {
  r: 'Język R',
  python: 'Python',
  py: 'Python',
  jamovi: 'Ścieżka w pakiecie jamovi',
  text: 'Schemat / Wzór',
  bash: 'Terminal',
};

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

    // Fenced code block ```lang ... ```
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
      const codeText = codeLines.join('\n');
      html.push(
        `<div class="my-4 rounded-xl border border-[#cfd8dd] bg-[#1e293b] text-slate-100 overflow-hidden shadow-2xs">` +
          `<div class="flex items-center justify-between px-3.5 py-1.5 bg-[#0f172a] border-b border-slate-700/80 text-[11px] font-mono text-slate-300">` +
            `<span>${escapeHtml(langLabel)}</span>` +
            `<button type="button" data-copy-code="${escapeHtml(codeText)}" class="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 font-sans font-semibold text-[11px] transition-colors cursor-pointer">Kopiuj</button>` +
          `</div>` +
          `<pre class="p-3.5 text-xs font-mono leading-relaxed overflow-x-auto"><code class="!bg-transparent !p-0 !text-slate-100">${escapeHtml(codeText)}</code></pre>` +
        `</div>`
      );
      continue;
    }

    // Collapsible <details> ... </details>
    if (trimmed === '<details>' || trimmed.startsWith('<details ')) {
      i++;
      let summaryText = 'Rozwiń szczegóły';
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
      const innerHtml = renderBlocks(innerLines, null);
      html.push(
        `<details class="group my-4 rounded-xl border border-[#cfd8dd] bg-[#fafbfc] overflow-hidden open:bg-white open:shadow-2xs transition-all">` +
          `<summary class="flex items-center justify-between gap-2 px-4 py-3 cursor-pointer select-none font-bold text-xs sm:text-sm text-[#1f2d35] bg-[#f4f6f7] hover:bg-[#e8edf0] transition-colors list-none">` +
            `<span>${renderInline(summaryText)}</span>` +
            `<span class="text-[11px] font-semibold text-[#9a5508] bg-[#fef5e7] border border-[#f4cc92] px-2 py-0.5 rounded-md shrink-0 group-open:hidden">Pokaż ↓</span>` +
            `<span class="text-[11px] font-semibold text-[#344b57] bg-white border border-[#cfd8dd] px-2 py-0.5 rounded-md shrink-0 hidden group-open:inline">Zwiń ↑</span>` +
          `</summary>` +
          `<div class="p-4 sm:p-5 border-t border-[#dfe5e8] space-y-3 text-xs sm:text-sm leading-relaxed">${innerHtml}</div>` +
        `</details>`
      );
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
        note: 'Studium przypadku / Przykład',
        tip: 'Wskazówka / Laboratorium',
        warning: 'Ważna przestroga metodologiczna',
        important: 'Zasada kluczowa',
      }[calloutType];

      const labButtons = LAB_BUTTONS_BY_CALLOUT_ID[calloutId] || [];
      const tutorialMeta = TUTORIAL_DECK_BY_CALLOUT_ID[calloutId];
      const primaryTab = labButtons.length > 0 ? labButtons[0].tab : null;

      if (tutorialMeta) {
        // Render interactive lightweight basic-mode simulation directly in the konspekt reader
        html.push(`<!--MINI_SIM:${tutorialMeta.id}-->`);
        continue;
      }

      const actionItems = [
        ...labButtons.map(
          (b) =>
            `<button type="button" data-switch-tab="${b.tab}" class="px-3.5 py-2 bg-[#253640] hover:bg-[#1a262d] text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer">${escapeHtml(b.label)}</button>`
        ),
        ...(tutorialMeta && primaryTab
          ? [
              `<button type="button" data-launch-tutorial="${tutorialMeta.id}" data-tutorial-tab="${primaryTab}" class="px-3.5 py-2 bg-white hover:bg-[#fef5e7] text-[#9a5508] border border-[#e6b979] font-semibold text-xs rounded-lg transition-colors cursor-pointer">Uruchom z samouczkiem krok po kroku →</button>`,
            ]
          : []),
      ];

      const buttonsHtml =
        actionItems.length > 0
          ? `<div class="mt-3.5 pt-3 border-t border-[#e5d5bc]/70 flex flex-wrap gap-2">${actionItems.join('')}</div>`
          : '';

      html.push(
        `<div class="my-5 p-4 sm:p-5 rounded-xl border-l-4 border ${styles}">` +
          `<div class="text-[11px] font-bold uppercase tracking-wider opacity-75 mb-1">${badgeLabel}</div>` +
          (calloutTitle
            ? `<div class="font-bold text-sm sm:text-base mb-2">${renderInline(calloutTitle)}</div>`
            : '') +
          `<div class="space-y-2 text-sm leading-relaxed">${bodyHtml}</div>` +
          buttonsHtml +
          `</div>`
      );
      continue;
    }

    // Display math $$...$$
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
      html.push(
        `<div class="my-3.5 rounded-xl bg-[#fafbfc] border border-[#e8edf0] px-3.5 py-2.5 overflow-x-auto" data-math="${escapeHtml(tex)}" data-display="true"></div>`
      );
      continue;
    }

    // Headings H2 / H3 / H4 (with special Step badge styling for "Krok X.")
    const hMatch = trimmed.match(/^(#{2,4})\s+(.+?)(?:\s+\{[^}]+\})?$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const rawTitle = hMatch[2].trim();
      const plainTitle = rawTitle
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/\$([^$]+)\$/g, '$1');
      const id = slugify(plainTitle);
      const stepMatch = rawTitle.match(/^Krok\s+(\d+)\.\s+(.+)$/i);

      if (level === 2 && subsectionsOut) {
        subsectionsOut.push({ id, title: plainTitle });
      }

      if (level === 3 && stepMatch) {
        html.push(
          `<h3 id="${id}" class="flex flex-wrap items-center gap-2.5 pt-3 mt-7 border-t border-[#eef2f4]">` +
            `<span class="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#344b57] text-[#f4cc92] font-mono text-xs font-extrabold uppercase tracking-wider shrink-0">Krok ${stepMatch[1]}</span>` +
            `<span>${renderInline(stepMatch[2])}</span>` +
          `</h3>`
        );
      } else {
        html.push(`<h${level} id="${id}">${renderInline(rawTitle)}</h${level}>`);
      }
      i++;
      continue;
    }

    // Markdown table (split | outside $...$ and `...` so $|z_e|$ works in cells)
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
        '<thead><tr>' +
        headers.map((h) => `<th>${renderInline(h)}</th>`).join('') +
        '</tr></thead>';
      const tbody =
        '<tbody>' +
        rows
          .map((r) => '<tr>' + r.map((c) => `<td>${renderInline(c)}</td>`).join('') + '</tr>')
          .join('') +
        '</tbody>';
      const mobileScrollHint =
        headers.length >= 5
          ? `<div class="sm:hidden px-3 py-1 bg-[#f4f6f7] border-b border-[#dfe5e8] text-[10px] font-semibold text-[#6d7b83] flex items-center justify-between"><span>Tabela wielokolumnowa</span><span>Przesuń w bok →</span></div>`
          : '';
      html.push(
        `<div class="my-4 rounded-xl border border-[#dfe5e8] overflow-hidden bg-white shadow-2xs">${mobileScrollHint}<div class="overflow-x-auto mobile-table-scroll"><table class="!my-0">${thead}${tbody}</table></div></div>`
      );
      continue;
    }

    // Blockquote > (with automatic 1-click Copy button for APA 7 statistical report templates)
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
      const joinedRaw = nonEmptyParas.join('\n\n');
      const isApaReport =
        /\$(?:t\(|r\(|r_s\(|r_\{|\\chi\^2|F\(|U\s*=)/.test(joinedRaw) &&
        !joinedRaw.startsWith('**Powiązan');

      if (isApaReport) {
        const plainApa = joinedRaw
          .replace(/\{,\}/g, ',')
          .replace(/\\text\{([^}]*)\}/g, '$1')
          .replace(/\\chi\^2/g, 'χ²')
          .replace(/\\Delta\s*/g, 'Δ')
          .replace(/\\beta/g, 'β')
          .replace(/\\alpha/g, 'α')
          .replace(/\\rho/g, 'ρ')
          .replace(/\\;|\\quad|\\,/g, ' ')
          .replace(/r_\{\\text\{cząstk\.\}\}/g, 'r_cząstk.')
          .replace(/r_\{rb\}/g, 'r_rb')
          .replace(/\$([^$]+)\$/g, '$1')
          .replace(/\*\*(.+?)\*\*/g, '$1')
          .replace(/\*([^*]+)\*/g, '$1')
          .replace(/\s+\n/g, '\n')
          .trim();

        const parasHtml = nonEmptyParas.map((p) => `<p>${renderInline(p)}</p>`).join('');
        html.push(
          `<div class="my-4 rounded-xl border border-[#f4cc92] bg-[#fef5e7]/55 overflow-hidden">` +
            `<div class="flex items-center justify-between gap-2 px-3.5 py-1.5 bg-[#fef5e7] border-b border-[#f4cc92]/80">` +
              `<span class="text-[11px] font-bold uppercase tracking-wider text-[#9a5508]">Wzorzec opisu wyniku wg APA 7</span>` +
              `<button type="button" data-copy-code="${escapeHtml(plainApa)}" class="px-2.5 py-0.5 rounded-md bg-white hover:bg-[#fde9cb] border border-[#f4cc92] text-[#9a5508] font-semibold text-[11px] transition-colors cursor-pointer">Kopiuj wzorzec</button>` +
            `</div>` +
            `<div class="p-3.5 sm:p-4 text-xs sm:text-sm text-[#253640] leading-relaxed space-y-2 not-italic">${parasHtml}</div>` +
          `</div>`
        );
      } else {
        const parasHtml = nonEmptyParas.map((p) => renderInline(p)).join('<br /><br />');
        html.push(`<blockquote>${parasHtml}</blockquote>`);
      }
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

    // Paragraph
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

function buildChapters() {
  const chapters = [];

  for (const entry of CONTENT_ENTRIES) {
    const fullPath = path.join(entry.dir, entry.file);
    const raw = fs.readFileSync(fullPath, 'utf-8').replace(/\r\n/g, '\n');
    const lines = raw.split('\n');

    let title = entry.file;
    let bodyStart = 0;
    for (let idx = 0; idx < lines.length; idx++) {
      const m = lines[idx].trim().match(/^#\s+(.+?)(?:\s+\{[^}]+\})?$/);
      if (m) {
        title = m[1]
          .replace(/\*\*(.+?)\*\*/g, '$1')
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
      .replace(/<\/?(?:details|summary)>/g, ' ')
      .replace(/[#*`>|_]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const wordCount = plainText.split(/\s+/).filter(Boolean).length;
    const readingMinutes = Math.max(2, Math.round(wordCount / 185));

    chapters.push({
      id: entry.slug,
      slug: entry.slug,
      number: entry.number,
      badge: entry.badge,
      category: entry.category,
      readingMinutes,
      relatedLabs: entry.relatedLabs,
      title,
      subsections,
      excerpt: plainText.slice(0, 240) + '...',
      searchableText: (title + ' ' + plainText).toLowerCase(),
      plainText,
      htmlContent,
    });
  }

  const out =
    `/**\n` +
    ` * @license\n` +
    ` * SPDX-License-Identifier: Apache-2.0\n` +
    ` * AUTO-GENERATED by scripts/build-content.mjs\n` +
    ` */\n\n` +
    `export interface SubsectionItem {\n  id: string;\n  title: string;\n}\n\n` +
    `export interface RelatedLabItem {\n  tab: number;\n  label: string;\n}\n\n` +
    `export type ChapterCategory = 'module' | 'reference' | 'practice';\n\n` +
    `export interface CourseChapter {\n` +
    `  id: string;\n` +
    `  slug: string;\n` +
    `  number: number;\n` +
    `  badge: string;\n` +
    `  category: ChapterCategory;\n` +
    `  readingMinutes: number;\n` +
    `  relatedLabs: RelatedLabItem[];\n` +
    `  title: string;\n` +
    `  subsections: SubsectionItem[];\n` +
    `  excerpt: string;\n` +
    `  searchableText: string;\n` +
    `  plainText: string;\n` +
    `  htmlContent: string;\n` +
    `}\n\n` +
    `export const COURSE_CHAPTERS: CourseChapter[] = ${JSON.stringify(chapters, null, 2)};\n`;

  fs.writeFileSync(OUT_CHAPTERS, out, 'utf-8');
  console.log(`Wrote ${chapters.length} entries to ${OUT_CHAPTERS}`);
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
            .replace(/\*\*(.+?)\*\*/g, '$1')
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

function syncPublicDatasets() {
  fs.mkdirSync(PUBLIC_DANE_DIR, { recursive: true });
  const csvFiles = fs.readdirSync(DANE_DIR).filter((f) => f.endsWith('.csv')).sort();
  const previews = {};

  for (const file of csvFiles) {
    const src = path.join(DANE_DIR, file);
    const dst = path.join(PUBLIC_DANE_DIR, file);
    fs.copyFileSync(src, dst);

    const raw = fs.readFileSync(src, 'utf-8').replace(/\r\n/g, '\n').trim();
    const lines = raw.split('\n');
    const headers = lines[0].split(',');
    const sampleRows = lines.slice(1, 6).map((r) => r.split(','));
    previews[file] = {
      rowCount: lines.length - 1,
      headers,
      sampleRows,
    };
  }

  const datasetsMeta = [
    {
      file: 'interwencja-wyobrazeniowa-fit.csv',
      title: 'Trening wyobrażeń funkcjonalnych (FIT) a redukcja masy ciała',
      relatedModules: [
        { slug: '01-nauka-a-wiedza-potoczna', label: 'Moduł 01' },
        { slug: '08-porownywanie-grup-test-t', label: 'Moduł 08' },
        { slug: 'cwiczenie-08', label: 'Ćwiczenie 8' },
      ],
      relatedLabTab: 5,
      description:
        'Zbiór inspirowany randomizowanym badaniem klinicznym Solbrig i in. (2019). Pozwala przećwiczyć różnicę między pasywnym warunkiem kontrolnym a aktywnym warunkiem kontrolnym (rozmowa motywacyjna MI) oraz moc statystyczną.',
      variables: [
        { name: 'id', desc: 'Identyfikator osoby badanej (1–120)', scale: 'Nominalna' },
        { name: 'warunek', desc: 'fit_wyobrazenia (n=40), aktywna_kontrola_mi (n=40), brak_interwencji (n=40)', scale: 'Nominalna' },
        { name: 'wiek', desc: 'Wiek osoby badanej (lata)', scale: 'Ilorazowa' },
        { name: 'plec', desc: 'Płeć deklarowana (K / M)', scale: 'Nominalna' },
        { name: 'masa_poczatkowa_kg', desc: 'Masa ciała w preteście (kg)', scale: 'Ilorazowa' },
        { name: 'masa_po_6_mies_kg', desc: 'Masa ciała po 6 miesiącach (kg)', scale: 'Ilorazowa' },
        { name: 'redukcja_masy_kg', desc: 'Spadek masy ciała w kg (wartości dodatnie = redukcja)', scale: 'Ilorazowa' },
        { name: 'motywacja_wewnetrzna', desc: 'Nasilenie motywacji wewnętrznej po interwencji (1–7)', scale: 'Quasi-interwałowa' },
      ],
      rSnippet: `dane_fit <- read.csv("dane/interwencja-wyobrazeniowa-fit.csv")\n# Porównanie FIT vs brak interwencji:\nt.test(redukcja_masy_kg ~ warunek,\n       data = subset(dane_fit, warunek != "aktywna_kontrola_mi"))`,
      jamoviHint: 'Analyses → T-Tests → Independent Samples T-Test (Dependent: redukcja_masy_kg, Grouping: warunek; zaznacz Student’s, Welch’s, Effect size oraz Descriptives).',
    },
    {
      file: 'lek-matematyczny-amas.csv',
      title: 'Lęk przed matematyką (AMAS), warsztat redukcji lęku a wynik kolokwium ze statystyki',
      relatedModules: [
        { slug: '03-operacjonalizacja-pomiar-i-proba', label: 'Moduł 03' },
        { slug: '04-statystyka-opisowa-i-wizualizacja', label: 'Moduł 04' },
        { slug: '08-porownywanie-grup-test-t', label: 'Moduł 08' },
      ],
      relatedLabTab: 1,
      description:
        'Wielozmiennowy zbiór studencki łączący plan eksperymentalny (warsztat redukcji lęku vs grupa kontrolna) z pomiarem korelacyjnym (AMAS, SES, SWLS, godziny nauki).',
      variables: [
        { name: 'id', desc: 'Identyfikator osoby badanej (1–100)', scale: 'Nominalna' },
        { name: 'warunek_eksperymentalny', desc: 'interwencja_redukcji_leku (n=50) vs grupa_kontrolna (n=50)', scale: 'Nominalna' },
        { name: 'rok_studiow', desc: 'Rok studiów psychologicznych (1, 2, 3)', scale: 'Porządkowa' },
        { name: 'lek_amas', desc: 'Wynik w Skróconej Skali Lęku przed Matematyką AMAS (9–45)', scale: 'Quasi-interwałowa' },
        { name: 'czas_nauki_tygodniowo_h', desc: 'Tygodniowy czas nauki własnej (godziny)', scale: 'Ilorazowa' },
        { name: 'samoocena_ses', desc: 'Skala Samooceny Rosenberga SES (10–40)', scale: 'Quasi-interwałowa' },
        { name: 'satysfakcja_swls', desc: 'Skala Satysfakcji z Życia SWLS (5–35)', scale: 'Quasi-interwałowa' },
        { name: 'wynik_testu_statystyka', desc: 'Wynik końcowego testu ze statystyki (0–40 pkt)', scale: 'Ilorazowa' },
      ],
      rSnippet: `dane_amas <- read.csv("dane/lek-matematyczny-amas.csv")\ncor.test(dane_amas$lek_amas, dane_amas$wynik_testu_statystyka)\nt.test(wynik_testu_statystyka ~ warunek_eksperymentalny, data = dane_amas)`,
      jamoviHint: 'Exploration → Descriptives (wykresy skrzynkowe i wiolinowe); T-Tests → Independent Samples T-Test; Regression → Correlation Matrix.',
    },
    {
      file: 'sen-stres-koncentracja.csv',
      title: 'Długość snu, stres (zmienna zakłócająca) a koncentracja uwagi',
      relatedModules: [
        { slug: '09-korelacja-i-wspolzmiennosc', label: 'Moduł 09' },
        { slug: 'cwiczenie-07', label: 'Ćwiczenie 7' },
      ],
      relatedLabTab: 6,
      description:
        'Zbiór demonstrujący mechanizm zmiennej zakłócającej: silna korelacja prosta r = 0,54 między snem a koncentracją po kontroli poziomu stresu spada do korelacji cząstkowej r = 0,27 i semicząstkowej sr = 0,22 (sr² = 4,8%).',
      variables: [
        { name: 'id', desc: 'Identyfikator osoby badanej (1–150)', scale: 'Nominalna' },
        { name: 'poziom_stresu_pss', desc: 'Odczuwany stres — zmienna zakłócająca Z (4–40 pkt)', scale: 'Quasi-interwałowa' },
        { name: 'godziny_snu', desc: 'Średnia dobowa długość snu — predyktor X (godziny)', scale: 'Ilorazowa' },
        { name: 'koncentracja_uwagi_pkt', desc: 'Wynik zadania koncentracji uwagi — zmienna Y (0–100 pkt)', scale: 'Ilorazowa' },
      ],
      rSnippet: `dane_sen <- read.csv("dane/sen-stres-koncentracja.csv")\ncor.test(dane_sen$godziny_snu, dane_sen$koncentracja_uwagi_pkt)\n# Regresja hierarchiczna (przyrost R² = sr²):\nm1 <- lm(koncentracja_uwagi_pkt ~ poziom_stresu_pss, data = dane_sen)\nm2 <- lm(koncentracja_uwagi_pkt ~ poziom_stresu_pss + godziny_snu, data = dane_sen)\nanova(m1, m2)`,
      jamoviHint: 'Analyses → Regression → Partial Correlation (Variables: godziny_snu, koncentracja_uwagi_pkt; Control Variables: poziom_stresu_pss; zaznacz Semipartial).',
    },
    {
      file: 'covid-ryzyko-intencje.csv',
      title: 'Percepcja ryzyka i obawy przed restrykcjami a intencje profilaktyczne',
      relatedModules: [
        { slug: '10-regresja-liniowa-i-diagnostyka', label: 'Moduł 10' },
        { slug: 'cwiczenie-03', label: 'Ćwiczenie 3' },
      ],
      relatedLabTab: 7,
      description:
        'Zbiór wykładowy do regresji liniowej prostej, wielokrotnej i hierarchicznej (N = 245) z pełną diagnostyką założeń (VIF, wykres Q–Q reszt, homoskedastyczność, odległość Cooka).',
      variables: [
        { name: 'id', desc: 'Identyfikator osoby badanej (1–245)', scale: 'Nominalna' },
        { name: 'ocena_ryzyka', desc: 'Subiektywna ocena ryzyka zakażenia — predyktor X₁ (1–7)', scale: 'Quasi-interwałowa' },
        { name: 'obawy_restrykcje', desc: 'Obawy dotyczące restrykcji — predyktor X₂ (1–7)', scale: 'Quasi-interwałowa' },
        { name: 'intencje_behawioralne', desc: 'Intencje zachowań profilaktycznych — zmienna wyjaśniana Y (1–7)', scale: 'Quasi-interwałowa' },
      ],
      rSnippet: `dane_cov <- read.csv("dane/covid-ryzyko-intencje.csv")\nmodel <- lm(intencje_behawioralne ~ ocena_ryzyka + obawy_restrykcje, data = dane_cov)\nsummary(model)\nplot(model) # wykresy diagnostyczne reszt i odległości Cooka`,
      jamoviHint: 'Analyses → Regression → Linear Regression (Model Builder: Blok 1 ocena_ryzyka, Blok 2 obawy_restrykcje; Assumption Checks: Collinearity, Normality, Q-Q plot, Residual plots, Cook’s distance).',
    },
  ].map((meta) => ({
    ...meta,
    ...previews[meta.file],
  }));

  const out =
    `/**\n` +
    ` * @license\n` +
    ` * SPDX-License-Identifier: Apache-2.0\n` +
    ` * AUTO-GENERATED by scripts/build-content.mjs from ./dane/*.csv\n` +
    ` */\n\n` +
    `export interface DatasetVariable {\n  name: string;\n  desc: string;\n  scale: string;\n}\n\n` +
    `export interface CourseDataset {\n` +
    `  file: string;\n` +
    `  title: string;\n` +
    `  rowCount: number;\n` +
    `  relatedModules: { slug: string; label: string }[];\n` +
    `  relatedLabTab: number;\n` +
    `  description: string;\n` +
    `  variables: DatasetVariable[];\n` +
    `  headers: string[];\n` +
    `  sampleRows: string[][];\n` +
    `  rSnippet: string;\n` +
    `  jamoviHint: string;\n` +
    `}\n\n` +
    `export const COURSE_DATASETS: CourseDataset[] = ${JSON.stringify(datasetsMeta, null, 2)};\n`;

  fs.writeFileSync(OUT_DATASETS, out, 'utf-8');
  console.log(`Synced ${csvFiles.length} CSV datasets to ${PUBLIC_DANE_DIR} and ${OUT_DATASETS}`);
}

function syncStaticDownloads() {
  const publicZasoby = path.join(ROOT, 'public', 'zasoby');
  const publicObrazy = path.join(publicZasoby, 'obrazy');
  const publicWyklady = path.join(ROOT, 'public', 'wyklady');
  fs.mkdirSync(publicObrazy, { recursive: true });
  fs.mkdirSync(publicWyklady, { recursive: true });

  const logoSrc = path.join(ZASOBY_DIR, 'obrazy', 'logo-cridm.png');
  if (fs.existsSync(logoSrc)) {
    fs.copyFileSync(logoSrc, path.join(publicObrazy, 'logo-cridm.png'));
  }

  const konspektPdfSrc = path.join(ZASOBY_DIR, 'konspekt-metodologia-i-statystyka.pdf');
  if (fs.existsSync(konspektPdfSrc)) {
    fs.copyFileSync(konspektPdfSrc, path.join(publicZasoby, 'konspekt-metodologia-i-statystyka.pdf'));
  }

  const slidesPdfSrc = path.join(
    ROOT,
    'wyklady',
    'podstawy-metodologii-i-statystyki-2026-prezentacja.pdf'
  );
  if (fs.existsSync(slidesPdfSrc)) {
    fs.copyFileSync(
      slidesPdfSrc,
      path.join(publicWyklady, 'podstawy-metodologii-i-statystyki-2026-prezentacja.pdf')
    );
  }
}

buildChapters();
buildGlossary();
syncPublicDatasets();
syncStaticDownloads();

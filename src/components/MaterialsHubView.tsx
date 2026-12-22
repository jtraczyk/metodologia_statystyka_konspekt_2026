/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useCallback } from 'react';
import katex from 'katex';
import {
  Download,
  FileText,
  ClipboardList,
  Database,
  BookMarked,
  Presentation,
  FlaskConical,
} from 'lucide-react';
import { COURSE_CHAPTERS } from '../data/courseChapters';
import { PortalTabNumber } from '../types/appTab';
import { DatasetsExplorerPanel } from './DatasetsExplorerPanel';
import { assetUrl } from '../utils/assetUrl';

export type MaterialsSubTab = 'overview' | 'exercises' | 'apa7' | 'datasets';

interface MaterialsHubViewProps {
  subTab: MaterialsSubTab;
  activeExerciseSlug: string;
  highlightedDatasetFile: string | null;
  onChangeSubTab: (subTab: MaterialsSubTab, target?: string | null) => void;
  onOpenModule: (slug: string) => void;
  onSelectLab: (tab: PortalTabNumber) => void;
  onOpenGlossary: (query?: string) => void;
}

export const MaterialsHubView: React.FC<MaterialsHubViewProps> = ({
  subTab,
  activeExerciseSlug,
  highlightedDatasetFile,
  onChangeSubTab,
  onOpenModule,
  onSelectLab,
  onOpenGlossary,
}) => {
  const articleRef = useRef<HTMLDivElement>(null);

  const exercises = useMemo(
    () => COURSE_CHAPTERS.filter((c) => c.category === 'practice'),
    []
  );
  const apaChapter = useMemo(
    () => COURSE_CHAPTERS.find((c) => c.slug === 'apa7-sciagawka'),
    []
  );

  const activeDoc = useMemo(() => {
    if (subTab === 'apa7') return apaChapter || null;
    if (subTab === 'exercises') {
      return exercises.find((e) => e.slug === activeExerciseSlug) || exercises[0] || null;
    }
    return null;
  }, [subTab, activeExerciseSlug, apaChapter, exercises]);

  const renderMath = useCallback((container: HTMLElement | null) => {
    if (!container) return;
    const mathNodes = container.querySelectorAll<HTMLElement>('[data-math]');
    mathNodes.forEach((node) => {
      const tex = node.getAttribute('data-math') || '';
      const isDisplay = node.getAttribute('data-display') === 'true';
      try {
        katex.render(tex, node, {
          throwOnError: false,
          displayMode: isDisplay,
          strict: false,
        });
      } catch {
        node.textContent = tex;
      }
    });
  }, []);

  useEffect(() => {
    if (activeDoc) {
      renderMath(articleRef.current);
    }
  }, [activeDoc, renderMath]);

  const handleArticleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    const copyBtn = target.closest('[data-copy-code]') as HTMLButtonElement | null;
    if (copyBtn) {
      const code = copyBtn.getAttribute('data-copy-code') || '';
      navigator.clipboard?.writeText(code).catch(() => {});
      const prev = copyBtn.textContent;
      copyBtn.textContent = 'Skopiowano ✓';
      window.setTimeout(() => {
        copyBtn.textContent = prev || 'Kopiuj';
      }, 1800);
      return;
    }

    const labBtn = target.closest('[data-switch-tab]') as HTMLElement | null;
    if (labBtn) {
      const tabNum = Number(labBtn.getAttribute('data-switch-tab'));
      if (tabNum >= 1 && tabNum <= 7) {
        onSelectLab(tabNum as PortalTabNumber);
      }
      return;
    }

    const glossaryBtn = target.closest('[data-open-glossary]') as HTMLElement | null;
    if (glossaryBtn) {
      e.preventDefault();
      onOpenGlossary('');
      return;
    }

    const dsLink = target.closest('[data-open-datasets]') as HTMLElement | null;
    if (dsLink) {
      e.preventDefault();
      const fileAttr = dsLink.getAttribute('data-open-datasets');
      onChangeSubTab('datasets', fileAttr && fileAttr !== 'all' ? fileAttr : null);
      return;
    }

    const chLink = target.closest('[data-goto-chapter]') as HTMLElement | null;
    if (chLink) {
      e.preventDefault();
      const chSlug = chLink.getAttribute('data-goto-chapter');
      if (!chSlug) return;
      if (chSlug === 'apa7-sciagawka') {
        onChangeSubTab('apa7', null);
      } else if (chSlug.startsWith('cwiczenie-')) {
        onChangeSubTab('exercises', chSlug);
      } else {
        onOpenModule(chSlug);
      }
    }
  };

  const navPills: { id: MaterialsSubTab; label: string }[] = [
    { id: 'overview', label: 'Pliki do pobrania i przegląd' },
    { id: 'exercises', label: `Ćwiczenia (1–${exercises.length})` },
    { id: 'apa7', label: 'Kompendium APA 7' },
    { id: 'datasets', label: 'Zbiory danych CSV' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Sub-navigation bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#dfe5e8] pb-4">
        {navPills.map((pill) => {
          const isActive = subTab === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() =>
                onChangeSubTab(
                  pill.id,
                  pill.id === 'exercises' ? activeExerciseSlug : null
                )
              }
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#253640] text-white'
                  : 'bg-white hover:bg-[#eef2f5] text-[#344b57] border border-[#cfd8dd]'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* 1. Overview & PDF Downloads */}
      {subTab === 'overview' && (
        <div className="space-y-8">
          <section className="space-y-3">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1a262d] tracking-tight">
              Materiały dydaktyczne do pobrania
            </h1>
            <p className="text-sm text-[#5a6c77]">
              Aktualny skrypt konspektu oraz kompletna prezentacja z wykładów w formacie PDF.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="bg-white rounded-2xl border border-[#dfe5e8] p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9a5508] mb-1">
                    <FileText className="w-4 h-4 text-[#e28b1f]" />
                    <span>Skrypt kursu (PDF)</span>
                  </div>
                  <h2 className="text-base font-bold text-[#1a262d]">
                    Konspekt: Metodologia badań psychologicznych i statystyka
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#5a6c77] leading-relaxed mt-1.5">
                    Pełne, ujednolicone wydanie wszystkich 12 modułów konspektu wraz z wzorcami
                    raportowania APA 7 oraz słownikiem terminologicznym PL–EN do czytania offline i
                    druku.
                  </p>
                </div>
                <div>
                  <a
                    href={assetUrl('zasoby/konspekt-metodologia-i-statystyka.pdf')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#253640] hover:bg-[#1a262d] text-white text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Pobierz konspekt PDF</span>
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#dfe5e8] p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#344b57] mb-1">
                    <Presentation className="w-4 h-4 text-[#5a6c77]" />
                    <span>Slajdy wykładowe (PDF)</span>
                  </div>
                  <h2 className="text-base font-bold text-[#1a262d]">
                    Prezentacja wykładowa: Podstawy metodologii i statystyki
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#5a6c77] leading-relaxed mt-1.5">
                    Kompletny zestaw slajdów omawianych na wykładzie (262 strony): schematy pojęć,
                    ryciny z oryginalnych artykułów empirycznych i przykłady analiz.
                  </p>
                </div>
                <div>
                  <a
                    href={assetUrl('wyklady/podstawy-metodologii-i-statystyki-2026-prezentacja.pdf')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#1f2d35] border border-[#cfd8dd] text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Pobierz slajdy PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#1a262d] tracking-tight">
              Ćwiczenia praktyczne, dane i narzędzia pomocnicze
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => onChangeSubTab('exercises', 'cwiczenie-01')}
                className="text-left bg-white hover:bg-[#f8fafb] rounded-xl border border-[#dfe5e8] p-4 transition-colors cursor-pointer"
              >
                <ClipboardList className="w-5 h-5 text-[#253640] mb-2" />
                <h3 className="text-sm font-bold text-[#1a262d]">
                  Zestawy ćwiczeń (1–{exercises.length})
                </h3>
                <p className="text-xs text-[#5a6c77] leading-relaxed mt-1">
                  Scenariusze badawcze, diagnoza błędów metodologicznych, symulacje i raportowanie
                  APA 7 z ukrytymi rozwiązaniami wzorcowymi.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onChangeSubTab('apa7', null)}
                className="text-left bg-white hover:bg-[#f8fafb] rounded-xl border border-[#dfe5e8] p-4 transition-colors cursor-pointer"
              >
                <FileText className="w-5 h-5 text-[#9a5508] mb-2" />
                <h3 className="text-sm font-bold text-[#1a262d]">Kompendium APA 7</h3>
                <p className="text-xs text-[#5a6c77] leading-relaxed mt-1">
                  Tabela doboru testu statystycznego do skali pomiarowej i gotowe szablony zdań do
                  skopiowania.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onChangeSubTab('datasets', null)}
                className="text-left bg-white hover:bg-[#f8fafb] rounded-xl border border-[#dfe5e8] p-4 transition-colors cursor-pointer"
              >
                <Database className="w-5 h-5 text-[#2a7b6f] mb-2" />
                <h3 className="text-sm font-bold text-[#1a262d]">4 zbiory danych CSV</h3>
                <p className="text-xs text-[#5a6c77] leading-relaxed mt-1">
                  Pliki CSV gotowe do otwarcia w jamovi i R wraz z opisem zmiennych i kodem
                  startowym.
                </p>
              </button>
            </div>

            <div className="bg-white rounded-xl border border-[#dfe5e8] p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BookMarked className="w-5 h-5 text-[#9a5508] shrink-0" />
                <div>
                  <div className="text-sm font-bold text-[#1a262d]">
                    Słownik terminologii metodologicznej i statystycznej PL–EN
                  </div>
                  <div className="text-xs text-[#5a6c77]">
                    80 ujednoliconych pojęć z definicjami — dostępny w każdym miejscu aplikacji pod
                    skrótem <kbd className="px-1.5 py-0.5 rounded bg-[#f4f6f7] border border-[#cfd8dd] font-mono text-[11px]">Alt + S</kbd>.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenGlossary('')}
                className="px-3.5 py-1.5 rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-xs font-semibold cursor-pointer"
              >
                Otwórz słownik
              </button>
            </div>
          </section>
        </div>
      )}

      {/* 2 & 3. Exercises or APA 7 Reader */}
      {(subTab === 'exercises' || subTab === 'apa7') && activeDoc && (
        <div className="space-y-4">
          {subTab === 'exercises' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
              {exercises.map((ex) => {
                const isSelected = ex.slug === activeDoc.slug;
                return (
                  <button
                    key={ex.slug}
                    type="button"
                    onClick={() => onChangeSubTab('exercises', ex.slug)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#253640] text-white border-[#253640]'
                        : 'bg-white hover:bg-[#f8fafb] text-[#1e293b] border-[#dfe5e8]'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-mono font-bold uppercase ${
                        isSelected ? 'text-[#f4cc92]' : 'text-[#9a5508]'
                      }`}
                    >
                      {ex.badge}
                    </div>
                    <div className="text-xs font-semibold line-clamp-2 mt-0.5">
                      {ex.title.replace(/^Ćwiczenie\s+\d+:\s*/i, '')}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <article className="bg-white rounded-2xl border border-[#dfe5e8] p-6 sm:p-10">
            <div className="pb-4 mb-6 border-b border-[#e5eaed]">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#9a5508] mb-1">
                {activeDoc.category === 'reference'
                  ? 'Kompendium praktyczne'
                  : `Arkusz ćwiczeń · ${activeDoc.badge}`}
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#1a262d] leading-snug">
                {activeDoc.title}
              </h1>

              {activeDoc.relatedLabs.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  {activeDoc.relatedLabs.map((lab) => (
                    <button
                      key={lab.tab}
                      type="button"
                      onClick={() => onSelectLab(lab.tab as PortalTabNumber)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-xs font-semibold cursor-pointer"
                    >
                      <FlaskConical className="w-3.5 h-3.5 text-[#e28b1f]" />
                      <span>{lab.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div
              ref={articleRef}
              onClick={handleArticleClick}
              className="konspekt-body max-w-none text-[#1e293b] text-[15.5px] sm:text-base leading-[1.75] space-y-4
                [&_p]:max-w-[75ch] [&_li]:max-w-[73ch]
                [&_h2]:text-lg sm:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#1a262d] [&_h2]:mt-8 [&_h2]:pb-1.5 [&_h2]:border-b [&_h2]:border-[#e5eaed]
                [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#253640] [&_h3]:mt-6
                [&_h4]:text-sm [&_h4]:font-bold [&_h4]:text-[#253640] [&_h4]:mt-4
                [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5
                [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5
                [&_blockquote]:border-l-4 [&_blockquote]:border-[#ef9421] [&_blockquote]:bg-[#fef5e7]/50 [&_blockquote]:py-2.5 [&_blockquote]:px-4 [&_blockquote]:rounded-r-xl [&_blockquote]:text-[#253640]
                [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs sm:[&_table]:text-sm [&_table]:my-4
                [&_th]:bg-[#f4f6f7] [&_th]:text-[#1a262d] [&_th]:font-bold [&_th]:p-2.5 [&_th]:border [&_th]:border-[#cfd8dd] [&_th]:text-left
                [&_td]:p-2.5 [&_td]:border [&_td]:border-[#dfe5e8] [&_td]:align-top
                [&_code]:font-mono [&_code]:text-xs [&_code]:bg-[#f4f6f7] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[#1a262d]
                [&_hr]:border-[#e5eaed] [&_hr]:my-6"
              dangerouslySetInnerHTML={{ __html: activeDoc.htmlContent }}
            />
          </article>
        </div>
      )}

      {/* 4. CSV Datasets Explorer */}
      {subTab === 'datasets' && (
        <div className="bg-white rounded-2xl border border-[#dfe5e8] p-5 sm:p-8">
          <DatasetsExplorerPanel
            highlightedDatasetFile={highlightedDatasetFile}
            onSelectChapterSlug={(slug) => {
              if (slug.startsWith('cwiczenie-')) {
                onChangeSubTab('exercises', slug);
              } else {
                onOpenModule(slug);
              }
            }}
            onSelectTab={onSelectLab}
          />
        </div>
      )}
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import katex from 'katex';
import {
  BookOpen,
  Search,
  ChevronRight,
  ChevronLeft,
  List,
  X,
  CheckCircle2,
  Circle,
  Clock,
} from 'lucide-react';
import { COURSE_CHAPTERS, CourseChapter } from '../data/courseChapters';
import { COURSE_BLOCKS, MODULE_STUDY_META } from '../data/courseModuleMeta';
import { MODULE_QUIZZES } from '../data/moduleQuizzes';
import { PortalTabNumber } from '../types/appTab';
import { ModuleQuizCard } from './ModuleQuizCard';
import { ModuleOverviewCard } from './ModuleOverviewCard';
import { InlineKonspektMiniSim, KonspektMiniSimId } from './InlineKonspektMiniSim';

interface CourseMaterialsReaderProps {
  activeSlug: string;
  completedSlugs: string[];
  onToggleCompleted: (slug: string) => void;
  onChangeSlug: (slug: string) => void;
  onOpenExercise: (slug: string) => void;
  onOpenDatasets: (datasetFile: string | null) => void;
  onSelectTab: (tabNumber: PortalTabNumber) => void;
  onOpenGlossary: (initialQuery?: string) => void;
  onLaunchLabTutorial: (tab: PortalTabNumber, tutorialId: string, stepIndex?: number) => void;
}

function buildSearchSnippet(
  plainText: string,
  query: string
): { before: string; match: string; after: string } | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  const lower = plainText.toLowerCase();
  const idx = lower.indexOf(q);
  if (idx < 0) return null;

  const start = Math.max(0, idx - 48);
  const end = Math.min(plainText.length, idx + q.length + 68);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < plainText.length ? '…' : '';

  return {
    before: prefix + plainText.slice(start, idx),
    match: plainText.slice(idx, idx + q.length),
    after: plainText.slice(idx + q.length, end) + suffix,
  };
}

export const CourseMaterialsReader: React.FC<CourseMaterialsReaderProps> = ({
  activeSlug,
  completedSlugs,
  onToggleCompleted,
  onChangeSlug,
  onOpenExercise,
  onOpenDatasets,
  onSelectTab,
  onOpenGlossary,
  onLaunchLabTutorial,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileTocOpen, setIsMobileTocOpen] = useState<boolean>(false);
  const [activeSubId, setActiveSubId] = useState<string>('');
  const contentRef = useRef<HTMLElement>(null);

  const coreModules = useMemo(
    () => COURSE_CHAPTERS.filter((c) => c.category === 'module' && c.number >= 1),
    []
  );

  const activeModuleIndex = useMemo(() => {
    const idx = coreModules.findIndex((c) => c.slug === activeSlug || c.id === activeSlug);
    return idx >= 0 ? idx : 0;
  }, [coreModules, activeSlug]);

  const activeChapter: CourseChapter = coreModules[activeModuleIndex] || coreModules[0];
  const activeModuleMeta = MODULE_STUDY_META[activeChapter.slug];

  const contentSegments = useMemo(() => {
    const parts = activeChapter.htmlContent.split(/<!--MINI_SIM:([a-z0-9-]+)-->/g);
    const segments: (
      | { kind: 'html'; html: string }
      | { kind: 'sim'; simId: KonspektMiniSimId }
    )[] = [];
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) {
        if (parts[i].trim()) {
          segments.push({ kind: 'html', html: parts[i] });
        }
      } else {
        segments.push({ kind: 'sim', simId: parts[i] as KonspektMiniSimId });
      }
    }
    return segments;
  }, [activeChapter.htmlContent]);

  // Subtle scroll-spy for active H2 subsection in left sidebar
  useEffect(() => {
    const onScroll = () => {
      if (activeChapter.subsections.length === 0) return;
      let currentId = activeChapter.subsections[0].id;
      for (const sub of activeChapter.subsections) {
        const headingEl = document.getElementById(sub.id);
        if (headingEl && headingEl.getBoundingClientRect().top <= 140) {
          currentId = sub.id;
        }
      }
      setActiveSubId(currentId);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeChapter]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    return coreModules
      .filter((ch) => ch.searchableText.includes(q))
      .map((ch) => ({
        chapter: ch,
        snippet: buildSearchSnippet(ch.plainText, q),
      }));
  }, [coreModules, searchQuery]);

  // Render KaTeX formulas on module change
  useEffect(() => {
    const container = contentRef.current;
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
  }, [activeChapter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileTocOpen) {
        setIsMobileTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileTocOpen]);

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    const copyBtn = target.closest('[data-copy-code]') as HTMLButtonElement | null;
    if (copyBtn) {
      const code = copyBtn.getAttribute('data-copy-code') || '';
      navigator.clipboard?.writeText(code).catch(() => {});
      const prevLabel = copyBtn.textContent;
      copyBtn.textContent = 'Skopiowano ✓';
      window.setTimeout(() => {
        copyBtn.textContent = prevLabel || 'Kopiuj';
      }, 1800);
      return;
    }

    const tutBtn = target.closest('[data-launch-tutorial]') as HTMLElement | null;
    if (tutBtn) {
      const tutId = tutBtn.getAttribute('data-launch-tutorial') || '';
      const tabNum = Number(tutBtn.getAttribute('data-tutorial-tab'));
      if (tutId && tabNum >= 1 && tabNum <= 7) {
        onLaunchLabTutorial(tabNum as PortalTabNumber, tutId, 0);
      }
      return;
    }

    const labBtn = target.closest('[data-switch-tab]') as HTMLElement | null;
    if (labBtn) {
      const tabNum = Number(labBtn.getAttribute('data-switch-tab'));
      if (tabNum >= 1 && tabNum <= 7) {
        onSelectTab(tabNum as PortalTabNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const glossaryBtn = target.closest('[data-open-glossary]') as HTMLElement | null;
    if (glossaryBtn) {
      e.preventDefault();
      onOpenGlossary();
      return;
    }

    const dsLink = target.closest('[data-open-datasets]') as HTMLElement | null;
    if (dsLink) {
      e.preventDefault();
      const fileAttr = dsLink.getAttribute('data-open-datasets');
      onOpenDatasets(fileAttr && fileAttr !== 'all' ? fileAttr : null);
      return;
    }

    const chLink = target.closest('[data-goto-chapter]') as HTMLElement | null;
    if (chLink) {
      e.preventDefault();
      const chSlug = chLink.getAttribute('data-goto-chapter');
      if (!chSlug) return;
      if (chSlug === 'apa7-sciagawka' || chSlug.startsWith('cwiczenie-')) {
        onOpenExercise(chSlug);
      } else {
        onChangeSlug(chSlug);
      }
    }
  };

  const prevModule = activeModuleIndex > 0 ? coreModules[activeModuleIndex - 1] : null;
  const nextModule =
    activeModuleIndex < coreModules.length - 1 ? coreModules[activeModuleIndex + 1] : null;

  const scrollToSubheading = (subId: string) => {
    setIsMobileTocOpen(false);
    const el = document.getElementById(subId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isCurrentModuleCompleted = completedSlugs.includes(activeChapter.slug);
  const currentQuizQuestions = MODULE_QUIZZES[activeChapter.slug] || [];

  const renderModuleItem = (ch: CourseChapter, closeMobile = false) => {
    const isSelected = ch.id === activeChapter.id;
    const isDone = completedSlugs.includes(ch.slug);

    return (
      <div key={ch.id}>
        <button
          type="button"
          onClick={() => {
            onChangeSlug(ch.slug);
            if (closeMobile) setIsMobileTocOpen(false);
          }}
          className={`w-full flex items-start gap-2.5 px-2.5 py-2 text-left rounded-lg transition-colors cursor-pointer ${
            isSelected
              ? 'bg-[#253640] text-white'
              : 'text-[#344b57] hover:bg-[#f4f6f7] hover:text-[#1a262d]'
          }`}
        >
          <span
            className={`font-mono text-xs font-bold shrink-0 mt-0.5 ${
              isSelected ? 'text-[#f4cc92]' : 'text-[#6d7b83]'
            }`}
          >
            {ch.badge}
          </span>
          <span
            className={`text-xs leading-snug flex-1 line-clamp-2 ${
              isSelected ? 'font-semibold text-white' : 'font-medium'
            }`}
          >
            {ch.title}
          </span>
          {isDone && (
            <CheckCircle2
              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                isSelected ? 'text-[#6ee7b7]' : 'text-[#2a7b6f]'
              }`}
              aria-label="Moduł ukończony"
            />
          )}
        </button>

        {isSelected && ch.subsections.length > 0 && (
          <div className="pl-6 pr-2 py-1.5 space-y-0.5 border-l border-[#dfe5e8] ml-4 my-1">
            {ch.subsections.map((sub) => {
              const isSubActive = activeSubId === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => scrollToSubheading(sub.id)}
                  className={`w-full text-left text-[11px] truncate block py-1 px-2 rounded transition-colors cursor-pointer ${
                    isSubActive
                      ? 'bg-[#fef5e7] text-[#9a5508] font-semibold'
                      : 'text-[#5a6c77] hover:text-[#1a262d] hover:bg-[#f4f6f7]'
                  }`}
                >
                  {sub.title}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderModulesList = (closeMobile = false) => (
    <div className="space-y-3">
      {COURSE_BLOCKS.map((block) => {
        const blockMods = coreModules.filter((m) => block.moduleNumbers.includes(m.number));
        return (
          <div key={block.id} className="pt-2 first:pt-0 border-t first:border-t-0 border-[#eef2f4]">
            <div className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
              {block.partLabel} · {block.shortTitle}
            </div>
            <div className="space-y-0.5">
              {blockMods.map((ch) => renderModuleItem(ch, closeMobile))}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex flex-col min-h-[calc(100vh-70px)]">
      {/* Compact Mobile TOC trigger (< lg) */}
      <div className="lg:hidden bg-white border-b border-[#dfe5e8]">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setIsMobileTocOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1a262d] bg-[#f4f6f7] border border-[#cfd8dd] rounded-lg cursor-pointer shrink-0"
          >
            <List className="w-4 h-4 text-[#5a6c77]" />
            <span>Spis modułów</span>
          </button>
          <span className="text-xs font-medium text-[#5a6c77] truncate">
            Moduł {activeChapter.badge} z 12
          </span>
        </div>
      </div>

      {/* Main Two-Column Reader */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
        <div className="flex flex-col lg:flex-row gap-7 items-start">
          {/* Clean Left Sidebar */}
          <aside className="hidden lg:flex lg:w-[288px] xl:w-[304px] shrink-0 flex-col bg-white rounded-2xl border border-[#dfe5e8] sticky top-20 max-h-[calc(100vh-100px)] overflow-hidden">
            <div className="p-3 border-b border-[#e5eaed]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#6d7b83] absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Szukaj w konspekcie..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-7 py-1.5 text-xs bg-[#f8fafb] border border-[#cfd8dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ef9421] text-[#1a262d]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-2 text-[#6d7b83] hover:text-[#1a262d] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2.5">
              {searchResults ? (
                searchResults.length === 0 ? (
                  <div className="p-5 text-center text-xs text-[#6d7b83]">
                    Brak trafień dla „<strong>{searchQuery}</strong>”.
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={() => onOpenGlossary(searchQuery)}
                        className="text-[#9a5508] font-semibold underline cursor-pointer"
                      >
                        Szukaj w Słowniku PL–EN →
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {searchResults.map(({ chapter: ch, snippet }) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          onChangeSlug(ch.slug);
                          setSearchQuery('');
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-[#f4f6f7] transition-colors cursor-pointer space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#9a5508]">
                            {ch.badge}
                          </span>
                          <span className="text-xs font-semibold text-[#1a262d] line-clamp-1">
                            {ch.title}
                          </span>
                        </div>
                        {snippet && (
                          <p className="text-[11px] text-[#5a6c77] leading-snug line-clamp-2">
                            {snippet.before}
                            <mark className="bg-[#fde9cb] text-[#9a5508] font-semibold px-0.5 rounded">
                              {snippet.match}
                            </mark>
                            {snippet.after}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                )
              ) : (
                renderModulesList(false)
              )}
            </div>
          </aside>

          {/* Clean Right Reading Area */}
          <article
            ref={contentRef}
            className="min-w-0 flex-1 bg-white rounded-2xl border border-[#dfe5e8] p-6 sm:p-10 lg:px-12"
          >
            {/* Chapter Header */}
            <header className="pb-6 border-b border-[#e5eaed] mb-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748b] mb-2">
                {activeModuleMeta && (
                  <>
                    <span className="font-semibold text-[#5a6c77]">
                      {activeModuleMeta.partBadge}
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span className="font-mono font-bold text-[#9a5508]">
                  Moduł {activeChapter.badge} z 12
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>~{activeChapter.readingMinutes} min czytania</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#1a262d] leading-snug">
                {activeChapter.title}
              </h1>

              <ModuleOverviewCard
                chapter={activeChapter}
                onSelectTab={onSelectTab}
                onOpenExercise={onOpenExercise}
                onOpenDatasets={onOpenDatasets}
              />
            </header>

            {/* Body */}
            <div onClick={handleContentClick}>
              {contentSegments.map((seg, idx) =>
                seg.kind === 'sim' ? (
                  <InlineKonspektMiniSim
                    key={`sim-${seg.simId}-${idx}`}
                    simId={seg.simId}
                    onSelectTab={onSelectTab}
                    onLaunchLabTutorial={onLaunchLabTutorial}
                  />
                ) : (
                  <div
                    key={`${activeChapter.slug}-html-${idx}`}
                    className="konspekt-body max-w-none text-[#1e293b] text-[15.5px] sm:text-base leading-[1.75] space-y-4
                      [&_p]:max-w-[74ch] [&_li]:max-w-[72ch]
                      [&_h2]:text-lg sm:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#1a262d] [&_h2]:mt-9 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-[#e5eaed] [&_h2]:scroll-mt-24
                      [&_h3]:text-base sm:[&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-[#253640] [&_h3]:mt-6 [&_h3]:scroll-mt-24
                      [&_h4]:text-sm sm:[&_h4]:text-[15px] [&_h4]:font-bold [&_h4]:text-[#253640] [&_h4]:mt-4
                      [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5
                      [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5
                      [&_blockquote]:border-l-4 [&_blockquote]:border-[#ef9421] [&_blockquote]:bg-[#fef5e7]/50 [&_blockquote]:py-2.5 [&_blockquote]:px-4 [&_blockquote]:rounded-r-xl [&_blockquote]:italic [&_blockquote]:text-[#253640]
                      [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs sm:[&_table]:text-sm [&_table]:my-4
                      [&_th]:bg-[#f4f6f7] [&_th]:text-[#1a262d] [&_th]:font-bold [&_th]:p-2.5 [&_th]:border [&_th]:border-[#cfd8dd] [&_th]:text-left
                      [&_td]:p-2.5 [&_td]:border [&_td]:border-[#dfe5e8] [&_td]:align-top
                      [&_code]:font-mono [&_code]:text-xs [&_code]:bg-[#f4f6f7] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[#1a262d]
                      [&_hr]:border-[#e5eaed] [&_hr]:my-7"
                    dangerouslySetInnerHTML={{ __html: seg.html }}
                  />
                )
              )}
            </div>

            {/* Self-check Quiz */}
            {currentQuizQuestions.length > 0 && (
              <ModuleQuizCard
                chapterSlug={activeChapter.slug}
                questions={currentQuizQuestions}
              />
            )}

            {/* Subtle Module Completion Bar */}
            <div className="mt-8 pt-5 border-t border-[#e5eaed] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#64748b]">
                Oznacz moduł po zapoznaniu się z treścią i quizem:
              </span>
              <button
                type="button"
                onClick={() => onToggleCompleted(activeChapter.slug)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  isCurrentModuleCompleted
                    ? 'bg-[#ecf7f4] border-[#2a7b6f] text-[#15453d]'
                    : 'bg-[#f8fafb] hover:bg-[#eef2f5] border-[#cfd8dd] text-[#344b57]'
                }`}
              >
                {isCurrentModuleCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#2a7b6f]" />
                    <span>Ukończono ✓</span>
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 text-[#6d7b83]" />
                    <span>Oznacz jako ukończony</span>
                  </>
                )}
              </button>
            </div>

            {/* Bottom Prev / Next Module Navigation */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {prevModule ? (
                <button
                  type="button"
                  onClick={() => onChangeSlug(prevModule.slug)}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#f8fafb] hover:bg-[#eef2f5] border border-[#dfe5e8] text-left transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-[#5a6c77] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[#64748b]">
                      Poprzedni: Moduł {prevModule.badge}
                    </div>
                    <div className="text-xs font-bold text-[#1a262d] truncate mt-0.5">
                      {prevModule.title}
                    </div>
                  </div>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextModule ? (
                <button
                  type="button"
                  onClick={() => onChangeSlug(nextModule.slug)}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#253640] hover:bg-[#1a262d] text-white text-left transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[#f4cc92]">
                      Następny: Moduł {nextModule.badge}
                    </div>
                    <div className="text-xs font-bold text-white truncate mt-0.5">
                      {nextModule.title}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#f4cc92] shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenExercise('cwiczenie-01')}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f8fafb] hover:bg-[#eef2f5] border border-[#dfe5e8] text-left transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[#64748b]">Praktyka</div>
                    <div className="text-xs font-bold text-[#1a262d] truncate mt-0.5">
                      Przejdź do zestawów ćwiczeń i APA 7 →
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#5a6c77] shrink-0" />
                </button>
              )}
            </div>
          </article>
        </div>
      </div>

      {/* Mobile TOC Drawer */}
      {isMobileTocOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/50"
          onClick={() => setIsMobileTocOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white h-full flex flex-col shadow-xl ml-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-[#dfe5e8] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#253640]" />
                <h3 className="font-bold text-[#1a262d] text-sm">Spis modułów (01–12)</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileTocOpen(false)}
                className="p-1 rounded-lg text-[#6d7b83] hover:text-[#1a262d]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 border-b border-[#e5eaed]">
              <input
                type="text"
                placeholder="Szukaj w konspekcie..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#f8fafb] border border-[#cfd8dd] rounded-lg text-[#1a262d]"
              />
            </div>
            <div className="flex-1 overflow-y-auto p-2.5">
              {searchResults
                ? searchResults.map(({ chapter: ch }) => renderModuleItem(ch, true))
                : renderModulesList(true)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

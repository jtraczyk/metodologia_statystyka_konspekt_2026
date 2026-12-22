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
  FlaskConical,
  Database,
  ClipboardList,
  Share2,
  Check,
  Type,
  ArrowUp,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { COURSE_CHAPTERS, CourseChapter } from '../data/courseChapters';
import { COURSE_BLOCKS, MODULE_STUDY_META } from '../data/courseModuleMeta';
import { MODULE_QUIZZES } from '../data/moduleQuizzes';
import { PortalTabNumber } from '../types/appTab';
import { ModuleQuizCard } from './ModuleQuizCard';
import { DatasetsExplorerPanel } from './DatasetsExplorerPanel';
import { InteractiveLabTutorialDeck } from './InteractiveLabTutorialDeck';
import { CourseWelcomeDashboard } from './CourseWelcomeDashboard';
import { ModuleOverviewCard } from './ModuleOverviewCard';

export type ReaderSubView = 'chapter' | 'datasets';

interface CourseMaterialsReaderProps {
  activeSlug: string;
  subView: ReaderSubView;
  highlightedDatasetFile: string | null;
  lastCoreModuleSlug: string;
  onChangeSlug: (slug: string) => void;
  onOpenDatasets: (datasetFile: string | null) => void;
  onSelectTab: (tabNumber: PortalTabNumber) => void;
  onOpenGlossary: (initialQuery?: string) => void;
  onLaunchLabTutorial: (tab: PortalTabNumber, tutorialId: string, stepIndex?: number) => void;
}

const APP_NAVY = '#344B57';
const COMPLETED_STORAGE_KEY = 'ms2026_completed_modules_v1';
const FONTSIZE_STORAGE_KEY = 'ms2026_reader_large_font_v1';
const FOCUS_MODE_STORAGE_KEY = 'ms2026_reader_focus_mode_v1';

type SidebarSectionTab = 'modules' | 'practice' | 'datasets';

/**
 * Extracts a short contextual snippet around the search query and highlights the matched substring.
 */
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
  subView,
  highlightedDatasetFile,
  lastCoreModuleSlug,
  onChangeSlug,
  onOpenDatasets,
  onSelectTab,
  onOpenGlossary,
  onLaunchLabTutorial,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileTocOpen, setIsMobileTocOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSubId, setActiveSubId] = useState<string>('');

  const [completedSlugs, setCompletedSlugs] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [isLargeFont, setIsLargeFont] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(FONTSIZE_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [isFocusMode, setIsFocusMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(FOCUS_MODE_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const contentRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeChapterIndex = useMemo(() => {
    const idx = COURSE_CHAPTERS.findIndex((c) => c.slug === activeSlug || c.id === activeSlug);
    return idx >= 0 ? idx : 0;
  }, [activeSlug]);

  const activeChapter: CourseChapter =
    COURSE_CHAPTERS[activeChapterIndex] || COURSE_CHAPTERS[0];

  const activeModuleMeta = MODULE_STUDY_META[activeChapter.slug];

  // Keep sidebar tab aligned with what the user is viewing
  const [sidebarTab, setSidebarTab] = useState<SidebarSectionTab>(() => {
    if (subView === 'datasets') return 'datasets';
    return activeChapter.category === 'module' ? 'modules' : 'practice';
  });

  useEffect(() => {
    if (subView === 'datasets') {
      setSidebarTab('datasets');
    } else if (activeChapter.category === 'module') {
      setSidebarTab('modules');
    } else {
      setSidebarTab('practice');
    }
  }, [subView, activeChapter.category]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedSlugs));
    } catch {
      // ignore storage errors
    }
  }, [completedSlugs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FONTSIZE_STORAGE_KEY, isLargeFont ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [isLargeFont]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FOCUS_MODE_STORAGE_KEY, isFocusMode ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [isFocusMode]);

  // Track window reading progress bar AND active subsection (scroll-spy)
  useEffect(() => {
    const onScroll = () => {
      const el = contentRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight * 0.65);
      const scrolled = Math.min(Math.max(0, -rect.top + 140), totalScrollable);
      setScrollProgress(Math.round((scrolled / totalScrollable) * 100));

      if (subView === 'chapter' && activeChapter.subsections.length > 0) {
        let currentId = activeChapter.subsections[0].id;
        for (const sub of activeChapter.subsections) {
          const headingEl = document.getElementById(sub.id);
          if (headingEl) {
            const top = headingEl.getBoundingClientRect().top;
            if (top <= 170) {
              currentId = sub.id;
            }
          }
        }
        setActiveSubId(currentId);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeChapterIndex, activeChapter.subsections, subView]);

  const coreModules = useMemo(
    () => COURSE_CHAPTERS.filter((c) => c.category === 'module'),
    []
  );
  const introModule = useMemo(
    () => coreModules.find((c) => c.number === 0),
    [coreModules]
  );
  const practiceAndRefItems = useMemo(
    () => COURSE_CHAPTERS.filter((c) => c.category !== 'module'),
    []
  );

  const completedCoreCount = useMemo(
    () =>
      coreModules.filter((m) => m.number >= 1 && completedSlugs.includes(m.slug)).length,
    [coreModules, completedSlugs]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    return COURSE_CHAPTERS.filter((ch) => ch.searchableText.includes(q)).map((ch) => ({
      chapter: ch,
      snippet: buildSearchSnippet(ch.plainText, q),
    }));
  }, [searchQuery]);

  // Render KaTeX formulas whenever active chapter changes
  const renderMathInElement = useCallback((container: HTMLElement | null) => {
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
    if (subView !== 'chapter') return;
    renderMathInElement(contentRef.current);
  }, [activeChapterIndex, activeChapter.htmlContent, subView, renderMathInElement]);

  // Keyboard shortcut: Escape closes mobile TOC
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileTocOpen) {
        setIsMobileTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileTocOpen]);

  const toggleCompleted = (slug: string) => {
    setCompletedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  // Delegated click handler for interactive elements inside compiled HTML
  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;

    // 1. Copy code button
    const copyBtn = target.closest('[data-copy-code]') as HTMLButtonElement | null;
    if (copyBtn) {
      const code = copyBtn.getAttribute('data-copy-code') || '';
      navigator.clipboard?.writeText(code).catch(() => {});
      const prevLabel = copyBtn.textContent;
      copyBtn.textContent = 'Skopiowano ✓';
      window.setTimeout(() => {
        if (copyBtn) copyBtn.textContent = prevLabel || 'Kopiuj';
      }, 1800);
      return;
    }

    // 2. Switch to Laboratory tab (1..7)
    const labBtn = target.closest('[data-switch-tab]') as HTMLElement | null;
    if (labBtn) {
      const tabNum = Number(labBtn.getAttribute('data-switch-tab'));
      if (tabNum >= 1 && tabNum <= 7) {
        onSelectTab(tabNum as PortalTabNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // 3. Open PL-EN Glossary Modal
    const glossaryBtn = target.closest('[data-open-glossary]') as HTMLElement | null;
    if (glossaryBtn) {
      e.preventDefault();
      onOpenGlossary();
      return;
    }

    // 4. Open Datasets Explorer view
    const dsLink = target.closest('[data-open-datasets]') as HTMLElement | null;
    if (dsLink) {
      e.preventDefault();
      const fileAttr = dsLink.getAttribute('data-open-datasets');
      onOpenDatasets(fileAttr && fileAttr !== 'all' ? fileAttr : null);
      return;
    }

    // 5. Navigate to another chapter / exercise / APA 7 guide
    const chLink = target.closest('[data-goto-chapter]') as HTMLElement | null;
    if (chLink) {
      e.preventDefault();
      const chSlug = chLink.getAttribute('data-goto-chapter');
      if (chSlug) {
        onChangeSlug(chSlug);
      }
    }
  };

  const prevChapter = activeChapterIndex > 0 ? COURSE_CHAPTERS[activeChapterIndex - 1] : null;
  const nextChapter =
    activeChapterIndex < COURSE_CHAPTERS.length - 1
      ? COURSE_CHAPTERS[activeChapterIndex + 1]
      : null;

  const scrollToSubheading = (subId: string) => {
    setIsMobileTocOpen(false);
    const el = document.getElementById(subId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyDirectLink = () => {
    const hash =
      subView === 'datasets'
        ? highlightedDatasetFile
          ? `#dane/${highlightedDatasetFile}`
          : '#dane'
        : `#konspekt/${activeChapter.slug}`;
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const isCurrentModuleCompleted = completedSlugs.includes(activeChapter.slug);
  const currentQuizQuestions = MODULE_QUIZZES[activeChapter.slug] || [];

  const htmlSegments = useMemo(
    () => activeChapter.htmlContent.split(/<!--\s*TUTORIAL_DECK:([a-z0-9-]+)\s*-->/g),
    [activeChapter.htmlContent]
  );

  const renderChapterListItem = (ch: CourseChapter, closeMobile = false) => {
    const isSelected = subView === 'chapter' && ch.id === activeChapter.id;
    const isDone = completedSlugs.includes(ch.slug);

    return (
      <div key={ch.id} className="rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => {
            onChangeSlug(ch.slug);
            if (closeMobile) setIsMobileTocOpen(false);
          }}
          className={`w-full flex items-start gap-2.5 p-2 text-left rounded-xl transition-all cursor-pointer ${
            isSelected
              ? 'text-[#1f2d35] shadow-2xs'
              : 'text-[#5a6c77] hover:bg-[#f4f6f7] hover:text-[#1f2d35]'
          }`}
          style={
            isSelected
              ? {
                  backgroundColor: 'rgba(52, 75, 87, 0.08)',
                  borderLeft: `4px solid ${APP_NAVY}`,
                }
              : undefined
          }
        >
          <div
            className={`px-1.5 min-w-[26px] h-5 rounded-md flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5 ${
              isSelected
                ? 'text-white'
                : ch.category === 'reference'
                  ? 'bg-[#fef5e7] text-[#9a5508] border border-[#f4cc92]'
                  : ch.category === 'practice'
                    ? 'bg-[#ecf7f4] text-[#1f5e54] border border-[#84c5ba]'
                    : 'bg-[#f4f6f7] text-[#5a6c77]'
            }`}
            style={isSelected ? { backgroundColor: APP_NAVY } : undefined}
          >
            {ch.badge}
          </div>

          <div className="min-w-0 flex-1">
            <div
              className={`text-xs leading-snug line-clamp-2 ${
                isSelected ? 'font-bold text-[#1f2d35]' : 'font-semibold'
              }`}
            >
              {ch.number === 0 ? 'Mapa kursu i wprowadzenie' : ch.title}
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#6d7b83] mt-0.5">
              <span>~{ch.readingMinutes} min</span>
              {ch.relatedLabs.length > 0 && (
                <span className="text-[#9a5508] font-semibold">
                  · Lab {ch.relatedLabs.map((l) => l.tab).join(', ')}
                </span>
              )}
            </div>
          </div>

          {ch.category === 'module' && ch.number >= 1 && isDone && (
            <CheckCircle2
              className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5"
              aria-label="Moduł ukończony"
            />
          )}
        </button>

        {isSelected && ch.subsections.length > 0 && (
          <div className="pl-6 pr-2 py-1.5 space-y-0.5 bg-[#fafbfc] border-l-2 border-[#dfe5e8] ml-4 my-1">
            {ch.subsections.map((sub) => {
              const isStepSub = sub.title.startsWith('↳');
              const isTutorialSub = sub.title.startsWith('Samouczek:');
              const isSubActive = activeSubId === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => scrollToSubheading(sub.id)}
                  className={`w-full text-left text-[11px] truncate block py-1 px-1.5 rounded-md cursor-pointer transition-colors ${
                    isStepSub ? 'pl-2.5' : ''
                  } ${
                    isSubActive
                      ? 'bg-[#fef5e7] text-[#9a5508] font-bold'
                      : isTutorialSub
                        ? 'text-[#9a5508] font-semibold hover:bg-[#fef5e7]/80'
                        : 'text-[#5a6c77] hover:text-[#1f2d35] hover:bg-[#eef2f4]'
                  }`}
                >
                  {isStepSub || isTutorialSub ? sub.title : `• ${sub.title}`}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderGroupedModulesList = (closeMobile = false) => (
    <div className="space-y-2.5">
      {introModule && <div>{renderChapterListItem(introModule, closeMobile)}</div>}

      {COURSE_BLOCKS.map((block) => {
        const blockMods = coreModules.filter((m) => block.moduleNumbers.includes(m.number));
        const doneInBlock = blockMods.filter((m) => completedSlugs.includes(m.slug)).length;

        return (
          <div key={block.id} className="pt-1.5 border-t border-[#eef2f4]">
            <div className="px-2.5 py-1 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#9a5508]">
                  {block.partLabel}
                </span>
                <span className="text-[10px] text-[#cfd8dd] mx-1">·</span>
                <span className="text-[10px] font-bold uppercase tracking-wide text-[#5a6c77]">
                  {block.shortTitle}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#6d7b83] shrink-0">
                {doneInBlock}/{blockMods.length}
              </span>
            </div>

            <div className="space-y-0.5 mt-0.5">
              {blockMods.map((ch) => renderChapterListItem(ch, closeMobile))}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex flex-col min-h-[calc(100vh-110px)] bg-[#f7f7f7] text-[#344b57] antialiased font-sans">
      {/* Compact Mobile-Only Reader Bar (< lg) — zero duplicate clutter on desktop */}
      <div className="lg:hidden bg-white border-b border-[#dfe5e8]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setIsMobileTocOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-bold text-white rounded-xl transition-colors cursor-pointer shrink-0"
            style={{ backgroundColor: APP_NAVY }}
          >
            <List className="w-4 h-4 text-[#f4cc92]" />
            <span>Spis treści i szukaj</span>
          </button>

          <div className="min-w-0 flex-1 text-center px-1">
            <span className="text-[11px] font-semibold text-[#5a6c77] truncate block">
              {subView === 'datasets'
                ? 'Katalog zbiorów CSV'
                : `${activeChapter.badge} · ${activeChapter.title}`}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsLargeFont((v) => !v)}
            className={`px-2.5 py-1.5 min-h-[38px] rounded-xl border text-xs font-bold transition-colors cursor-pointer shrink-0 ${
              isLargeFont
                ? 'bg-[#344b57] text-white border-[#253640]'
                : 'bg-[#f4f6f7] text-[#344b57] border-[#cfd8dd]'
            }`}
            title="Przełącz większy rozmiar czcionki"
          >
            Aa
          </button>
        </div>
      </div>

      {/* Main Reader Container: Compact Sidebar (~304 px) + Wide Reading Area */}
      <div className="max-w-7xl w-full mx-auto p-3 sm:p-5 lg:p-6 flex-1 flex flex-col">
        <div className="flex flex-col lg:flex-row gap-6 items-start flex-1">
          {/* Left TOC, Progress & Search (hidden on mobile or when Focus Mode is active) */}
          {!isFocusMode && (
            <aside className="hidden lg:flex lg:w-[304px] xl:w-[320px] shrink-0 flex-col bg-white rounded-2xl border border-[#dfe5e8] shadow-xs sticky top-28 max-h-[calc(100vh-132px)] overflow-hidden">
              {/* Search Input & Mode Tabs */}
              <div className="p-3 border-b border-[#e2e7ea] bg-[#f4f6f7] space-y-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#6d7b83] absolute left-3 top-2.5" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Szukaj w kursie (np. Welch, VIF, APA)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-white border border-[#cfd8dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ef9421] text-[#1f2d35]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-2 text-[#6d7b83] hover:text-[#1f2d35] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Section Mode Switcher */}
                {!searchQuery && (
                  <div className="grid grid-cols-3 gap-1 p-1 bg-[#e8edf0] rounded-xl text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setSidebarTab('modules');
                        if (subView === 'datasets' || activeChapter.category !== 'module') {
                          const firstMod =
                            activeChapter.category === 'module' ? activeChapter.slug : 'index';
                          onChangeSlug(firstMod);
                        }
                      }}
                      className={`py-1.5 px-1.5 rounded-lg transition-colors cursor-pointer truncate ${
                        sidebarTab === 'modules'
                          ? 'bg-white text-[#1f2d35] shadow-2xs'
                          : 'text-[#5a6c77] hover:text-[#1f2d35]'
                      }`}
                    >
                      Moduły
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSidebarTab('practice');
                        if (subView === 'datasets' || activeChapter.category === 'module') {
                          onChangeSlug('apa7-sciagawka');
                        }
                      }}
                      className={`py-1.5 px-1.5 rounded-lg transition-colors cursor-pointer truncate ${
                        sidebarTab === 'practice'
                          ? 'bg-white text-[#1f2d35] shadow-2xs'
                          : 'text-[#5a6c77] hover:text-[#1f2d35]'
                      }`}
                    >
                      Ćwiczenia
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSidebarTab('datasets');
                        onOpenDatasets(null);
                      }}
                      className={`py-1.5 px-1.5 rounded-lg transition-colors cursor-pointer truncate ${
                        sidebarTab === 'datasets'
                          ? 'bg-white text-[#1f5e54] shadow-2xs'
                          : 'text-[#5a6c77] hover:text-[#1f2d35]'
                      }`}
                    >
                      Dane CSV
                    </button>
                  </div>
                )}

                {/* Study Progress Bar */}
                {!searchQuery && sidebarTab === 'modules' && (
                  <div className="pt-0.5">
                    <div className="flex items-center justify-between text-[11px] text-[#5a6c77] mb-1">
                      <span className="font-semibold">Postęp ukończenia konspektu</span>
                      <span className="font-mono font-bold text-[#1f2d35]">
                        {completedCoreCount} / 12
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#dfe5e8] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2a7b6f] transition-all duration-300"
                        style={{ width: `${Math.round((completedCoreCount / 12) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar Body */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {searchResults ? (
                  searchResults.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#6d7b83]">
                      Brak trafień dla frazy „<strong>{searchQuery}</strong>”.
                      <div className="mt-2">
                        <button
                          type="button"
                          onClick={() => onOpenGlossary(searchQuery)}
                          className="text-[#9a5508] font-semibold underline cursor-pointer"
                        >
                          Wyszukaj w Słowniku PL–EN →
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="px-2.5 py-1 text-[11px] font-semibold text-[#5a6c77]">
                        Znaleziono w {searchResults.length} sekcjach:
                      </div>
                      {searchResults.map(({ chapter: ch, snippet }) => (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => onChangeSlug(ch.slug)}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-[#f4f6f7] border border-transparent hover:border-[#dfe5e8] transition-colors cursor-pointer space-y-1"
                        >
                          <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded bg-[#344b57] text-white font-mono text-[10px] font-bold">
                              {ch.badge}
                            </span>
                            <span className="text-xs font-bold text-[#1f2d35] line-clamp-1">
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
                    </>
                  )
                ) : sidebarTab === 'modules' ? (
                  renderGroupedModulesList(false)
                ) : sidebarTab === 'practice' ? (
                  <div className="space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6d7b83]">
                      Kompendium raportowania APA 7
                    </div>
                    {practiceAndRefItems
                      .filter((i) => i.category === 'reference')
                      .map((ch) => renderChapterListItem(ch))}
                    <div className="px-2.5 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#6d7b83]">
                      Arkusze ćwiczeń z rozwiązaniami
                    </div>
                    {practiceAndRefItems
                      .filter((i) => i.category === 'practice')
                      .map((ch) => renderChapterListItem(ch))}
                  </div>
                ) : (
                  <div className="p-2.5 space-y-2 text-xs text-[#344b57]">
                    <p className="text-[11px] text-[#5a6c77] leading-relaxed">
                      Wybierz zbiór danych, aby zobaczyć opis zmiennych, podgląd obserwacji, kod w R
                      oraz pobrać plik <code className="font-mono">.csv</code>:
                    </p>
                    {[
                      { file: 'interwencja-wyobrazeniowa-fit.csv', label: '1. Trening wyobrażeń FIT (N = 120)' },
                      { file: 'lek-matematyczny-amas.csv', label: '2. Lęk przed matematyką AMAS (N = 100)' },
                      { file: 'sen-stres-koncentracja.csv', label: '3. Sen, stres i koncentracja (N = 150)' },
                      { file: 'covid-ryzyko-intencje.csv', label: '4. Ryzyko i intencje Covid-19 (N = 245)' },
                    ].map((d) => (
                      <button
                        key={d.file}
                        type="button"
                        onClick={() => {
                          onOpenDatasets(d.file);
                          window.setTimeout(() => {
                            const el = document.getElementById(`dataset-${d.file}`);
                            el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }, 60);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl border transition-colors cursor-pointer ${
                          highlightedDatasetFile === d.file
                            ? 'bg-[#ecf7f4] border-[#2a7b6f] font-bold text-[#15453d]'
                            : 'bg-[#fafbfc] hover:bg-[#f4f6f7] border-[#dfe5e8] font-semibold'
                        }`}
                      >
                        <div>{d.label}</div>
                        <div className="text-[10px] font-mono text-[#6d7b83] mt-0.5">{d.file}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          )}

          {/* Right Content Card (expands cleanly in Focus Mode) */}
          <article
            ref={contentRef}
            className={`min-w-0 flex-1 bg-white rounded-2xl border border-[#dfe5e8] shadow-xs overflow-hidden flex flex-col min-h-[620px] ${
              isFocusMode ? 'max-w-5xl w-full mx-auto' : 'w-full'
            }`}
          >
            {/* Subtle Reading Scroll Progress Stripe */}
            <div className="h-1 w-full bg-[#f4f6f7]">
              <div
                className="h-full bg-[#ef9421] transition-all duration-150"
                style={{ width: `${subView === 'datasets' ? 100 : scrollProgress}%` }}
              />
            </div>

            <div className="p-5 sm:p-8 lg:px-10 flex-1 flex flex-col">
              {subView === 'datasets' ? (
                <DatasetsExplorerPanel
                  highlightedDatasetFile={highlightedDatasetFile}
                  onSelectChapterSlug={onChangeSlug}
                  onSelectTab={onSelectTab}
                />
              ) : (
                <>
                  {/* Chapter Header */}
                  <div className="pb-5 border-b border-[#dfe5e8] mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6d7b83] mb-2">
                      <div className="flex flex-wrap items-center gap-2 font-mono">
                        {activeModuleMeta && (
                          <>
                            <span className="px-2 py-0.5 rounded bg-[#f4f6f7] border border-[#dfe5e8] font-sans font-bold text-[11px] text-[#344b57]">
                              {activeModuleMeta.partBadge}
                            </span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span className="font-bold text-[#9a5508] uppercase tracking-wider">
                          {activeChapter.category === 'reference'
                            ? 'Kompendium praktyczne APA 7'
                            : activeChapter.category === 'practice'
                              ? `Arkusz ćwiczeń (${activeChapter.badge})`
                              : activeChapter.number === 0
                                ? 'Strona startowa kursu'
                                : `Moduł ${activeChapter.badge} z 12`}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#5a6c77]">
                          <Clock className="w-3 h-3" />
                          <span>~{activeChapter.readingMinutes} min</span>
                        </span>
                      </div>

                      {/* Reader Utility Buttons (Focus Mode + Font size + Copy Link) */}
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setIsFocusMode((v) => !v)}
                          className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                            isFocusMode
                              ? 'bg-[#344b57] text-white border-[#253640]'
                              : 'bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#5a6c77] border-[#cfd8dd]'
                          }`}
                          title={
                            isFocusMode
                              ? 'Pokaż lewy panel ze spisem treści'
                              : 'Ukryj boczny spis treści, aby poszerzyć pole czytania i tabele'
                          }
                        >
                          {isFocusMode ? (
                            <>
                              <PanelLeftOpen className="w-3.5 h-3.5 text-[#f4cc92]" />
                              <span>Pokaż spis treści</span>
                            </>
                          ) : (
                            <>
                              <PanelLeftClose className="w-3.5 h-3.5" />
                              <span>Tryb skupienia</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setIsLargeFont((v) => !v)}
                          className={`hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                            isLargeFont
                              ? 'bg-[#344b57] text-white border-[#253640]'
                              : 'bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#5a6c77] border-[#cfd8dd]'
                          }`}
                          title="Przełącz większy rozmiar czcionki do czytania"
                        >
                          <Type className="w-3 h-3" />
                          <span>{isLargeFont ? 'Czcionka: Duża' : 'Aa'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCopyDirectLink}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#344b57] border border-[#cfd8dd] text-[11px] font-semibold transition-colors cursor-pointer"
                          title="Skopiuj bezpośredni odnośnik do tej sekcji"
                        >
                          {copiedLink ? (
                            <>
                              <Check className="w-3 h-3 text-[#2a7b6f]" />
                              <span className="text-[#1f5e54]">Skopiowano</span>
                            </>
                          ) : (
                            <>
                              <Share2 className="w-3 h-3" />
                              <span className="hidden sm:inline">Link</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <h1
                      className="text-xl sm:text-2xl font-extrabold tracking-tight leading-tight"
                      style={{ color: APP_NAVY }}
                    >
                      {activeChapter.title}
                    </h1>

                    {/* For Modules 01-12: Structured Overview Card (Goals + Practical Resources + Stage Jumps) */}
                    {activeModuleMeta ? (
                      <ModuleOverviewCard
                        chapter={activeChapter}
                        hasQuiz={currentQuizQuestions.length > 0}
                        onScrollToId={scrollToSubheading}
                        onSelectTab={onSelectTab}
                        onChangeSlug={onChangeSlug}
                        onOpenDatasets={onOpenDatasets}
                      />
                    ) : (
                      /* For Reference (APA 7) and Exercises: Keep direct Lab & Subsection Jumps */
                      <>
                        {activeChapter.relatedLabs.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 mt-3">
                            <span className="text-[11px] font-bold text-[#9a5508] uppercase tracking-wide">
                              Powiązane symulatory:
                            </span>
                            {activeChapter.relatedLabs.map((lab) => (
                              <button
                                key={lab.tab}
                                type="button"
                                onClick={() => {
                                  onSelectTab(lab.tab as PortalTabNumber);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-xs font-bold transition-colors cursor-pointer"
                              >
                                <FlaskConical className="w-3.5 h-3.5 text-[#e28b1f]" />
                                <span>{lab.label} →</span>
                              </button>
                            ))}
                          </div>
                        )}

                        {activeChapter.number !== 0 && activeChapter.subsections.length > 0 && (
                          <div className="flex sm:flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-[#f4f6f7] overflow-x-auto no-scrollbar pb-0.5">
                            <span className="text-[11px] font-semibold text-[#6d7b83] mr-1 shrink-0">
                              Przejdź do sekcji:
                            </span>
                            {activeChapter.subsections
                              .filter((s) => !s.title.startsWith('↳'))
                              .map((sub) => (
                                <button
                                  key={sub.id}
                                  type="button"
                                  onClick={() => scrollToSubheading(sub.id)}
                                  className={`shrink-0 text-[11px] px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                                    activeSubId === sub.id
                                      ? 'bg-[#344b57] text-white font-semibold'
                                      : 'bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#344b57]'
                                  }`}
                                >
                                  {sub.title}
                                </button>
                              ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Visual Course Start Map on Module 00 ('index') */}
                  {activeChapter.slug === 'index' && (
                    <CourseWelcomeDashboard
                      completedSlugs={completedSlugs}
                      lastCoreModuleSlug={lastCoreModuleSlug}
                      onSelectSlug={onChangeSlug}
                      onSelectTab={onSelectTab}
                      onOpenDatasets={onOpenDatasets}
                      onOpenGlossary={onOpenGlossary}
                    />
                  )}

                  {/* Compiled QMD / Markdown Body with Inline Interactive Tutorials */}
                  <div>
                    {htmlSegments.map((segment, segIdx) => {
                      if (segIdx % 2 === 1) {
                        return (
                          <InteractiveLabTutorialDeck
                            key={`tutorial-${segment}-${segIdx}`}
                            tutorialId={segment}
                            onLaunchInLab={onLaunchLabTutorial}
                          />
                        );
                      }
                      if (!segment.trim()) return null;
                      return (
                        <div
                          key={`html-${activeChapter.slug}-${segIdx}`}
                          onClick={handleContentClick}
                          className={`konspekt-body max-w-none text-[#253640] leading-relaxed space-y-4 ${
                            segIdx > 0 ? 'mt-6' : ''
                          } ${
                            isLargeFont ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[15px]'
                          }
                            [&_p]:max-w-[78ch] [&_li]:max-w-[76ch]
                            [&_h2]:text-lg sm:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#1f2d35] [&_h2]:mt-8 [&_h2]:pb-1.5 [&_h2]:border-b [&_h2]:border-[#e2e7ea] [&_h2]:scroll-mt-32
                            [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#344b57] [&_h3]:mt-6 [&_h3]:scroll-mt-32
                            [&_h4]:text-sm [&_h4]:font-bold [&_h4]:text-[#344b57] [&_h4]:mt-4
                            [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5
                            [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5
                            [&_blockquote]:border-l-4 [&_blockquote]:border-[#ef9421] [&_blockquote]:bg-[#fef5e7]/50 [&_blockquote]:py-2.5 [&_blockquote]:px-4 [&_blockquote]:rounded-r-xl [&_blockquote]:italic [&_blockquote]:text-[#344b57]
                            [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs sm:[&_table]:text-sm [&_table]:my-4
                            [&_th]:bg-[#f4f6f7] [&_th]:text-[#1f2d35] [&_th]:font-bold [&_th]:p-2.5 [&_th]:border [&_th]:border-[#cfd8dd] [&_th]:text-left
                            [&_td]:p-2.5 [&_td]:border [&_td]:border-[#dfe5e8] [&_td]:align-top
                            [&_code]:font-mono [&_code]:text-xs [&_code]:bg-[#f4f6f7] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[#1f2d35]
                            [&_hr]:border-[#e2e7ea] [&_hr]:my-6`}
                          dangerouslySetInnerHTML={{ __html: segment }}
                        />
                      );
                    })}
                  </div>

                  {/* Interactive Self-Check Quiz at the end of Modules 01-12 */}
                  {currentQuizQuestions.length > 0 && (
                    <ModuleQuizCard
                      chapterSlug={activeChapter.slug}
                      questions={currentQuizQuestions}
                    />
                  )}

                  {/* Mark Module as Completed Bar (for Modules 01-12) */}
                  {activeChapter.category === 'module' && activeChapter.number >= 1 && (
                    <div className="mt-8 p-4 rounded-2xl bg-[#f4f6f7] border border-[#dfe5e8] flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-[#344b57]">
                        <span className="font-bold">Śledzenie postępu nauki:</span> oznacz moduł
                        jako ukończony po zapoznaniu się z treścią i pytaniami dotyczącymi zagadnień z modułu (Quiz).
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleCompleted(activeChapter.slug)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          isCurrentModuleCompleted
                            ? 'bg-[#ecf7f4] border-[#2a7b6f] text-[#15453d]'
                            : 'bg-white hover:bg-[#e8edf0] border-[#cfd8dd] text-[#344b57]'
                        }`}
                      >
                        {isCurrentModuleCompleted ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-[#2a7b6f]" />
                            <span>Moduł ukończony ✓</span>
                          </>
                        ) : (
                          <>
                            <Circle className="w-4 h-4 text-[#6d7b83]" />
                            <span>Oznacz jako ukończony</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Descriptive Bottom Chapter Navigation Cards (with full titles) */}
                  <div className="mt-8 pt-6 border-t border-[#dfe5e8] grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {prevChapter ? (
                      <button
                        type="button"
                        onClick={() => onChangeSlug(prevChapter.slug)}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-[#fafbfc] hover:bg-[#f4f6f7] border border-[#cfd8dd] text-left transition-all cursor-pointer group"
                      >
                        <ChevronLeft className="w-4 h-4 text-[#5a6c77] group-hover:-translate-x-0.5 transition-transform shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6d7b83]">
                            Poprzednia sekcja ({prevChapter.badge})
                          </div>
                          <div className="text-xs font-bold text-[#1f2d35] truncate mt-0.5">
                            {prevChapter.title}
                          </div>
                        </div>
                      </button>
                    ) : (
                      <div className="hidden sm:block" />
                    )}

                    {nextChapter ? (
                      <button
                        type="button"
                        onClick={() => onChangeSlug(nextChapter.slug)}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-xl text-white text-left transition-all cursor-pointer shadow-2xs hover:opacity-95 group"
                        style={{ backgroundColor: APP_NAVY }}
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#f4cc92]">
                            Następny krok ({nextChapter.badge})
                          </div>
                          <div className="text-xs font-bold text-white truncate mt-0.5">
                            {nextChapter.title}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#f4cc92] group-hover:translate-x-0.5 transition-transform shrink-0" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onChangeSlug('index')}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f4f6f7] hover:bg-[#e8edf0] border border-[#cfd8dd] text-left transition-all cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6d7b83]">
                            Koniec ścieżki
                          </div>
                          <div className="text-xs font-bold text-[#1f2d35] truncate mt-0.5">
                            Wróć do mapy kursu (Moduł 00)
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#5a6c77] shrink-0" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </article>
        </div>
      </div>

      {/* Mobile TOC Drawer */}
      {isMobileTocOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/60 backdrop-blur-xs"
          onClick={() => setIsMobileTocOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl ml-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-[#dfe5e8] flex items-center justify-between bg-[#f4f6f7]">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#344B57]" />
                <h3 className="font-bold text-[#1f2d35] text-sm">Spis treści i wyszukiwarka</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileTocOpen(false)}
                className="p-1 rounded-lg text-[#6d7b83] hover:text-[#1f2d35]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 border-b border-[#e2e7ea] space-y-2">
              <input
                type="text"
                placeholder="Szukaj pojęcia w kursie..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#f4f6f7] border border-[#cfd8dd] rounded-lg text-[#1f2d35]"
              />
              <div className="grid grid-cols-3 gap-1">
                <button
                  type="button"
                  onClick={() => setSidebarTab('modules')}
                  className={`py-1.5 text-[11px] font-bold rounded-lg ${
                    sidebarTab === 'modules'
                      ? 'bg-[#344b57] text-white'
                      : 'bg-[#f4f6f7] text-[#5a6c77]'
                  }`}
                >
                  Moduły
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarTab('practice')}
                  className={`py-1.5 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 ${
                    sidebarTab === 'practice'
                      ? 'bg-[#344b57] text-white'
                      : 'bg-[#f4f6f7] text-[#5a6c77]'
                  }`}
                >
                  <ClipboardList className="w-3 h-3" />
                  <span>Ćwiczenia</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenDatasets(null);
                    setIsMobileTocOpen(false);
                  }}
                  className={`py-1.5 text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 ${
                    subView === 'datasets'
                      ? 'bg-[#2a7b6f] text-white'
                      : 'bg-[#ecf7f4] text-[#1f5e54]'
                  }`}
                >
                  <Database className="w-3 h-3" />
                  <span>CSV (4)</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {searchResults
                ? searchResults.map(({ chapter: ch }) => renderChapterListItem(ch, true))
                : sidebarTab === 'practice'
                  ? practiceAndRefItems.map((ch) => renderChapterListItem(ch, true))
                  : renderGroupedModulesList(true)}
            </div>
          </div>
        </div>
      )}

      {/* Floating Quick-Return & TOC Pill when scrolled down in long chapters */}
      {scrollProgress > 22 && !isMobileTocOpen && (
        <div className="fixed bottom-4 right-4 z-30 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsMobileTocOpen(true)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#344b57] text-white text-xs font-bold shadow-lg border border-[#253640] active:scale-95 cursor-pointer"
            aria-label="Otwórz spis treści"
          >
            <List className="w-3.5 h-3.5 text-[#f4cc92]" />
            <span>Spis</span>
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1 px-3 py-2 rounded-full bg-white hover:bg-[#f4f6f7] text-[#344b57] text-xs font-bold shadow-lg border border-[#cfd8dd] active:scale-95 cursor-pointer"
            title="Przewiń na górę strony"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#e28b1f]" />
            <span className="hidden sm:inline">Góra</span>
          </button>
        </div>
      )}
    </div>
  );
};

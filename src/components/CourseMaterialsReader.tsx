/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import katex from 'katex';
import {
  BookOpen,
  BookMarked,
  Search,
  Download,
  ChevronRight,
  ChevronLeft,
  Github,
  List,
  X,
} from 'lucide-react';
import { COURSE_CHAPTERS, CourseChapter } from '../data/courseChapters';
import { PortalTabNumber } from '../types/appTab';

interface CourseMaterialsReaderProps {
  onSelectTab: (tabNumber: PortalTabNumber) => void;
  onOpenGlossary: () => void;
}

const APP_NAVY = '#344B57';

export const CourseMaterialsReader: React.FC<CourseMaterialsReaderProps> = ({
  onSelectTab,
  onOpenGlossary,
}) => {
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileTocOpen, setIsMobileTocOpen] = useState<boolean>(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeChapter: CourseChapter =
    COURSE_CHAPTERS[activeChapterIndex] || COURSE_CHAPTERS[0];

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COURSE_CHAPTERS;
    return COURSE_CHAPTERS.filter((ch) => ch.searchableText.includes(q));
  }, [searchQuery]);

  // Render KaTeX formulas and scroll to top on chapter change
  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;
    root.scrollTo({ top: 0, behavior: 'smooth' });

    const mathNodes = root.querySelectorAll<HTMLElement>('[data-math]');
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
  }, [activeChapterIndex, activeChapter.htmlContent]);

  // Handle click on embedded laboratory callout buttons or chapter links
  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const button = target.closest('[data-switch-tab]') as HTMLElement | null;
    if (button) {
      const tabNum = Number(button.getAttribute('data-switch-tab'));
      if (tabNum >= 1 && tabNum <= 7) {
        onSelectTab(tabNum as PortalTabNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const chButton = target.closest('[data-goto-chapter]') as HTMLElement | null;
    if (chButton) {
      e.preventDefault();
      const chId = chButton.getAttribute('data-goto-chapter');
      const idx = COURSE_CHAPTERS.findIndex((c) => c.slug === chId || c.id === chId);
      if (idx >= 0) {
        setActiveChapterIndex(idx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handlePrevChapter = () => {
    if (activeChapterIndex > 0) {
      setActiveChapterIndex(activeChapterIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextChapter = () => {
    if (activeChapterIndex < COURSE_CHAPTERS.length - 1) {
      setActiveChapterIndex(activeChapterIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToSubheading = (subId: string) => {
    setIsMobileTocOpen(false);
    const el = document.getElementById(subId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-120px)] bg-[#f7f7f7] text-[#344b57] antialiased font-sans">
      {/* Top Reader Context Bar */}
      <div className="bg-white border-b border-[#dfe5e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-[11px] font-bold text-[#9a5508] shrink-0 whitespace-nowrap">
                Konspekt kursu
              </span>
              <span className="text-[#cfd8dd]" aria-hidden="true">
                ·
              </span>
              <h2 className="font-bold text-[#344b57] text-sm sm:text-base tracking-tight truncate">
                Podręcznik metodologii badań psychologicznych i statystyki (Moduły 00–12)
              </h2>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onOpenGlossary}
                className="flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] transition-colors cursor-pointer"
                title="Otwórz ujednolicony słownik pojęć PL–EN"
              >
                <BookMarked className="w-3.5 h-3.5 text-[#e28b1f]" />
                <span>Słownik PL–EN</span>
              </button>

              <a
                href="./zasoby/konspekt-kursu-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold text-[#344b57] bg-[#f4f6f7] hover:bg-[#e8edf0] border border-[#cfd8dd] rounded-lg transition-colors cursor-pointer"
                title="Pobierz wersję PDF konspektu"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Pobierz PDF</span>
                <span className="sm:hidden">PDF</span>
              </a>

              <a
                href="https://github.com/jtraczyk/metodologia_statystyka_2026"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold text-[#344b57] bg-white border border-[#cfd8dd] hover:bg-[#f4f6f7] rounded-lg transition-colors cursor-pointer"
                title="Repozytorium GitHub kursu (ćwiczenia, zbiory CSV, slajdy PDF)"
              >
                <Github className="w-3.5 h-3.5" />
                <span className="hidden md:inline"> Materiały i dane (GitHub)</span>
              </a>

              <button
                type="button"
                onClick={() => setIsMobileTocOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-bold text-white rounded-lg transition-colors cursor-pointer"
                style={{ backgroundColor: APP_NAVY }}
              >
                <List className="w-4 h-4" />
                <span>
                  Moduły ({activeChapterIndex + 1}/{COURSE_CHAPTERS.length})
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Reader Grid */}
      <div className="max-w-7xl w-full mx-auto p-3 sm:p-5 lg:p-6 flex-1 flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
          {/* Left TOC & Search */}
          <aside className="hidden lg:flex lg:col-span-4 flex-col bg-white rounded-2xl border border-[#dfe5e8] shadow-xs sticky top-32 max-h-[calc(100vh-160px)] overflow-hidden">
            <div className="p-3.5 border-b border-[#e2e7ea] bg-[#f4f6f7]">
              <div className="relative">
                <Search className="w-4 h-4 text-[#6d7b83] absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Szukaj w konspekcie (np. d Cohena, HTZ, VIF)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-1.5 text-xs bg-white border border-[#cfd8dd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ef9421] text-[#1f2d35]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-2.5 text-[#6d7b83] hover:text-[#1f2d35] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <div className="mt-1.5 text-[11px] text-[#5a6c77] font-medium">
                  Pasujące moduły: {filteredChapters.length} z {COURSE_CHAPTERS.length}
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredChapters.map((ch) => {
                const origIdx = COURSE_CHAPTERS.findIndex((c) => c.id === ch.id);
                const isSelected = ch.id === activeChapter.id;
                const badgeLabel = ch.number === 0 ? '00' : String(ch.number).padStart(2, '0');

                return (
                  <div key={ch.id} className="rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveChapterIndex(origIdx >= 0 ? origIdx : 0);
                      }}
                      className={`w-full flex items-start gap-2.5 p-2.5 text-left rounded-xl transition-all cursor-pointer ${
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
                        className={`w-6 h-5 rounded-md flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5 ${
                          isSelected ? 'text-white' : 'bg-[#f4f6f7] text-[#5a6c77]'
                        }`}
                        style={isSelected ? { backgroundColor: APP_NAVY } : undefined}
                      >
                        {badgeLabel}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-xs leading-snug line-clamp-2 ${
                            isSelected ? 'font-bold text-[#1f2d35]' : 'font-semibold'
                          }`}
                        >
                          {ch.title}
                        </div>
                        <div className="text-[10px] text-[#6d7b83] mt-0.5">
                          {ch.subsections.length} sekcji
                        </div>
                      </div>
                    </button>

                    {isSelected && ch.subsections.length > 0 && (
                      <div className="pl-9 pr-2 py-1.5 space-y-1 bg-[#fafbfc] border-l border-[#dfe5e8] ml-4 my-1">
                        {ch.subsections.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => scrollToSubheading(sub.id)}
                            className="w-full text-left text-[11px] text-[#5a6c77] hover:text-[#1f2d35] truncate block py-0.5 cursor-pointer hover:underline"
                          >
                            • {sub.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Right Chapter Content */}
          <article
            ref={contentRef}
            className="lg:col-span-8 bg-white rounded-2xl border border-[#dfe5e8] shadow-xs p-5 sm:p-8 flex flex-col min-h-[600px]"
          >
            <div className="pb-5 border-b border-[#dfe5e8] mb-6">
              <div className="flex items-center justify-between gap-2 text-xs text-[#6d7b83] mb-2 font-mono">
                <span className="font-semibold text-[#9a5508] uppercase tracking-wider">
                  {activeChapter.number === 0
                    ? 'Wprowadzenie do kursu'
                    : `Moduł ${String(activeChapter.number).padStart(2, '0')} z 12`}
                </span>
                <span>Metodologia badań psychologicznych i statystyka</span>
              </div>
              <h1
                className="text-xl sm:text-2xl font-extrabold tracking-tight leading-tight"
                style={{ color: APP_NAVY }}
              >
                {activeChapter.title}
              </h1>

              {activeChapter.subsections.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-[#f4f6f7]">
                  <span className="text-[11px] font-semibold text-[#6d7b83] mr-1">
                    W module:
                  </span>
                  {activeChapter.subsections.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => scrollToSubheading(sub.id)}
                      className="text-[11px] px-2 py-0.5 bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#344b57] rounded-md transition-colors cursor-pointer"
                    >
                      {sub.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div
              onClick={handleContentClick}
              className="konspekt-body max-w-none text-[#253640] text-sm sm:text-[15px] leading-relaxed space-y-4
                [&_h2]:text-lg sm:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#1f2d35] [&_h2]:mt-8 [&_h2]:pb-1.5 [&_h2]:border-b [&_h2]:border-[#e2e7ea]
                [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#344b57] [&_h3]:mt-6
                [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5
                [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5
                [&_blockquote]:border-l-4 [&_blockquote]:border-[#ef9421] [&_blockquote]:bg-[#fef5e7]/50 [&_blockquote]:py-2.5 [&_blockquote]:px-4 [&_blockquote]:rounded-r-xl [&_blockquote]:italic [&_blockquote]:text-[#344b57]
                [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs sm:[&_table]:text-sm [&_table]:my-4
                [&_th]:bg-[#f4f6f7] [&_th]:text-[#1f2d35] [&_th]:font-bold [&_th]:p-2.5 [&_th]:border [&_th]:border-[#cfd8dd] [&_th]:text-left
                [&_td]:p-2.5 [&_td]:border [&_td]:border-[#dfe5e8] [&_td]:align-top
                [&_code]:font-mono [&_code]:text-xs [&_code]:bg-[#f4f6f7] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[#1f2d35]
                [&_hr]:border-[#e2e7ea] [&_hr]:my-6"
              dangerouslySetInnerHTML={{ __html: activeChapter.htmlContent }}
            />

            {/* Bottom Navigation */}
            <div className="mt-12 pt-6 border-t border-[#dfe5e8] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrevChapter}
                disabled={activeChapterIndex === 0}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  activeChapterIndex === 0
                    ? 'opacity-40 border-[#dfe5e8] text-[#85868c] cursor-not-allowed'
                    : 'bg-white hover:bg-[#f4f6f7] border-[#cfd8dd] text-[#344b57] shadow-2xs active:scale-95'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Poprzedni moduł</span>
              </button>

              <div className="text-xs font-medium text-[#6d7b83] font-mono">
                {activeChapterIndex + 1} / {COURSE_CHAPTERS.length}
              </div>

              <button
                type="button"
                onClick={handleNextChapter}
                disabled={activeChapterIndex === COURSE_CHAPTERS.length - 1}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-white shadow-2xs active:scale-95 ${
                  activeChapterIndex === COURSE_CHAPTERS.length - 1
                    ? 'opacity-40 cursor-not-allowed'
                    : 'hover:opacity-90'
                }`}
                style={{ backgroundColor: APP_NAVY }}
              >
                <span>Następny moduł</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* Mobile TOC Sheet */}
      {isMobileTocOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl ml-auto">
            <div className="p-4 border-b border-[#dfe5e8] flex items-center justify-between bg-[#f4f6f7]">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#344B57]" />
                <h3 className="font-bold text-[#1f2d35] text-sm">Spis modułów konspektu</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileTocOpen(false)}
                className="p-1 rounded-lg text-[#6d7b83] hover:text-[#1f2d35]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 border-b border-[#e2e7ea]">
              <input
                type="text"
                placeholder="Szukaj pojęć..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#f4f6f7] border border-[#cfd8dd] rounded-lg text-[#1f2d35]"
              />
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredChapters.map((ch) => {
                const origIdx = COURSE_CHAPTERS.findIndex((c) => c.id === ch.id);
                const isSelected = ch.id === activeChapter.id;
                const badgeLabel = ch.number === 0 ? '00' : String(ch.number).padStart(2, '0');
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setActiveChapterIndex(origIdx >= 0 ? origIdx : 0);
                      setIsMobileTocOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 p-3 text-left rounded-xl transition-colors min-h-[48px] ${
                      isSelected
                        ? 'bg-[#f4f6f7] font-bold text-[#1f2d35]'
                        : 'text-[#344b57] hover:bg-[#fafbfc]'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                        isSelected ? 'text-white' : 'bg-[#e8edf0] text-[#5a6c77]'
                      }`}
                      style={isSelected ? { backgroundColor: APP_NAVY } : undefined}
                    >
                      {badgeLabel}
                    </div>
                    <span className="text-xs flex-1 truncate">{ch.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

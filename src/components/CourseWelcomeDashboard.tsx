/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  FileSpreadsheet,
  BookMarked,
  FileText,
  Compass,
} from 'lucide-react';
import { COURSE_CHAPTERS } from '../data/courseChapters';
import { COURSE_BLOCKS } from '../data/courseModuleMeta';
import { PortalTabNumber } from '../types/appTab';

interface CourseWelcomeDashboardProps {
  completedSlugs: string[];
  lastCoreModuleSlug: string;
  onSelectSlug: (slug: string) => void;
  onSelectTab: (tab: PortalTabNumber) => void;
  onOpenDatasets: (file: string | null) => void;
  onOpenGlossary: (query?: string) => void;
}

const COMPLETED_TUTORIALS_KEY = 'ms2026_completed_tutorials_v1';

export const CourseWelcomeDashboard: React.FC<CourseWelcomeDashboardProps> = ({
  completedSlugs,
  lastCoreModuleSlug,
  onSelectSlug,
  onSelectTab,
  onOpenDatasets,
  onOpenGlossary,
}) => {
  const completedTutorialsCount = useMemo(() => {
    try {
      const saved: string[] = JSON.parse(
        window.localStorage.getItem(COMPLETED_TUTORIALS_KEY) || '[]'
      );
      return Array.isArray(saved) ? saved.length : 0;
    } catch {
      return 0;
    }
  }, []);

  const coreModules = useMemo(
    () => COURSE_CHAPTERS.filter((c) => c.category === 'module' && c.number >= 1),
    []
  );

  const completedCount = useMemo(
    () => coreModules.filter((m) => completedSlugs.includes(m.slug)).length,
    [coreModules, completedSlugs]
  );

  const resumeModule = useMemo(() => {
    if (lastCoreModuleSlug && lastCoreModuleSlug !== 'index') {
      const found = coreModules.find((m) => m.slug === lastCoreModuleSlug);
      if (found) return found;
    }
    return coreModules.find((m) => !completedSlugs.includes(m.slug)) || coreModules[0];
  }, [coreModules, lastCoreModuleSlug, completedSlugs]);

  const hasPreviousProgress =
    (lastCoreModuleSlug && lastCoreModuleSlug !== 'index') || completedCount > 0;

  return (
    <div className="mb-8 space-y-5">
      {/* 1. Welcome & Study Continuation Banner */}
      <div className="rounded-2xl border border-[#cfd8dd] bg-gradient-to-br from-[#344b57] via-[#2c404b] to-[#22323b] text-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#f4cc92]">
              <Compass className="w-3.5 h-3.5 text-[#ef9421]" />
              <span>Mapa kursu i przewodnik dla studentek i studentów</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
              Jak zorganizowana jest nauka na tej stronie?
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
              Kurs prowadzi krok po kroku przez cztery części tematyczne: od założeń nauki i pomiaru,
              przez statystykę opisową i wnioskowanie z próby, po plany badawcze, modele statystyczne
              (test <em>t</em>, korelację, regresję w standardzie APA 7) oraz etykę badań.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            {resumeModule && (
              <button
                type="button"
                onClick={() => onSelectSlug(resumeModule.slug)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#ef9421] hover:bg-[#e28b1f] text-[#1f2d35] font-extrabold text-xs sm:text-[13px] shadow-xs transition-colors cursor-pointer"
              >
                <span>
                  {hasPreviousProgress
                    ? `Kontynuuj: Moduł ${resumeModule.badge}`
                    : 'Rozpocznij od Modułu 01'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}

            <div className="flex items-center gap-3 text-[11px] font-mono text-slate-200 bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
              <span>
                Moduły: <strong className="text-white">{completedCount}/12</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Samouczki: <strong className="text-white">{completedTutorialsCount}/8</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Task-Oriented Quick Shortcuts ("Wybierz aktualny cel pracy") */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => onSelectSlug('apa7-sciagawka')}
          className="text-left p-3.5 rounded-xl bg-[#fef5e7]/85 hover:bg-[#fde9cb]/80 border border-[#f4cc92] transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9a5508]">
              <FileText className="w-4 h-4 text-[#e28b1f]" />
              <span>Przygotowuję raport w APA 7</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#9a5508] group-hover:translate-x-0.5 transition-transform" />
          </div>
          <p className="text-[11px] text-[#5a6c77] leading-snug">
            Algorytm doboru testu statystycznego, zasady zaokrąglania i gotowe wzorce zdań po polsku.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenDatasets(null)}
          className="text-left p-3.5 rounded-xl bg-[#ecf7f4]/80 hover:bg-[#d9f0ea] border border-[#84c5ba] transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15453d]">
              <FileSpreadsheet className="w-4 h-4 text-[#2a7b6f]" />
              <span>Ćwiczę analizę w jamovi lub R</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#1f5e54] group-hover:translate-x-0.5 transition-transform" />
          </div>
          <p className="text-[11px] text-[#5a6c77] leading-snug">
            Pobierz 4 zbiory CSV ze słownikiem zmiennych, ścieżkami kliknięć w jamovi i skryptami R.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onOpenGlossary('')}
          className="text-left p-3.5 rounded-xl bg-[#f4f6f7] hover:bg-[#e8edf0] border border-[#cfd8dd] transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1f2d35]">
              <BookMarked className="w-4 h-4 text-[#344b57]" />
              <span>Powtarzam terminologię PL–EN</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#344b57] group-hover:translate-x-0.5 transition-transform" />
          </div>
          <p className="text-[11px] text-[#5a6c77] leading-snug">
            Wyszukiwarka 80 ustandaryzowanych pojęć metodologicznych i statystycznych (skrót Alt + S).
          </p>
        </button>
      </div>

      {/* 3. Thematic Course Structure: 4 Blocks (Chunked Overview) */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#5a6c77]">
            Struktura kursu w 4 częściach tematycznych (kliknij moduł, aby przejść do treści)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {COURSE_BLOCKS.map((block) => {
            const blockModules = coreModules.filter((m) =>
              block.moduleNumbers.includes(m.number)
            );
            const doneInBlock = blockModules.filter((m) =>
              completedSlugs.includes(m.slug)
            ).length;

            return (
              <div
                key={block.id}
                className="rounded-2xl border border-[#dfe5e8] bg-[#fafbfc] p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-[#344b57] text-[#f4cc92] font-mono text-[10px] font-bold uppercase tracking-wider">
                      {block.partLabel}
                    </span>
                    <span className="text-[11px] font-mono text-[#6d7b83]">
                      Ukończono: {doneInBlock}/{blockModules.length}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-[#1f2d35]">{block.title}</h4>
                  <p className="text-[11px] text-[#5a6c77] leading-relaxed mt-0.5 mb-2.5">
                    {block.description}
                  </p>

                  {/* Module Rows inside Block */}
                  <div className="space-y-1">
                    {blockModules.map((mod) => {
                      const isDone = completedSlugs.includes(mod.slug);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => onSelectSlug(mod.slug)}
                          className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#fef5e7] border border-[#e2e7ea] hover:border-[#f4cc92] text-left transition-colors cursor-pointer group"
                        >
                          <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#f4f6f7] text-[#344b57] shrink-0">
                            {mod.badge}
                          </span>
                          <span className="text-xs font-semibold text-[#253640] group-hover:text-[#1f2d35] truncate flex-1">
                            {mod.title}
                          </span>
                          {isDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2a7b6f] shrink-0" />
                          ) : (
                            <ArrowRight className="w-3 h-3 text-[#85868c] group-hover:text-[#9a5508] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Associated Labs in this Block */}
                {block.relatedLabNumbers.length > 0 && (
                  <div className="pt-2 border-t border-[#e2e7ea] flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6d7b83] mr-1">
                      Symulatory części:
                    </span>
                    {block.relatedLabNumbers.map((labNum) => (
                      <button
                        key={labNum}
                        type="button"
                        onClick={() => onSelectTab(labNum as PortalTabNumber)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        <FlaskConical className="w-3 h-3 text-[#e28b1f]" />
                        <span>Lab {labNum}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

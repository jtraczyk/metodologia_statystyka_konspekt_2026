/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Target,
  FlaskConical,
  Database,
  ClipboardList,
  Gamepad2,
  ListChecks,
  HelpCircle,
  BookOpen,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { CourseChapter } from '../data/courseChapters';
import { MODULE_STUDY_META } from '../data/courseModuleMeta';
import { PortalTabNumber } from '../types/appTab';

interface ModuleOverviewCardProps {
  chapter: CourseChapter;
  hasQuiz: boolean;
  onScrollToId: (id: string) => void;
  onSelectTab: (tab: PortalTabNumber) => void;
  onChangeSlug: (slug: string) => void;
  onOpenDatasets: (file: string | null) => void;
}

export const ModuleOverviewCard: React.FC<ModuleOverviewCardProps> = ({
  chapter,
  hasQuiz,
  onScrollToId,
  onSelectTab,
  onChangeSlug,
  onOpenDatasets,
}) => {
  const meta = MODULE_STUDY_META[chapter.slug];
  const [showAllSections, setShowAllSections] = useState<boolean>(false);

  if (!meta) return null;

  const firstSubId = chapter.subsections[0]?.id;
  const nonStepSubsections = chapter.subsections.filter(
    (s) => !s.title.startsWith('↳') && !s.title.startsWith('Samouczek:')
  );

  const hasRelatedResources =
    chapter.relatedLabs.length > 0 || Boolean(meta.relatedDataset) || Boolean(meta.relatedExercise);

  return (
    <div className="mt-4 rounded-2xl border border-[#dfe5e8] bg-[#fafbfc] overflow-hidden">
      {/* 1. Learning Goals ("Cele kształcenia modułu") */}
      <div className="p-4 sm:px-5 sm:py-4 border-b border-[#e2e7ea]">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#344b57] mb-2">
          <Target className="w-4 h-4 text-[#ef9421] shrink-0" />
          <span>Cele kształcenia — po zapoznaniu się z modułem potrafisz:</span>
        </div>
        <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#253640] leading-relaxed">
          {meta.learningGoals.map((goal, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-4 h-4 rounded-full bg-[#e8edf0] text-[#344b57] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Unified Practical Materials Strip (Labs + CSV Dataset + Exercise) */}
      {hasRelatedResources && (
        <div className="px-4 sm:px-5 py-2.5 bg-white border-b border-[#e2e7ea] flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold text-[#6d7b83] mr-1">
            Powiązane zasoby praktyczne:
          </span>

          {chapter.relatedLabs.map((lab) => (
            <button
              key={lab.tab}
              type="button"
              onClick={() => {
                onSelectTab(lab.tab as PortalTabNumber);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-xs font-bold transition-colors cursor-pointer"
            >
              <FlaskConical className="w-3.5 h-3.5 text-[#e28b1f]" />
              <span>{lab.label} →</span>
            </button>
          ))}

          {meta.relatedDataset && (
            <button
              type="button"
              onClick={() => onOpenDatasets(meta.relatedDataset!.file)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#ecf7f4] hover:bg-[#d9f0ea] text-[#15453d] border border-[#84c5ba] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Database className="w-3.5 h-3.5 text-[#2a7b6f]" />
              <span>Zbiór CSV: {meta.relatedDataset.label}</span>
            </button>
          )}

          {meta.relatedExercise && (
            <button
              type="button"
              onClick={() => onChangeSlug(meta.relatedExercise!.slug)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#344b57] border border-[#cfd8dd] text-xs font-semibold transition-colors cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#5a6c77]" />
              <span>{meta.relatedExercise.label}</span>
            </button>
          )}
        </div>
      )}

      {/* 3. Milestone Stage Jump Bar ("Etapy w tym module") */}
      <div className="px-4 sm:px-5 py-2.5 bg-[#f4f6f7] flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-[#5a6c77] mr-1">
              Etapy modułu:
            </span>

            {firstSubId && (
              <button
                type="button"
                onClick={() => onScrollToId(firstSubId)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-[#e8edf0] text-[#1f2d35] border border-[#cfd8dd] text-[11px] font-semibold transition-colors cursor-pointer"
              >
                <BookOpen className="w-3 h-3 text-[#5a6c77]" />
                <span>Teoria i pojęcia</span>
              </button>
            )}

            {meta.protocolAnchorId && (
              <button
                type="button"
                onClick={() => onScrollToId(meta.protocolAnchorId!)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#344b57] hover:bg-[#253640] text-white border border-[#253640] text-[11px] font-bold transition-colors cursor-pointer"
              >
                <ListChecks className="w-3.5 h-3.5 text-[#f4cc92]" />
                <span>Analiza krok po kroku i APA 7</span>
              </button>
            )}

            {meta.tutorialAnchors &&
              meta.tutorialAnchors.map((tut) => (
                <button
                  key={tut.id}
                  type="button"
                  onClick={() => onScrollToId(tut.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-[11px] font-bold transition-colors cursor-pointer"
                >
                  <Gamepad2 className="w-3.5 h-3.5 text-[#e28b1f]" />
                  <span>{tut.label}</span>
                </button>
              ))}

            {hasQuiz && (
              <button
                type="button"
                onClick={() => onScrollToId('module-quiz-section')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-[#ecf7f4] text-[#15453d] border border-[#84c5ba] text-[11px] font-semibold transition-colors cursor-pointer"
                title="Quiz – Pytania dotyczące zagadnień z modułu"
              >
                <HelpCircle className="w-3 h-3 text-[#2a7b6f]" />
                <span>Quiz</span>
              </button>
            )}
          </div>

          {nonStepSubsections.length > 1 && (
            <button
              type="button"
              onClick={() => setShowAllSections((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5a6c77] hover:text-[#1f2d35] cursor-pointer ml-auto"
            >
              <span>Wszystkie sekcje ({nonStepSubsections.length})</span>
              {showAllSections ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        {/* Optional Expanded Section List */}
        {showAllSections && nonStepSubsections.length > 0 && (
          <div className="pt-2 border-t border-[#dfe5e8] flex flex-wrap gap-1.5">
            {nonStepSubsections.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => onScrollToId(sub.id)}
                className="text-[11px] px-2.5 py-1 rounded-md bg-white hover:bg-[#e8edf0] text-[#344b57] border border-[#cfd8dd] transition-colors cursor-pointer"
              >
                {sub.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

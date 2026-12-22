/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FlaskConical, Database, ClipboardList } from 'lucide-react';
import { CourseChapter } from '../data/courseChapters';
import { MODULE_STUDY_META } from '../data/courseModuleMeta';
import { PortalTabNumber } from '../types/appTab';

interface ModuleOverviewCardProps {
  chapter: CourseChapter;
  onSelectTab: (tab: PortalTabNumber) => void;
  onOpenExercise: (slug: string) => void;
  onOpenDatasets: (file: string | null) => void;
}

export const ModuleOverviewCard: React.FC<ModuleOverviewCardProps> = ({
  chapter,
  onSelectTab,
  onOpenExercise,
  onOpenDatasets,
}) => {
  const meta = MODULE_STUDY_META[chapter.slug];
  if (!meta) return null;

  const hasRelatedResources =
    chapter.relatedLabs.length > 0 || Boolean(meta.relatedDataset) || Boolean(meta.relatedExercise);

  return (
    <div className="mt-5 rounded-xl border border-[#dfe5e8] bg-[#f8fafb] overflow-hidden">
      <div className="p-4 sm:px-5 sm:py-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#5a6c77] mb-2">
          Cele kształcenia — po lekturze modułu potrafisz:
        </div>
        <ul className="space-y-1.5 text-sm text-[#1e293b] leading-relaxed">
          {meta.learningGoals.map((goal, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-mono text-xs font-bold text-[#9a5508] shrink-0 mt-0.5">
                {idx + 1}.
              </span>
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </div>

      {hasRelatedResources && (
        <div className="px-4 sm:px-5 py-2.5 bg-white border-t border-[#e5eaed] flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#64748b] font-medium mr-1">Powiązana praktyka:</span>

          {chapter.relatedLabs.map((lab) => (
            <button
              key={lab.tab}
              type="button"
              onClick={() => {
                onSelectTab(lab.tab as PortalTabNumber);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] font-semibold transition-colors cursor-pointer"
            >
              <FlaskConical className="w-3.5 h-3.5 text-[#e28b1f]" />
              <span>{lab.label}</span>
            </button>
          ))}

          {meta.relatedDataset && (
            <button
              type="button"
              onClick={() => onOpenDatasets(meta.relatedDataset!.file)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#253640] border border-[#cfd8dd] font-medium transition-colors cursor-pointer"
            >
              <Database className="w-3.5 h-3.5 text-[#5a6c77]" />
              <span>{meta.relatedDataset.file}</span>
            </button>
          )}

          {meta.relatedExercise && (
            <button
              type="button"
              onClick={() => onOpenExercise(meta.relatedExercise!.slug)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#253640] border border-[#cfd8dd] font-medium transition-colors cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5 text-[#5a6c77]" />
              <span>{meta.relatedExercise.label}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

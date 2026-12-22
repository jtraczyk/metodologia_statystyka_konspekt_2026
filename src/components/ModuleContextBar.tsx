/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, RotateCcw, Sliders, BarChart2, Play } from 'lucide-react';
import { usePortalNavigation } from '../context/PortalNavigationContext';
import { PortalTabNumber } from '../types/appTab';
import { LabTutorialHud } from './LabTutorialHud';

export interface PresetItem {
  id: string;
  label: string;
}

interface ModuleContextBarProps {
  title: string;
  badge: string;
  presets?: PresetItem[];
  onSelectPreset?: (id: string) => void;
  onReset: () => void;
  onOpenGuide: () => void;
  guideLabel?: string;
  mobileViewMode: 'chart' | 'controls';
  onToggleMobileView: (mode: 'chart' | 'controls') => void;
  controlsLabel?: string;
  chartLabel?: string;
}

const LAB_TO_KONSPEKT_MAP: Record<
  string,
  {
    slug: string;
    shortLabel: string;
    tabNumber: PortalTabNumber;
    defaultTutorialId: string;
  }
> = {
  'Laboratorium 1': {
    slug: '04-statystyka-opisowa-i-wizualizacja',
    shortLabel: 'Moduł 04',
    tabNumber: 1,
    defaultTutorialId: 'lab-1',
  },
  'Laboratorium 2': {
    slug: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci',
    shortLabel: 'Moduł 05',
    tabNumber: 2,
    defaultTutorialId: 'lab-2',
  },
  'Laboratorium 3': {
    slug: '04-statystyka-opisowa-i-wizualizacja',
    shortLabel: 'Moduł 04',
    tabNumber: 3,
    defaultTutorialId: 'lab-3',
  },
  'Laboratorium 4': {
    slug: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci',
    shortLabel: 'Moduł 05',
    tabNumber: 4,
    defaultTutorialId: 'lab-4',
  },
  'Laboratorium 5': {
    slug: '08-porownywanie-grup-test-t',
    shortLabel: 'Moduł 08',
    tabNumber: 5,
    defaultTutorialId: 'lab-5',
  },
  'Laboratorium 6': {
    slug: '09-korelacja-i-wspolzmiennosc',
    shortLabel: 'Moduł 09',
    tabNumber: 6,
    defaultTutorialId: 'lab-6',
  },
  'Laboratorium 7': {
    slug: '10-regresja-liniowa-i-diagnostyka',
    shortLabel: 'Moduł 10',
    tabNumber: 7,
    defaultTutorialId: 'lab-7',
  },
};

export const ModuleContextBar: React.FC<ModuleContextBarProps> = ({
  title,
  badge,
  presets,
  onSelectPreset,
  onReset,
  onOpenGuide,
  guideLabel = 'Opis teoretyczny',
  mobileViewMode,
  onToggleMobileView,
  controlsLabel = 'Parametry',
  chartLabel = 'Wykres',
}) => {
  const { openKonspektChapter, activeTutorial, launchLabTutorial, closeTutorial } =
    usePortalNavigation();
  const linkedModule = LAB_TO_KONSPEKT_MAP[badge];

  const isTutorialActiveHere =
    linkedModule &&
    activeTutorial &&
    (activeTutorial.tutorialId === linkedModule.defaultTutorialId ||
      (badge === 'Laboratorium 5' && activeTutorial.tutorialId === 'lab-5-power'));

  const handleToggleTutorial = () => {
    if (!linkedModule) return;
    if (isTutorialActiveHere) {
      closeTutorial();
    } else {
      launchLabTutorial(linkedModule.tabNumber, linkedModule.defaultTutorialId, 0);
    }
  };

  return (
    <div className="bg-white border-b border-[#dfe5e8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: Title & quiet link back to textbook chapter */}
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
            <span className="text-xs font-mono font-bold text-[#9a5508] uppercase tracking-wide shrink-0">
              {badge}
            </span>
            <h2 className="font-bold text-[#1f2d35] text-sm sm:text-base tracking-tight truncate">
              {title}
            </h2>
            {linkedModule && (
              <button
                type="button"
                onClick={() => openKonspektChapter(linkedModule.slug)}
                className="text-xs text-[#5a6c77] hover:text-[#1f2d35] underline decoration-[#cfd8dd] underline-offset-2 cursor-pointer shrink-0"
              >
                Konspekt ({linkedModule.shortLabel})
              </button>
            )}
          </div>

          {/* Right: 3 clean controls (Scenarios, Step-by-Step Tutorial, Guide + Reset) */}
          <div className="flex items-center gap-2 ml-auto flex-wrap">
            {presets && presets.length > 0 && onSelectPreset && (
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    onSelectPreset(e.target.value);
                    e.target.value = '';
                  }
                }}
                defaultValue=""
                aria-label="Wybierz scenariusz dydaktyczny"
                className="px-2.5 py-1.5 min-h-[36px] text-xs font-medium rounded-lg bg-[#f8fafb] hover:bg-[#eef2f5] border border-[#cfd8dd] text-[#1f2d35] focus:outline-none focus:ring-2 focus:ring-[#ef9421] cursor-pointer max-w-[190px] sm:max-w-[230px] truncate transition-colors"
              >
                <option value="" disabled>
                  Scenariusze dydaktyczne...
                </option>
                {presets.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            )}

            {linkedModule && (
              <button
                type="button"
                onClick={handleToggleTutorial}
                className={`flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg font-semibold text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isTutorialActiveHere
                    ? 'bg-[#253640] text-white border-[#253640]'
                    : 'bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border-[#f4cc92]'
                }`}
              >
                <Play className="w-3 h-3 fill-current" />
                <span>{isTutorialActiveHere ? 'Zamknij samouczek' : 'Samouczek'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenGuide}
              className="flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg bg-white hover:bg-[#f4f6f7] text-[#344b57] border border-[#cfd8dd] font-medium text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#5a6c77]" />
              <span className="hidden sm:inline">{guideLabel}</span>
              <span className="sm:hidden">Teoria</span>
            </button>

            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg text-[#5a6c77] hover:text-[#1f2d35] bg-white hover:bg-[#f4f6f7] border border-[#cfd8dd] transition-colors cursor-pointer text-xs font-medium shrink-0"
              title="Przywróć domyślne parametry symulatora"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Mobile View Toggle Strip (< lg) */}
        <div className="lg:hidden mt-2.5 pt-2 border-t border-[#e5eaed]">
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#f4f6f7] border border-[#dfe5e8] rounded-lg">
            <button
              type="button"
              onClick={() => onToggleMobileView('chart')}
              className={`flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer min-h-[38px] ${
                mobileViewMode === 'chart'
                  ? 'bg-[#253640] text-white'
                  : 'text-[#5a6c77] hover:text-[#253640]'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>{chartLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleMobileView('controls')}
              className={`flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer min-h-[38px] ${
                mobileViewMode === 'controls'
                  ? 'bg-[#253640] text-white'
                  : 'text-[#5a6c77] hover:text-[#253640]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{controlsLabel}</span>
            </button>
          </div>
        </div>

        <LabTutorialHud
          badge={badge}
          onSelectPreset={onSelectPreset}
          konspektSlug={linkedModule?.slug}
        />
      </div>
    </div>
  );
};

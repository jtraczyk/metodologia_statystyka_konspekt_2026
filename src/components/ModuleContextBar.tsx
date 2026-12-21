/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  BookOpen,
  RotateCcw,
  Sliders,
  BarChart2,
  GraduationCap,
  Gamepad2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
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
    fullTitle: string;
    tabNumber: PortalTabNumber;
    defaultTutorialId: string;
  }
> = {
  'Laboratorium 1': {
    slug: '04-statystyka-opisowa-i-wizualizacja',
    shortLabel: 'Moduł 04',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 04 (Statystyka opisowa i wizualizacja)',
    tabNumber: 1,
    defaultTutorialId: 'lab-1',
  },
  'Laboratorium 2': {
    slug: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci',
    shortLabel: 'Moduł 05',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 05 (Centralne twierdzenie graniczne i SE)',
    tabNumber: 2,
    defaultTutorialId: 'lab-2',
  },
  'Laboratorium 3': {
    slug: '04-statystyka-opisowa-i-wizualizacja',
    shortLabel: 'Moduł 04',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 04 (Rozkłady zmiennych i wykres Q–Q)',
    tabNumber: 3,
    defaultTutorialId: 'lab-3',
  },
  'Laboratorium 4': {
    slug: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci',
    shortLabel: 'Moduł 05',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 05 (Przedziały ufności i wartość p)',
    tabNumber: 4,
    defaultTutorialId: 'lab-4',
  },
  'Laboratorium 5': {
    slug: '08-porownywanie-grup-test-t',
    shortLabel: 'Moduł 08 / 11',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 08 (Test t Studenta i moc statystyczna)',
    tabNumber: 5,
    defaultTutorialId: 'lab-5',
  },
  'Laboratorium 6': {
    slug: '09-korelacja-i-wspolzmiennosc',
    shortLabel: 'Moduł 09',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 09 (Korelacja i współzmienność)',
    tabNumber: 6,
    defaultTutorialId: 'lab-6',
  },
  'Laboratorium 7': {
    slug: '10-regresja-liniowa-i-diagnostyka',
    shortLabel: 'Moduł 10',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 10 (Regresja liniowa i diagnostyka)',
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
  guideLabel = 'Przewodnik',
  mobileViewMode,
  onToggleMobileView,
  controlsLabel = 'Parametry',
  chartLabel = 'Wykres',
}) => {
  const {
    openKonspektChapter,
    selectPortalTab,
    activeTutorial,
    launchLabTutorial,
    closeTutorial,
  } = usePortalNavigation();
  const linkedModule = LAB_TO_KONSPEKT_MAP[badge];
  const currentNum = linkedModule?.tabNumber || 0;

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
          {/* Left: Lab Stepper Arrows + Badge + Title */}
          <div className="flex items-center gap-2 min-w-0">
            {currentNum >= 1 && (
              <div className="hidden sm:inline-flex items-center rounded-lg border border-[#cfd8dd] bg-[#f4f6f7] overflow-hidden shrink-0">
                <button
                  type="button"
                  disabled={currentNum <= 1}
                  onClick={() =>
                    currentNum > 1 && selectPortalTab((currentNum - 1) as PortalTabNumber)
                  }
                  title="Poprzednie laboratorium"
                  aria-label="Poprzednie laboratorium"
                  className={`p-1 transition-colors cursor-pointer ${
                    currentNum <= 1
                      ? 'opacity-35 cursor-not-allowed text-[#85868c]'
                      : 'hover:bg-[#e8edf0] text-[#344b57]'
                  }`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 py-0.5 text-[11px] font-mono font-bold text-[#9a5508] border-x border-[#dfe5e8] bg-white">
                  Lab {currentNum}/7
                </span>
                <button
                  type="button"
                  disabled={currentNum >= 7}
                  onClick={() =>
                    currentNum < 7 && selectPortalTab((currentNum + 1) as PortalTabNumber)
                  }
                  title="Następne laboratorium"
                  aria-label="Następne laboratorium"
                  className={`p-1 transition-colors cursor-pointer ${
                    currentNum >= 7
                      ? 'opacity-35 cursor-not-allowed text-[#85868c]'
                      : 'hover:bg-[#e8edf0] text-[#344b57]'
                  }`}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <span className="sm:hidden text-[11px] font-bold text-[#9a5508] shrink-0 whitespace-nowrap">
              {badge}
            </span>
            <h2 className="font-bold text-[#344b57] text-sm sm:text-base tracking-tight truncate">
              {title}
            </h2>
          </div>

          {/* Right Toolbar: Clearly Separated into (1) Guided Learning & Theory and (2) Simulation Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 ml-auto flex-wrap">
            {/* Group 1: Guided Learning & Theory */}
            {linkedModule && (
              <button
                type="button"
                onClick={handleToggleTutorial}
                className={`flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg font-bold text-xs border transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef9421] ${
                  isTutorialActiveHere
                    ? 'bg-[#1f2d35] text-[#fde9cb] border-[#ef9421] shadow-2xs'
                    : 'bg-[#ef9421] hover:bg-[#e28b1f] text-[#1f2d35] border-[#d97e0e] shadow-2xs'
                }`}
                title="Uruchom interaktywny samouczek krok po kroku na konkretnym przykładzie"
              >
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>{isTutorialActiveHere ? 'Samouczek (aktywny)' : 'Samouczek'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenGuide}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[38px] rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef9421]"
              title="Otwórz przewodnik teoretyczny do tego symulatora"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#e28b1f]" />
              <span className="hidden sm:inline">{guideLabel}</span>
              <span className="sm:hidden">Teoria</span>
            </button>

            {linkedModule && (
              <button
                type="button"
                onClick={() => openKonspektChapter(linkedModule.slug)}
                className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg bg-[#ecf7f4] hover:bg-[#d9f0ea] text-[#1f5e54] border border-[#84c5ba] font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7b6f]"
                title={linkedModule.fullTitle}
              >
                <GraduationCap className="w-3.5 h-3.5 text-[#2a7b6f]" />
                <span>Konspekt: {linkedModule.shortLabel}</span>
              </button>
            )}

            <span
              className="hidden sm:inline-block h-5 w-px bg-[#dfe5e8] mx-0.5"
              aria-hidden="true"
            />

            {/* Group 2: Simulation Presets & Reset */}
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
                className="px-2.5 sm:px-3 py-1.5 min-h-[38px] text-xs font-semibold rounded-lg bg-[#f4f6f7] hover:bg-[#e8edf0] border border-[#cfd8dd] text-[#344b57] focus:outline-none focus:ring-2 focus:ring-[#ef9421] cursor-pointer max-w-[155px] sm:max-w-[205px] truncate transition-colors"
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

            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg text-[#344b57] hover:text-[#253640] bg-[#f4f6f7] hover:bg-[#e8edf0] border border-[#cfd8dd] transition-colors cursor-pointer text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef9421]"
              title="Przywróć domyślne parametry symulatora"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#5a6c77]" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Mobile View Toggle Strip (Only on mobile / tablet < lg) */}
        <div className="lg:hidden mt-2.5 pt-2 border-t border-[#e2e7ea] space-y-2">
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#f4f6f7] border border-[#dfe5e8] rounded-lg">
            <button
              type="button"
              onClick={() => onToggleMobileView('chart')}
              className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer min-h-[42px] ${
                mobileViewMode === 'chart'
                  ? 'bg-[#344b57] text-white shadow-2xs'
                  : 'text-[#5a6c77] hover:text-[#344b57]'
              }`}
            >
              <BarChart2 className={`w-4 h-4 ${mobileViewMode === 'chart' ? 'text-[#ef9421]' : ''}`} />
              <span>{chartLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleMobileView('controls')}
              className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer min-h-[42px] ${
                mobileViewMode === 'controls'
                  ? 'bg-[#344b57] text-white shadow-2xs'
                  : 'text-[#5a6c77] hover:text-[#344b57]'
              }`}
            >
              <Sliders className={`w-4 h-4 ${mobileViewMode === 'controls' ? 'text-[#ef9421]' : ''}`} />
              <span>{controlsLabel}</span>
            </button>
          </div>
          {linkedModule && (
            <button
              type="button"
              onClick={() => openKonspektChapter(linkedModule.slug)}
              className="xl:hidden w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#ecf7f4] text-[#1f5e54] border border-[#84c5ba] text-xs font-semibold"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Przejdź do teorii w konspekcie ({linkedModule.shortLabel})</span>
            </button>
          )}
        </div>

        {/* Live Step-by-Step Interactive Tutorial Banner (when active for this Laboratory) */}
        <LabTutorialHud
          badge={badge}
          onSelectPreset={onSelectPreset}
          konspektSlug={linkedModule?.slug}
        />
      </div>
    </div>
  );
};

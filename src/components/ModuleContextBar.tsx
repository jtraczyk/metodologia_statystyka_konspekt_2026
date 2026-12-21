/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, RotateCcw, Sliders, BarChart2, GraduationCap } from 'lucide-react';
import { usePortalNavigation } from '../context/PortalNavigationContext';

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

const LAB_TO_KONSPEKT_MAP: Record<string, { slug: string; shortLabel: string; fullTitle: string }> = {
  'Laboratorium 1': {
    slug: '04-statystyka-opisowa-i-wizualizacja',
    shortLabel: 'Moduł 04',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 04 (Statystyka opisowa i wizualizacja)',
  },
  'Laboratorium 2': {
    slug: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci',
    shortLabel: 'Moduł 05',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 05 (Centralne twierdzenie graniczne i SE)',
  },
  'Laboratorium 3': {
    slug: '04-statystyka-opisowa-i-wizualizacja',
    shortLabel: 'Moduł 04',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 04 (Rozkłady zmiennych i wykres Q–Q)',
  },
  'Laboratorium 4': {
    slug: '05-rozklad-z-proby-ctg-i-przedzialy-ufnosci',
    shortLabel: 'Moduł 05',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 05 (Przedziały ufności i wartość p)',
  },
  'Laboratorium 5': {
    slug: '08-porownywanie-grup-test-t',
    shortLabel: 'Moduł 08 / 11',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 08 (Test t Studenta i moc statystyczna)',
  },
  'Laboratorium 6': {
    slug: '09-korelacja-i-wspolzmiennosc',
    shortLabel: 'Moduł 09',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 09 (Korelacja i współzmienność)',
  },
  'Laboratorium 7': {
    slug: '10-regresja-liniowa-i-diagnostyka',
    shortLabel: 'Moduł 10',
    fullTitle: 'Wróć do teorii w konspekcie: Moduł 10 (Regresja liniowa i diagnostyka)',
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
  const { openKonspektChapter } = usePortalNavigation();
  const linkedModule = LAB_TO_KONSPEKT_MAP[badge];

  return (
    <div className="bg-white border-b border-[#dfe5e8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Module Title & Context Label */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-[11px] font-bold text-[#9a5508] shrink-0 whitespace-nowrap">
              {badge}
            </span>
            <span className="text-[#cfd8dd]" aria-hidden="true">·</span>
            <h2 className="font-bold text-[#344b57] text-sm sm:text-base tracking-tight truncate">
              {title}
            </h2>
          </div>

          {/* Action Toolbar (Scenarios, Konspekt Link, Guide, Reset) */}
          <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
            {/* Presets / Scenarios Dropdown */}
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
                className="px-3 py-1.5 min-h-[38px] text-xs font-semibold rounded-lg bg-[#f4f6f7] hover:bg-[#e8edf0] border border-[#cfd8dd] text-[#344b57] focus:outline-none focus:ring-2 focus:ring-[#ef9421] cursor-pointer max-w-[165px] sm:max-w-[230px] truncate transition-colors"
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

            {/* Direct Back-Link to Corresponding Konspekt Chapter */}
            {linkedModule && (
              <button
                type="button"
                onClick={() => openKonspektChapter(linkedModule.slug)}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg bg-[#ecf7f4] hover:bg-[#d9f0ea] text-[#1f5e54] border border-[#84c5ba] font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7b6f]"
                title={linkedModule.fullTitle}
              >
                <GraduationCap className="w-3.5 h-3.5 text-[#2a7b6f]" />
                <span>Konspekt: {linkedModule.shortLabel}</span>
              </button>
            )}

            {/* Guide Button */}
            <button
              type="button"
              onClick={onOpenGuide}
              className="flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef9421]"
              title="Otwórz przewodnik dydaktyczny do symulatora"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#e28b1f]" />
              <span className="hidden sm:inline">{guideLabel}</span>
              <span className="sm:hidden">Teoria</span>
            </button>

            {/* Reset Button */}
            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-lg text-[#344b57] hover:text-[#253640] bg-[#f4f6f7] hover:bg-[#e8edf0] border border-[#cfd8dd] transition-colors cursor-pointer text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef9421]"
              title="Przywróć domyślne parametry"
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
              className="md:hidden w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#ecf7f4] text-[#1f5e54] border border-[#84c5ba] text-xs font-semibold"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Przejdź do teorii w konspekcie ({linkedModule.shortLabel})</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

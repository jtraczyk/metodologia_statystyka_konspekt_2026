/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import {
  BookOpen,
  FlaskConical,
  ClipboardList,
  Database,
  BookMarked,
  BarChart2,
  Activity,
  LineChart,
  GitCommit,
  Scale,
  GitCompare,
  Box,
  LucideIcon,
} from 'lucide-react';
import { AppTab, PortalTabNumber } from '../types/appTab';

export type PrimaryPortalSection = 'konspekt' | 'labs' | 'practice' | 'datasets';

interface TabBarProps {
  tabs: AppTab[];
  activeSection: PrimaryPortalSection;
  activeTabNumber: PortalTabNumber;
  lastLabNumber: PortalTabNumber;
  onSelectKonspekt: () => void;
  onSelectLabs: (labNum?: PortalTabNumber) => void;
  onSelectPractice: () => void;
  onSelectDatasets: () => void;
  onOpenGlossary: () => void;
}

const labIconMap: Record<string, LucideIcon> = {
  BarChart2,
  Activity,
  LineChart,
  GitCommit,
  Scale,
  GitCompare,
  Box,
};

export const TabBar: React.FC<TabBarProps> = ({
  tabs,
  activeSection,
  activeTabNumber,
  lastLabNumber,
  onSelectKonspekt,
  onSelectLabs,
  onSelectPractice,
  onSelectDatasets,
  onOpenGlossary,
}) => {
  const activeLabBtnRef = useRef<HTMLButtonElement | null>(null);
  const labTabs = tabs.filter((t) => t.tabNumber >= 1);

  useEffect(() => {
    if (activeSection === 'labs' && activeLabBtnRef.current && window.innerWidth < 1024) {
      activeLabBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeSection, activeTabNumber]);

  const primaryItems: {
    id: string;
    label: string;
    mobileLabel: string;
    subtitle: string;
    icon: LucideIcon;
    isActive: boolean;
    onClick: () => void;
    accent?: 'glossary';
  }[] = [
    {
      id: 'konspekt',
      label: 'Konspekt kursu',
      mobileLabel: 'Konspekt',
      subtitle: '12 modułów i samouczki',
      icon: BookOpen,
      isActive: activeSection === 'konspekt',
      onClick: onSelectKonspekt,
    },
    {
      id: 'labs',
      label: 'Laboratoria (1–7)',
      mobileLabel: 'Laboratoria',
      subtitle: '7 symulatorów interaktywnych',
      icon: FlaskConical,
      isActive: activeSection === 'labs',
      onClick: () => onSelectLabs(activeTabNumber >= 1 ? activeTabNumber : lastLabNumber),
    },
    {
      id: 'practice',
      label: 'Ćwiczenia i APA 7',
      mobileLabel: 'Ćwiczenia i APA',
      subtitle: 'Zadania i wzorce raportów',
      icon: ClipboardList,
      isActive: activeSection === 'practice',
      onClick: onSelectPractice,
    },
    {
      id: 'datasets',
      label: 'Zbiory danych CSV',
      mobileLabel: 'Dane CSV',
      subtitle: '4 zbiory do jamovi i R',
      icon: Database,
      isActive: activeSection === 'datasets',
      onClick: onSelectDatasets,
    },
    {
      id: 'glossary',
      label: 'Słownik PL–EN',
      mobileLabel: 'Słownik',
      subtitle: '80 pojęć · skrót Alt + S',
      icon: BookMarked,
      isActive: false,
      onClick: onOpenGlossary,
      accent: 'glossary',
    },
  ];

  return (
    <nav aria-label="Główna nawigacja obszarów kursu" className="bg-white border-t border-[#e2e7ea]">
      {/* Row 1: 5 Primary Course Areas */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex md:grid md:grid-cols-5 overflow-x-auto no-scrollbar gap-1.5 sm:gap-2 py-1.5 sm:py-2">
          {primaryItems.map((item) => {
            const Icon = item.icon;
            const isGlossary = item.accent === 'glossary';

            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`shrink-0 md:shrink flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all border min-h-[42px] cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef9421] ${
                  item.isActive
                    ? 'bg-[#344b57] text-white border-[#253640] shadow-xs ring-1 ring-[#ef9421]/60'
                    : isGlossary
                      ? 'bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border-[#f4cc92]'
                      : 'bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#344b57] border-[#cfd8dd]'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    item.isActive
                      ? 'bg-[#ef9421] text-white'
                      : isGlossary
                        ? 'bg-[#ef9421]/20 text-[#9a5508]'
                        : 'bg-white text-[#5a6c77] border border-[#dfe5e8]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <div className="min-w-0 flex-1">
                  <div
                    className={`text-xs leading-tight whitespace-nowrap md:truncate ${
                      item.isActive
                        ? 'font-bold text-white'
                        : isGlossary
                          ? 'font-bold text-[#9a5508]'
                          : 'font-bold text-[#1f2d35]'
                    }`}
                  >
                    <span className="hidden sm:inline">{item.label}</span>
                    <span className="sm:hidden">{item.mobileLabel}</span>
                  </div>
                  <div
                    className={`hidden xl:block text-[10px] truncate mt-0.5 ${
                      item.isActive
                        ? 'text-slate-200'
                        : isGlossary
                          ? 'text-[#b5660c]'
                          : 'text-[#6d7b83]'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2 (Contextual): Secondary Selector of Laboratories 1..7 — visible ONLY inside Laboratories */}
      {activeSection === 'labs' && (
        <div className="bg-[#f4f6f7] border-t border-[#dfe5e8]">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex lg:grid lg:grid-cols-7 overflow-x-auto no-scrollbar gap-1.5 py-1.5">
              {labTabs.map((lab) => {
                const isSelected = lab.tabNumber === activeTabNumber;
                const LabIcon = labIconMap[lab.iconName] || BarChart2;

                return (
                  <button
                    key={lab.id}
                    ref={isSelected ? activeLabBtnRef : undefined}
                    type="button"
                    onClick={() => onSelectLabs(lab.tabNumber)}
                    title={`${lab.badge}: ${lab.title} — ${lab.subtitle}`}
                    className={`shrink-0 lg:shrink flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-all border min-h-[36px] cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#1f2d35] border-[#ef9421] shadow-2xs ring-1 ring-[#ef9421]/40 font-bold'
                        : 'bg-white/60 hover:bg-white text-[#5a6c77] hover:text-[#1f2d35] border-[#cfd8dd] font-semibold'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                        isSelected
                          ? 'bg-[#ef9421] text-white'
                          : 'bg-[#e8edf0] text-[#344b57]'
                      }`}
                    >
                      {lab.tabNumber}
                    </span>
                    <LabIcon
                      className={`w-3.5 h-3.5 shrink-0 hidden sm:block ${
                        isSelected ? 'text-[#9a5508]' : 'text-[#6d7b83]'
                      }`}
                    />
                    <span className="text-[11px] whitespace-nowrap lg:truncate">
                      {lab.shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

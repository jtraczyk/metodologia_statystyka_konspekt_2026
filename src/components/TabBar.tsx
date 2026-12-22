/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { AppTab, PortalTabNumber } from '../types/appTab';

export type PrimaryPortalSection = 'home' | 'konspekt' | 'labs' | 'materials';

interface TabBarProps {
  tabs: AppTab[];
  activeSection: PrimaryPortalSection;
  activeTabNumber: PortalTabNumber;
  onSelectLabs: (labNum: PortalTabNumber) => void;
}

export const LabSubBar: React.FC<TabBarProps> = ({
  tabs,
  activeSection,
  activeTabNumber,
  onSelectLabs,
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

  if (activeSection !== 'labs') return null;

  return (
    <div
      aria-label="Wybór laboratorium symulacyjnego"
      className="bg-[#f8fafb] border-t border-[#e5eaed]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex lg:grid lg:grid-cols-7 overflow-x-auto no-scrollbar gap-1.5 py-2">
          {labTabs.map((lab) => {
            const isSelected = lab.tabNumber === activeTabNumber;
            return (
              <button
                key={lab.id}
                ref={isSelected ? activeLabBtnRef : undefined}
                type="button"
                onClick={() => onSelectLabs(lab.tabNumber)}
                title={`${lab.badge}: ${lab.title}`}
                className={`shrink-0 lg:shrink flex items-center gap-2 px-3 py-1.5 rounded-lg text-left transition-colors border text-xs cursor-pointer ${
                  isSelected
                    ? 'bg-[#253640] text-white border-[#253640] font-semibold'
                    : 'bg-white hover:bg-[#eef2f5] text-[#344b57] border-[#d6dfe4] font-medium'
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-bold shrink-0 ${
                    isSelected ? 'text-[#f4cc92]' : 'text-[#6d7b83]'
                  }`}
                >
                  {lab.tabNumber}.
                </span>
                <span className="whitespace-nowrap lg:truncate">{lab.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import {
  BookOpen,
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

interface TabBarProps {
  tabs: AppTab[];
  activeTabNumber: PortalTabNumber;
  onSelectTab: (tabNumber: PortalTabNumber) => void;
}

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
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
  activeTabNumber,
  onSelectTab,
}) => {
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  // Keep active tab centered inside horizontal scroll strip on phones/tablets
  useEffect(() => {
    if (activeBtnRef.current && window.innerWidth < 1024) {
      activeBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeTabNumber]);

  return (
    <nav aria-label="Główna nawigacja modułów portalu" className="bg-white border-t border-[#e2e7ea]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Single horizontal scrollable row on mobile/tablet (< lg) to preserve screen height; 8-col grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-8 overflow-x-auto no-scrollbar snap-x gap-1.5 py-1.5 sm:py-2">
          {tabs.map((tab) => {
            const isActive = tab.tabNumber === activeTabNumber;
            const Icon = iconMap[tab.iconName] || BarChart2;
            const isTextbook = tab.tabNumber === 0;

            return (
              <button
                key={tab.id}
                ref={isActive ? activeBtnRef : undefined}
                type="button"
                onClick={() => onSelectTab(tab.tabNumber)}
                title={`${tab.badge}: ${tab.title} — ${tab.subtitle}`}
                className={`snap-start shrink-0 lg:shrink relative flex items-center gap-2 px-2.5 py-1.5 sm:py-2 rounded-xl text-left transition-colors border min-h-[40px] sm:min-h-[44px] cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef9421] ${
                  isActive
                    ? 'bg-[#344b57] text-white border-[#253640] shadow-xs ring-1 ring-[#ef9421]/60'
                    : isTextbook
                      ? 'bg-[#fef5e7] text-[#9a5508] border-[#f4cc92] hover:bg-[#fde9cb]'
                      : 'bg-[#f4f6f7] text-[#344b57] border-[#cfd8dd] hover:bg-[#e8edf0]'
                }`}
              >
                {/* Badge */}
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-mono font-bold tabular-nums shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#ef9421] text-white'
                      : isTextbook
                        ? 'bg-[#ef9421]/20 text-[#9a5508] border border-[#f4cc92]'
                        : 'bg-white text-[#5a6c77] border border-[#dfe5e8]'
                  }`}
                >
                  {isTextbook ? 'K' : tab.tabNumber}
                </div>

                {/* Tab Title */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive
                          ? 'text-[#f4cc92]'
                          : isTextbook
                            ? 'text-[#e28b1f]'
                            : 'text-[#6d7b83]'
                      }`}
                    />
                    <span
                      className={`text-xs whitespace-nowrap lg:truncate ${
                        isActive
                          ? 'font-bold text-white'
                          : isTextbook
                            ? 'font-bold text-[#9a5508]'
                            : 'font-semibold text-[#344b57]'
                      }`}
                    >
                      {tab.shortName}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

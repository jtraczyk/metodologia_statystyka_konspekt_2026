/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookMarked } from 'lucide-react';
import { APPS_DATA } from './data/defaultTabs';
import { PortalTabNumber } from './types/appTab';
import { TabBar } from './components/TabBar';
import { CourseMaterialsReader } from './components/CourseMaterialsReader';
import { GlossaryModal } from './components/GlossaryModal';
import Lab01 from './laboratoria/01-statystyki-opisowe/App';
import Lab02 from './laboratoria/02-centralne-twierdzenie-graniczne/App';
import Lab03 from './laboratoria/03-rozklady-zmiennych/App';
import Lab04 from './laboratoria/04-przedzialy-ufnosci/App';
import Lab05 from './laboratoria/05-porownanie-dwoch-srednich/App';
import Lab06 from './laboratoria/06-korelacja/App';
import Lab07 from './laboratoria/07-regresja-liniowa/App';

export default function App() {
  const [activeTabNumber, setActiveTabNumber] = useState<PortalTabNumber>(0);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#f7f7f7] flex flex-col font-sans text-[#344b57] selection:bg-[#ef9421] selection:text-white">
      {/* Top Header Bar with CRIDM Amber Accent Stripe */}
      <header className="bg-white border-t-2 border-t-[#ef9421] border-b border-[#dfe5e8] sticky top-0 z-40 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-13">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setActiveTabNumber(0)}
                className="flex items-center justify-center shrink-0 cursor-pointer"
                title="Przejdź do konspektu kursu"
              >
                <img
                  src="./zasoby/obrazy/logo-cridm.png"
                  alt="Logo CRIDM"
                  className="h-8 w-auto object-contain"
                />
              </button>
              <div className="flex flex-wrap items-baseline gap-x-2.5 min-w-0">
                <h1 className="font-bold text-[#344b57] text-sm sm:text-base tracking-tight truncate">
                  Metodologia badań psychologicznych i statystyka
                </h1>
                <span className="text-xs text-[#6d7b83] font-medium hidden md:inline whitespace-nowrap">
                  dr hab. Jakub Traczyk, prof. USWPS · Uniwersytet SWPS
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsGlossaryOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-xs font-semibold transition-colors cursor-pointer"
                title="Otwórz podręczny słownik terminologiczny PL–EN"
              >
                <BookMarked className="w-3.5 h-3.5 text-[#e28b1f]" />
                <span>Słownik PL–EN</span>
              </button>
            </div>
          </div>
        </div>

        {/* Unified Navigation Bar: Konspekt (K) + 7 Laboratories (1..7) */}
        <TabBar
          tabs={APPS_DATA}
          activeTabNumber={activeTabNumber}
          onSelectTab={(num) => setActiveTabNumber(num)}
        />
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        {activeTabNumber === 0 && (
          <CourseMaterialsReader
            onSelectTab={(num) => setActiveTabNumber(num)}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
          />
        )}
        {activeTabNumber === 1 && <Lab01 />}
        {activeTabNumber === 2 && <Lab02 />}
        {activeTabNumber === 3 && <Lab03 />}
        {activeTabNumber === 4 && <Lab04 />}
        {activeTabNumber === 5 && <Lab05 />}
        {activeTabNumber === 6 && <Lab06 />}
        {activeTabNumber === 7 && <Lab07 />}
      </main>

      {/* CRIDM Academic Footer */}
      <footer className="bg-white border-t border-[#dfe5e8] py-3 text-xs text-[#6d7b83] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-center sm:text-left">
            <span>
              <strong className="font-semibold text-[#344b57]">
                Metodologia badań psychologicznych i statystyka
              </strong>{' '}
              · Uniwersytet SWPS · dr hab. Jakub Traczyk, prof. USWPS
            </span>
            <span className="hidden sm:inline text-[#cfd8dd]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#85868c]">Edycja zunifikowana 2026/2027</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsGlossaryOpen(true)}
              className="text-[#344b57] hover:text-[#e28b1f] font-semibold hover:underline cursor-pointer"
            >
              Słownik pojęć
            </button>
            <span className="text-[#cfd8dd]" aria-hidden="true">
              ·
            </span>
            <a
              href="https://cridm.edu.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#344b57] hover:text-[#e28b1f] transition-colors group"
              title="Centrum Badań nad Wspieraniem Podejmowania Decyzji (CRIDM)"
            >
              <img
                src="./zasoby/obrazy/logo-cridm.png"
                alt="Logo CRIDM"
                className="h-6 w-auto object-contain opacity-95 group-hover:opacity-100 transition-opacity"
                loading="lazy"
              />
              <span className="font-semibold group-hover:underline">www.cridm.edu.pl</span>
            </a>
          </div>
        </div>
      </footer>

      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />
    </div>
  );
}

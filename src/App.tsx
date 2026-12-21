/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Download, Github } from 'lucide-react';
import { APPS_DATA } from './data/defaultTabs';
import { COURSE_CHAPTERS } from './data/courseChapters';
import { PortalTabNumber } from './types/appTab';
import {
  PortalNavigationContext,
  ActiveLabTutorialState,
} from './context/PortalNavigationContext';
import { TabBar, PrimaryPortalSection } from './components/TabBar';
import { CourseMaterialsReader, ReaderSubView } from './components/CourseMaterialsReader';
import { GlossaryModal } from './components/GlossaryModal';
import Lab01 from './laboratoria/01-statystyki-opisowe/App';
import Lab02 from './laboratoria/02-centralne-twierdzenie-graniczne/App';
import Lab03 from './laboratoria/03-rozklady-zmiennych/App';
import Lab04 from './laboratoria/04-przedzialy-ufnosci/App';
import Lab05 from './laboratoria/05-porownanie-dwoch-srednich/App';
import Lab06 from './laboratoria/06-korelacja/App';
import Lab07 from './laboratoria/07-regresja-liniowa/App';

const LAST_MODULE_STORAGE_KEY = 'ms2026_last_core_module_v1';

interface ParsedRouteState {
  tab: PortalTabNumber;
  slug: string;
  subView: ReaderSubView;
  datasetFile: string | null;
}

function parseLocationHash(hashStr: string): ParsedRouteState {
  const raw = hashStr.replace(/^#\/?/, '').trim();

  // #lab-1 .. #lab-7
  const labMatch = raw.match(/^lab-([1-7])$/i);
  if (labMatch) {
    return {
      tab: Number(labMatch[1]) as PortalTabNumber,
      slug: 'index',
      subView: 'chapter',
      datasetFile: null,
    };
  }

  // #dane or #dane/<filename.csv>
  if (raw === 'dane' || raw.startsWith('dane/')) {
    const filePart = raw.slice(5).trim() || null;
    return {
      tab: 0,
      slug: 'index',
      subView: 'datasets',
      datasetFile: filePart,
    };
  }

  // #konspekt/<slug> or #<slug>
  const slugCandidate = raw.startsWith('konspekt/') ? raw.slice('konspekt/'.length) : raw;
  if (slugCandidate && COURSE_CHAPTERS.some((c) => c.slug === slugCandidate)) {
    return {
      tab: 0,
      slug: slugCandidate,
      subView: 'chapter',
      datasetFile: null,
    };
  }

  return {
    tab: 0,
    slug: 'index',
    subView: 'chapter',
    datasetFile: null,
  };
}

export default function App() {
  const initialRoute = useMemo(() => parseLocationHash(window.location.hash), []);

  const [activeTabNumber, setActiveTabNumber] = useState<PortalTabNumber>(initialRoute.tab);
  const [activeChapterSlug, setActiveChapterSlug] = useState<string>(initialRoute.slug);
  const [readerSubView, setReaderSubView] = useState<ReaderSubView>(initialRoute.subView);
  const [highlightedDatasetFile, setHighlightedDatasetFile] = useState<string | null>(
    initialRoute.datasetFile
  );

  const [lastLabNumber, setLastLabNumber] = useState<PortalTabNumber>(
    initialRoute.tab >= 1 ? initialRoute.tab : 1
  );
  const [lastCoreModuleSlug, setLastCoreModuleSlug] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(LAST_MODULE_STORAGE_KEY);
      if (saved && COURSE_CHAPTERS.some((c) => c.slug === saved && c.category === 'module')) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'index';
  });
  const [lastPracticeSlug, setLastPracticeSlug] = useState<string>(() => {
    const ch = COURSE_CHAPTERS.find((c) => c.slug === initialRoute.slug);
    return ch && ch.category !== 'module' ? ch.slug : 'apa7-sciagawka';
  });

  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [glossaryInitialQuery, setGlossaryInitialQuery] = useState<string>('');
  const [activeTutorial, setActiveTutorial] = useState<ActiveLabTutorialState | null>(null);

  // Persist last visited core module (01..12) so Welcome Dashboard can resume study
  useEffect(() => {
    const ch = COURSE_CHAPTERS.find((c) => c.slug === activeChapterSlug);
    if (!ch) return;
    if (ch.category === 'module') {
      if (ch.number >= 1) {
        setLastCoreModuleSlug(ch.slug);
        try {
          window.localStorage.setItem(LAST_MODULE_STORAGE_KEY, ch.slug);
        } catch {
          // ignore storage errors
        }
      }
    } else {
      setLastPracticeSlug(ch.slug);
    }
  }, [activeChapterSlug]);

  // Sync browser Back / Forward hash changes
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseLocationHash(window.location.hash);
      setActiveTabNumber(parsed.tab);
      if (parsed.tab >= 1) {
        setLastLabNumber(parsed.tab);
      }
      setReaderSubView(parsed.subView);
      if (parsed.tab === 0 && parsed.subView === 'chapter') {
        setActiveChapterSlug(parsed.slug);
      }
      setHighlightedDatasetFile(parsed.datasetFile);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global keyboard shortcut: Alt + S toggles Glossary PL–EN
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 's' || e.key === 'S' || e.key === 'ś' || e.key === 'Ś')) {
        e.preventDefault();
        setIsGlossaryOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateUrlHash = useCallback((newHash: string) => {
    if (window.location.hash !== newHash) {
      window.history.pushState(null, '', newHash);
    }
  }, []);

  const handleSelectTab = useCallback(
    (num: PortalTabNumber) => {
      setActiveTabNumber(num);
      if (num === 0) {
        if (readerSubView === 'datasets') {
          updateUrlHash(highlightedDatasetFile ? `#dane/${highlightedDatasetFile}` : '#dane');
        } else {
          updateUrlHash(`#konspekt/${activeChapterSlug}`);
        }
      } else {
        setLastLabNumber(num);
        updateUrlHash(`#lab-${num}`);
      }
    },
    [activeChapterSlug, highlightedDatasetFile, readerSubView, updateUrlHash]
  );

  const handleOpenKonspektChapter = useCallback(
    (slug: string) => {
      setActiveTabNumber(0);
      setReaderSubView('chapter');
      setHighlightedDatasetFile(null);
      setActiveChapterSlug(slug);
      updateUrlHash(`#konspekt/${slug}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateUrlHash]
  );

  const handleOpenDatasets = useCallback(
    (datasetFile: string | null) => {
      setActiveTabNumber(0);
      setReaderSubView('datasets');
      setHighlightedDatasetFile(datasetFile);
      updateUrlHash(datasetFile ? `#dane/${datasetFile}` : '#dane');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateUrlHash]
  );

  const handleOpenGlossary = useCallback((initialQuery = '') => {
    setGlossaryInitialQuery(initialQuery);
    setIsGlossaryOpen(true);
  }, []);

  const handleLaunchLabTutorial = useCallback(
    (tab: PortalTabNumber, tutorialId: string, stepIndex = 0) => {
      setActiveTutorial({ tutorialId, stepIndex });
      setActiveTabNumber(tab);
      if (tab >= 1) setLastLabNumber(tab);
      updateUrlHash(`#lab-${tab}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateUrlHash]
  );

  const handleSetTutorialStep = useCallback((stepIndex: number) => {
    setActiveTutorial((prev) => (prev ? { ...prev, stepIndex } : null));
  }, []);

  const handleCloseTutorial = useCallback(() => {
    setActiveTutorial(null);
  }, []);

  const activeChapterObj = useMemo(
    () => COURSE_CHAPTERS.find((c) => c.slug === activeChapterSlug) || COURSE_CHAPTERS[0],
    [activeChapterSlug]
  );

  const activePrimarySection: PrimaryPortalSection = useMemo(() => {
    if (activeTabNumber >= 1) return 'labs';
    if (readerSubView === 'datasets') return 'datasets';
    return activeChapterObj.category === 'module' ? 'konspekt' : 'practice';
  }, [activeTabNumber, readerSubView, activeChapterObj.category]);

  const handleNavKonspekt = useCallback(() => {
    // If user is outside Konspekt, return to current/last core module; if already reading a module, go to Course Map ('index')
    if (activePrimarySection !== 'konspekt') {
      const target =
        activeChapterObj.category === 'module' ? activeChapterObj.slug : lastCoreModuleSlug;
      handleOpenKonspektChapter(target);
    } else {
      handleOpenKonspektChapter('index');
    }
  }, [activePrimarySection, activeChapterObj, lastCoreModuleSlug, handleOpenKonspektChapter]);

  const handleNavLabs = useCallback(
    (labNum?: PortalTabNumber) => {
      const targetLab = labNum && labNum >= 1 ? labNum : lastLabNumber;
      handleSelectTab(targetLab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lastLabNumber, handleSelectTab]
  );

  const handleNavPractice = useCallback(() => {
    const targetSlug =
      activeChapterObj.category !== 'module' ? activeChapterObj.slug : lastPracticeSlug;
    handleOpenKonspektChapter(targetSlug);
  }, [activeChapterObj, lastPracticeSlug, handleOpenKonspektChapter]);

  const navContextValue = useMemo(
    () => ({
      openKonspektChapter: handleOpenKonspektChapter,
      openGlossary: handleOpenGlossary,
      selectPortalTab: handleSelectTab,
      activeTutorial,
      launchLabTutorial: handleLaunchLabTutorial,
      setTutorialStep: handleSetTutorialStep,
      closeTutorial: handleCloseTutorial,
    }),
    [
      handleOpenKonspektChapter,
      handleOpenGlossary,
      handleSelectTab,
      activeTutorial,
      handleLaunchLabTutorial,
      handleSetTutorialStep,
      handleCloseTutorial,
    ]
  );

  return (
    <PortalNavigationContext.Provider value={navContextValue}>
      <div className="min-h-screen bg-[#f7f7f7] flex flex-col font-sans text-[#344b57] selection:bg-[#ef9421] selection:text-white">
        {/* Top Header Bar with CRIDM Amber Accent Stripe */}
        <header className="bg-white border-t-2 border-t-[#ef9421] border-b border-[#dfe5e8] sticky top-0 z-40 shadow-2xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-3 h-12 sm:h-13">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => handleOpenKonspektChapter('index')}
                  className="flex items-center justify-center shrink-0 cursor-pointer"
                  title="Przejdź do mapy kursu i strony startowej"
                >
                  <img
                    src="./zasoby/obrazy/logo-cridm.png"
                    alt="Logo CRIDM"
                    className="h-7 sm:h-8 w-auto object-contain"
                  />
                </button>
                <div className="flex flex-wrap items-baseline gap-x-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => handleOpenKonspektChapter('index')}
                    className="font-bold text-[#344b57] hover:text-[#1f2d35] text-sm sm:text-base tracking-tight truncate cursor-pointer text-left"
                  >
                    Metodologia badań psychologicznych i statystyka
                  </button>
                  <span className="text-xs text-[#6d7b83] font-medium hidden lg:inline whitespace-nowrap">
                    dr hab. Jakub Traczyk, prof. USWPS · Uniwersytet SWPS
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="./zasoby/konspekt-kursu-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#f4f6f7] hover:bg-[#e8edf0] text-[#344b57] border border-[#cfd8dd] text-xs font-semibold transition-colors cursor-pointer"
                  title="Pobierz pełną wersję konspektu w formacie PDF"
                >
                  <Download className="w-3.5 h-3.5 text-[#5a6c77]" />
                  <span className="hidden sm:inline">Konspekt PDF</span>
                  <span className="sm:hidden">PDF</span>
                </a>

                <a
                  href="https://github.com/jtraczyk/metodologia_statystyka_2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#f4f6f7] text-[#344b57] border border-[#cfd8dd] text-xs font-semibold transition-colors cursor-pointer"
                  title="Otwórz repozytorium materiałów na platformie GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Simplified 5-Area Navigation + Contextual Lab Selector */}
          <TabBar
            tabs={APPS_DATA}
            activeSection={activePrimarySection}
            activeTabNumber={activeTabNumber}
            lastLabNumber={lastLabNumber}
            onSelectKonspekt={handleNavKonspekt}
            onSelectLabs={handleNavLabs}
            onSelectPractice={handleNavPractice}
            onSelectDatasets={() => handleOpenDatasets(null)}
            onOpenGlossary={() => handleOpenGlossary('')}
          />
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full">
          {activeTabNumber === 0 && (
            <CourseMaterialsReader
              activeSlug={activeChapterSlug}
              subView={readerSubView}
              highlightedDatasetFile={highlightedDatasetFile}
              lastCoreModuleSlug={lastCoreModuleSlug}
              onChangeSlug={handleOpenKonspektChapter}
              onOpenDatasets={handleOpenDatasets}
              onSelectTab={handleSelectTab}
              onOpenGlossary={handleOpenGlossary}
              onLaunchLabTutorial={handleLaunchLabTutorial}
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
                onClick={() => handleOpenKonspektChapter('apa7-sciagawka')}
                className="text-[#344b57] hover:text-[#e28b1f] font-semibold hover:underline cursor-pointer"
              >
                Kompendium APA 7
              </button>
              <span className="text-[#cfd8dd]" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => handleOpenGlossary('')}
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
          initialQuery={glossaryInitialQuery}
          onClose={() => setIsGlossaryOpen(false)}
        />
      </div>
    </PortalNavigationContext.Provider>
  );
}

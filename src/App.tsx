/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { BookMarked } from 'lucide-react';
import { APPS_DATA } from './data/defaultTabs';
import { COURSE_CHAPTERS } from './data/courseChapters';
import { PortalTabNumber } from './types/appTab';
import {
  PortalNavigationContext,
  ActiveLabTutorialState,
} from './context/PortalNavigationContext';
import { LabSubBar, PrimaryPortalSection } from './components/TabBar';
import { CourseHomeView } from './components/CourseHomeView';
import { CourseMaterialsReader } from './components/CourseMaterialsReader';
import { MaterialsHubView, MaterialsSubTab } from './components/MaterialsHubView';
import { GlossaryModal } from './components/GlossaryModal';
import { assetUrl } from './utils/assetUrl';
import Lab01 from './laboratoria/01-statystyki-opisowe/App';
import Lab02 from './laboratoria/02-centralne-twierdzenie-graniczne/App';
import Lab03 from './laboratoria/03-rozklady-zmiennych/App';
import Lab04 from './laboratoria/04-przedzialy-ufnosci/App';
import Lab05 from './laboratoria/05-porownanie-dwoch-srednich/App';
import Lab06 from './laboratoria/06-korelacja/App';
import Lab07 from './laboratoria/07-regresja-liniowa/App';

const LAST_MODULE_STORAGE_KEY = 'ms2026_last_core_module_v1';
const COMPLETED_STORAGE_KEY = 'ms2026_completed_modules_v1';
const DEFAULT_MODULE_SLUG = '01-nauka-a-wiedza-potoczna';

interface ParsedRouteState {
  section: PrimaryPortalSection;
  tab: PortalTabNumber;
  moduleSlug: string;
  materialsSubTab: MaterialsSubTab;
  exerciseSlug: string;
  datasetFile: string | null;
}

function parseLocationHash(hashStr: string): ParsedRouteState {
  const raw = hashStr.replace(/^#\/?/, '').trim();

  if (!raw || raw === 'start' || raw === 'konspekt/index' || raw === 'index') {
    return {
      section: 'home',
      tab: 0,
      moduleSlug: DEFAULT_MODULE_SLUG,
      materialsSubTab: 'overview',
      exerciseSlug: 'cwiczenie-01',
      datasetFile: null,
    };
  }

  const labMatch = raw.match(/^lab-([1-7])$/i);
  if (labMatch) {
    return {
      section: 'labs',
      tab: Number(labMatch[1]) as PortalTabNumber,
      moduleSlug: DEFAULT_MODULE_SLUG,
      materialsSubTab: 'overview',
      exerciseSlug: 'cwiczenie-01',
      datasetFile: null,
    };
  }

  if (raw === 'materialy') {
    return {
      section: 'materials',
      tab: 0,
      moduleSlug: DEFAULT_MODULE_SLUG,
      materialsSubTab: 'overview',
      exerciseSlug: 'cwiczenie-01',
      datasetFile: null,
    };
  }

  if (raw === 'dane' || raw.startsWith('dane/')) {
    const filePart = raw.slice(5).trim() || null;
    return {
      section: 'materials',
      tab: 0,
      moduleSlug: DEFAULT_MODULE_SLUG,
      materialsSubTab: 'datasets',
      exerciseSlug: 'cwiczenie-01',
      datasetFile: filePart,
    };
  }

  const slugCandidate = raw.startsWith('konspekt/') ? raw.slice('konspekt/'.length) : raw;

  if (slugCandidate === 'apa7-sciagawka' || slugCandidate === 'apa7') {
    return {
      section: 'materials',
      tab: 0,
      moduleSlug: DEFAULT_MODULE_SLUG,
      materialsSubTab: 'apa7',
      exerciseSlug: 'cwiczenie-01',
      datasetFile: null,
    };
  }

  if (slugCandidate.startsWith('cwiczenie-')) {
    return {
      section: 'materials',
      tab: 0,
      moduleSlug: DEFAULT_MODULE_SLUG,
      materialsSubTab: 'exercises',
      exerciseSlug: slugCandidate,
      datasetFile: null,
    };
  }

  const matchedCore = COURSE_CHAPTERS.find(
    (c) => c.slug === slugCandidate && c.category === 'module' && c.number >= 1
  );
  if (matchedCore) {
    return {
      section: 'konspekt',
      tab: 0,
      moduleSlug: matchedCore.slug,
      materialsSubTab: 'overview',
      exerciseSlug: 'cwiczenie-01',
      datasetFile: null,
    };
  }

  return {
    section: 'home',
    tab: 0,
    moduleSlug: DEFAULT_MODULE_SLUG,
    materialsSubTab: 'overview',
    exerciseSlug: 'cwiczenie-01',
    datasetFile: null,
  };
}

export default function App() {
  const initialRoute = useMemo(() => parseLocationHash(window.location.hash), []);

  const [activeSection, setActiveSection] = useState<PrimaryPortalSection>(initialRoute.section);
  const [activeTabNumber, setActiveTabNumber] = useState<PortalTabNumber>(initialRoute.tab);
  const [lastLabNumber, setLastLabNumber] = useState<PortalTabNumber>(
    initialRoute.tab >= 1 ? initialRoute.tab : 1
  );

  const [lastCoreModuleSlug, setLastCoreModuleSlug] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(LAST_MODULE_STORAGE_KEY);
      if (
        saved &&
        COURSE_CHAPTERS.some((c) => c.slug === saved && c.category === 'module' && c.number >= 1)
      ) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_MODULE_SLUG;
  });

  const [activeModuleSlug, setActiveModuleSlug] = useState<string>(
    initialRoute.section === 'konspekt' ? initialRoute.moduleSlug : lastCoreModuleSlug
  );
  const [materialsSubTab, setMaterialsSubTab] = useState<MaterialsSubTab>(
    initialRoute.materialsSubTab
  );
  const [activeExerciseSlug, setActiveExerciseSlug] = useState<string>(initialRoute.exerciseSlug);
  const [highlightedDatasetFile, setHighlightedDatasetFile] = useState<string | null>(
    initialRoute.datasetFile
  );

  const [completedSlugs, setCompletedSlugs] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [glossaryInitialQuery, setGlossaryInitialQuery] = useState<string>('');
  const [activeTutorial, setActiveTutorial] = useState<ActiveLabTutorialState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedSlugs));
    } catch {
      // ignore storage errors
    }
  }, [completedSlugs]);

  const toggleCompleted = useCallback((slug: string) => {
    setCompletedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseLocationHash(window.location.hash);
      setActiveSection(parsed.section);
      setActiveTabNumber(parsed.tab);
      if (parsed.tab >= 1) setLastLabNumber(parsed.tab);
      if (parsed.section === 'konspekt') {
        setActiveModuleSlug(parsed.moduleSlug);
        setLastCoreModuleSlug(parsed.moduleSlug);
      }
      if (parsed.section === 'materials') {
        setMaterialsSubTab(parsed.materialsSubTab);
        setActiveExerciseSlug(parsed.exerciseSlug);
        setHighlightedDatasetFile(parsed.datasetFile);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global shortcut: Alt + S toggles Glossary PL-EN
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

  const handleGoHome = useCallback(() => {
    setActiveSection('home');
    setActiveTabNumber(0);
    updateUrlHash('#start');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [updateUrlHash]);

  const handleOpenKonspektChapter = useCallback(
    (slug: string) => {
      if (!slug || slug === 'index') {
        handleGoHome();
        return;
      }
      if (slug === 'apa7-sciagawka') {
        setActiveSection('materials');
        setActiveTabNumber(0);
        setMaterialsSubTab('apa7');
        updateUrlHash('#apa7');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (slug.startsWith('cwiczenie-')) {
        setActiveSection('materials');
        setActiveTabNumber(0);
        setMaterialsSubTab('exercises');
        setActiveExerciseSlug(slug);
        updateUrlHash(`#${slug}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setActiveSection('konspekt');
      setActiveTabNumber(0);
      setActiveModuleSlug(slug);
      setLastCoreModuleSlug(slug);
      try {
        window.localStorage.setItem(LAST_MODULE_STORAGE_KEY, slug);
      } catch {
        // ignore storage errors
      }
      updateUrlHash(`#konspekt/${slug}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [handleGoHome, updateUrlHash]
  );

  const handleSelectLab = useCallback(
    (num: PortalTabNumber) => {
      if (num === 0) {
        handleOpenKonspektChapter(lastCoreModuleSlug);
        return;
      }
      setActiveSection('labs');
      setActiveTabNumber(num);
      setLastLabNumber(num);
      updateUrlHash(`#lab-${num}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [handleOpenKonspektChapter, lastCoreModuleSlug, updateUrlHash]
  );

  const handleOpenMaterials = useCallback(
    (subTab: MaterialsSubTab = 'overview', target: string | null = null) => {
      setActiveSection('materials');
      setActiveTabNumber(0);
      setMaterialsSubTab(subTab);

      if (subTab === 'datasets') {
        setHighlightedDatasetFile(target);
        updateUrlHash(target ? `#dane/${target}` : '#dane');
      } else if (subTab === 'apa7') {
        updateUrlHash('#apa7');
      } else if (subTab === 'exercises') {
        const exSlug = target || activeExerciseSlug || 'cwiczenie-01';
        setActiveExerciseSlug(exSlug);
        updateUrlHash(`#${exSlug}`);
      } else {
        updateUrlHash('#materialy');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeExerciseSlug, updateUrlHash]
  );

  const handleOpenGlossary = useCallback((initialQuery = '') => {
    setGlossaryInitialQuery(initialQuery);
    setIsGlossaryOpen(true);
  }, []);

  const handleLaunchLabTutorial = useCallback(
    (tab: PortalTabNumber, tutorialId: string, stepIndex = 0) => {
      setActiveTutorial({ tutorialId, stepIndex });
      setActiveSection('labs');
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

  const navContextValue = useMemo(
    () => ({
      openKonspektChapter: handleOpenKonspektChapter,
      openGlossary: handleOpenGlossary,
      selectPortalTab: handleSelectLab,
      activeTutorial,
      launchLabTutorial: handleLaunchLabTutorial,
      setTutorialStep: handleSetTutorialStep,
      closeTutorial: handleCloseTutorial,
    }),
    [
      handleOpenKonspektChapter,
      handleOpenGlossary,
      handleSelectLab,
      activeTutorial,
      handleLaunchLabTutorial,
      handleSetTutorialStep,
      handleCloseTutorial,
    ]
  );

  const navLinks: { id: PrimaryPortalSection; label: string; onClick: () => void }[] = [
    { id: 'home', label: 'Start', onClick: handleGoHome },
    {
      id: 'konspekt',
      label: 'Konspekt',
      onClick: () => handleOpenKonspektChapter(lastCoreModuleSlug),
    },
    {
      id: 'labs',
      label: 'Laboratoria',
      onClick: () => handleSelectLab(activeTabNumber >= 1 ? activeTabNumber : lastLabNumber),
    },
    {
      id: 'materials',
      label: 'Ćwiczenia i materiały',
      onClick: () => handleOpenMaterials('overview', null),
    },
  ];

  return (
    <PortalNavigationContext.Provider value={navContextValue}>
      <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-sans text-[#1e293b] selection:bg-[#ef9421] selection:text-white">
        {/* Clean Single-Row Sticky Navigation Bar */}
        <header className="bg-white border-t-2 border-t-[#ef9421] border-b border-[#dfe5e8] sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 h-14">
              {/* Brand */}
              <button
                type="button"
                onClick={handleGoHome}
                className="flex items-center gap-2.5 min-w-0 cursor-pointer text-left shrink-0"
                title="Przejdź do strony głównej kursu"
              >
                <img
                  src={assetUrl('zasoby/obrazy/logo-cridm.png')}
                  alt="CRIDM"
                  className="h-7 w-auto object-contain shrink-0"
                />
                <span className="font-bold text-[#1a262d] text-sm sm:text-[15px] tracking-tight truncate">
                  <span className="hidden xl:inline">
                    Metodologia badań psychologicznych i statystyka
                  </span>
                  <span className="xl:hidden">Metodologia i statystyka</span>
                </span>
              </button>

              {/* Desktop Primary Nav */}
              <nav
                aria-label="Główna nawigacja"
                className="hidden md:flex items-center gap-1"
              >
                {navLinks.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onClick}
                      className={`px-3.5 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#253640] text-white font-semibold'
                          : 'text-[#344b57] hover:bg-[#f4f6f7] hover:text-[#1a262d] font-medium'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              {/* Right: Clean Glossary Trigger */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleOpenGlossary('')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-xs font-semibold transition-colors cursor-pointer"
                  title="Otwórz słownik pojęć PL–EN (skrót Alt + S)"
                >
                  <BookMarked className="w-3.5 h-3.5 text-[#e28b1f]" />
                  <span>Słownik PL–EN</span>
                </button>
              </div>
            </div>

            {/* Mobile Primary Nav (< md) */}
            <nav
              aria-label="Nawigacja mobilna"
              className="flex md:hidden items-center gap-1 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1"
            >
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#253640] text-white font-semibold'
                        : 'bg-[#f4f6f7] text-[#344b57] font-medium'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Contextual Lab Selector (visible ONLY in Laboratories) */}
          <LabSubBar
            tabs={APPS_DATA}
            activeSection={activeSection}
            activeTabNumber={activeTabNumber}
            onSelectLabs={handleSelectLab}
          />
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full">
          {activeSection === 'home' && (
            <CourseHomeView
              completedSlugs={completedSlugs}
              lastCoreModuleSlug={lastCoreModuleSlug}
              onOpenModule={handleOpenKonspektChapter}
              onSelectLab={handleSelectLab}
              onOpenMaterials={handleOpenMaterials}
              onOpenGlossary={handleOpenGlossary}
            />
          )}

          {activeSection === 'konspekt' && (
            <CourseMaterialsReader
              activeSlug={activeModuleSlug}
              completedSlugs={completedSlugs}
              onToggleCompleted={toggleCompleted}
              onChangeSlug={handleOpenKonspektChapter}
              onOpenExercise={(slug) =>
                handleOpenMaterials(
                  slug === 'apa7-sciagawka' ? 'apa7' : 'exercises',
                  slug === 'apa7-sciagawka' ? null : slug
                )
              }
              onOpenDatasets={(file) => handleOpenMaterials('datasets', file)}
              onSelectTab={handleSelectLab}
              onOpenGlossary={handleOpenGlossary}
              onLaunchLabTutorial={handleLaunchLabTutorial}
            />
          )}

          {activeSection === 'materials' && (
            <MaterialsHubView
              subTab={materialsSubTab}
              activeExerciseSlug={activeExerciseSlug}
              highlightedDatasetFile={highlightedDatasetFile}
              onChangeSubTab={handleOpenMaterials}
              onOpenModule={handleOpenKonspektChapter}
              onSelectLab={handleSelectLab}
              onOpenGlossary={handleOpenGlossary}
            />
          )}

          {activeSection === 'labs' && (
            <>
              {activeTabNumber === 1 && <Lab01 />}
              {activeTabNumber === 2 && <Lab02 />}
              {activeTabNumber === 3 && <Lab03 />}
              {activeTabNumber === 4 && <Lab04 />}
              {activeTabNumber === 5 && <Lab05 />}
              {activeTabNumber === 6 && <Lab06 />}
              {activeTabNumber === 7 && <Lab07 />}
            </>
          )}
        </main>

        {/* Minimalist Academic Footer */}
        <footer className="bg-white border-t border-[#dfe5e8] py-4 text-xs text-[#64748b] mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="text-center sm:text-left">
              <strong className="font-semibold text-[#1a262d]">
                Metodologia badań psychologicznych i statystyka
              </strong>{' '}
              · dr hab. Jakub Traczyk, prof. USWPS · Uniwersytet SWPS
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span className="text-[#64748b]" title="Data automatycznie wygenerowana podczas budowania aplikacji">
                Ostatnia aktualizacja: <time className="font-mono text-[#475569]">{__APP_LAST_UPDATED__}</time>
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <a
                href={assetUrl('zasoby/konspekt-metodologia-i-statystyka.pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#344b57] hover:text-[#9a5508] font-medium hover:underline"
              >
                Konspekt PDF
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://cridm.edu.pl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#344b57] hover:text-[#9a5508] font-medium hover:underline"
              >
                CRIDM
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/jtraczyk/metodologia-i-statystyka"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#344b57] hover:text-[#9a5508] font-medium hover:underline"
              >
                GitHub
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import {
  ArrowRight,
  Download,
  FlaskConical,
  ClipboardList,
  Database,
  BookMarked,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import { COURSE_CHAPTERS } from '../data/courseChapters';
import { COURSE_BLOCKS } from '../data/courseModuleMeta';
import { APPS_DATA } from '../data/defaultTabs';
import { PortalTabNumber } from '../types/appTab';
import { assetUrl } from '../utils/assetUrl';
import { MaterialsSubTab } from './MaterialsHubView';

interface CourseHomeViewProps {
  completedSlugs: string[];
  lastCoreModuleSlug: string;
  onOpenModule: (slug: string) => void;
  onSelectLab: (tab: PortalTabNumber) => void;
  onOpenMaterials: (subTab: MaterialsSubTab, target?: string | null) => void;
  onOpenGlossary: (query?: string) => void;
}

export const CourseHomeView: React.FC<CourseHomeViewProps> = ({
  completedSlugs,
  lastCoreModuleSlug,
  onOpenModule,
  onSelectLab,
  onOpenMaterials,
  onOpenGlossary,
}) => {
  const coreModules = useMemo(
    () => COURSE_CHAPTERS.filter((c) => c.category === 'module' && c.number >= 1),
    []
  );

  const labItems = useMemo(() => APPS_DATA.filter((t) => t.tabNumber >= 1), []);

  const entryModule = useMemo(() => {
    if (lastCoreModuleSlug && lastCoreModuleSlug !== 'index') {
      const found = coreModules.find((m) => m.slug === lastCoreModuleSlug);
      if (found) return found;
    }
    return coreModules[0];
  }, [coreModules, lastCoreModuleSlug]);

  const isReturning = Boolean(
    (lastCoreModuleSlug && lastCoreModuleSlug !== 'index') || completedSlugs.length > 0
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* 1. Hero & Czego się nauczysz */}
      <section className="bg-white rounded-2xl border border-[#dfe5e8] p-6 sm:p-10">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#9a5508] mb-2">
          Uniwersytet SWPS · Centrum Badań nad Wspieraniem Podejmowania Decyzji (CRIDM)
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1a262d] leading-tight">
          Metodologia badań psychologicznych i statystyka
        </h1>
        <p className="text-sm text-[#5a6c77] font-medium mt-1.5">
          dr hab. Jakub Traczyk, prof. USWPS
        </p>

        <p className="mt-5 text-[15px] sm:text-base text-[#253640] leading-relaxed max-w-3xl">
          Materiały dydaktyczne i pracownia symulacyjna do kursu Podstawy metodologii i statystyki, prowadzonego na Uniwersytecie SWPS (Wydział Psychologii we Wrocławiu).
          <br />
          <span className="inline-block my-2 rounded-md border border-[#d99b42] bg-[#fff3db] px-3 py-1 text-sm font-bold text-[#7a3e00]">
            Wersja robocza
          </span>
          <br />
          Materiały prowadzą krok po kroku przez cały proces badawczy w psychologii — od postawienia
          falsyfikowalnej hipotezy i doboru próby po analizę statystyczną oraz rzetelne raportowanie
          wyników.
        </p>

        {/* Czego się nauczysz — 3 filary */}
        <div className="mt-6 pt-6 border-t border-[#e8edf0] grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <h2 className="text-sm font-bold text-[#1a262d]">1. Projektowanie badań</h2>
            <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mt-1">
              Operacjonalizacja konstruktów, skale pomiarowe Stevensa, plany eksperymentalne i
              korelacyjne, randomizacja, trafność, rzetelność oraz etyka badań.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#1a262d]">2. Analiza danych i APA 7</h2>
            <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mt-1">
              Statystyka opisowa, przedziały ufności, test <em>t</em> Studenta i Welcha, korelacja,
              regresja liniowa i analiza mocy w programach <strong>jamovi</strong> oraz{' '}
              <strong>R</strong>.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#1a262d]">3. Krytyczna ocena dowodów</h2>
            <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mt-1">
              Odróżnianie praktyk opartych na dowodach i otwartej nauki (prerejestracja, replikacje,
              metaanaliza) od błędów poznawczych i pseudonauki.
            </p>
          </div>
        </div>

        {/* Clear Entry CTA */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {entryModule && (
            <button
              type="button"
              onClick={() => onOpenModule(entryModule.slug)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#253640] hover:bg-[#1a262d] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <span>
                {isReturning
                  ? `Kontynuuj naukę: Moduł ${entryModule.badge}`
                  : 'Rozpocznij od Modułu 01'}
              </span>
              <ArrowRight className="w-4 h-4 text-[#f4cc92]" />
            </button>
          )}

          <a
            href={assetUrl('zasoby/konspekt-metodologia-i-statystyka.pdf')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f8fafb] hover:bg-[#eef2f5] text-[#253640] border border-[#cfd8dd] font-semibold text-sm transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#5a6c77]" />
            <span>Pobierz pełny konspekt (PDF)</span>
          </a>
        </div>
      </section>

      {/* 2. Moduły kursu (Części I–IV) */}
      <section aria-labelledby="home-modules-heading">
        <div className="mb-4">
          <h2
            id="home-modules-heading"
            className="text-lg sm:text-xl font-extrabold text-[#1a262d] tracking-tight"
          >
            Konspekt kursu (Moduły 01–12)
          </h2>
          <p className="text-sm text-[#5a6c77] mt-0.5">
            Każdy moduł zawiera wyjaśnienie pojęć, przykłady z badań psychologicznych, ścieżkę
            analizy w jamovi i R oraz krótki quiz sprawdzający.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COURSE_BLOCKS.map((block) => {
            const blockModules = coreModules.filter((m) =>
              block.moduleNumbers.includes(m.number)
            );
            return (
              <div
                key={block.id}
                className="bg-white rounded-2xl border border-[#dfe5e8] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#9a5508]">
                    {block.partLabel}
                  </div>
                  <h3 className="text-base font-bold text-[#1a262d] mt-0.5">{block.title}</h3>
                  <p className="text-xs text-[#5a6c77] leading-relaxed mt-1 mb-3.5">
                    {block.description}
                  </p>

                  <div className="divide-y divide-[#eef2f4] border-t border-[#eef2f4]">
                    {blockModules.map((mod) => {
                      const isDone = completedSlugs.includes(mod.slug);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => onOpenModule(mod.slug)}
                          className="w-full py-2.5 px-1 flex items-center gap-2.5 text-left hover:bg-[#f8fafb] transition-colors cursor-pointer group"
                        >
                          <span className="font-mono text-xs font-bold text-[#5a6c77] w-6 shrink-0">
                            {mod.badge}
                          </span>
                          <span className="text-sm font-medium text-[#1e293b] group-hover:text-[#9a5508] flex-1 leading-snug">
                            {mod.title}
                          </span>
                          {mod.relatedLabs.length > 0 && (
                            <span className="hidden sm:inline-block text-[11px] font-mono text-[#64748b] bg-[#f4f6f7] px-1.5 py-0.5 rounded shrink-0">
                              Lab {mod.relatedLabs.map((l) => l.tab).join(', ')}
                            </span>
                          )}
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-[#2a7b6f] shrink-0" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5 text-[#94a3b8] group-hover:text-[#9a5508] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Interaktywne laboratoria symulacyjne (1–7) */}
      <section aria-labelledby="home-labs-heading">
        <div className="mb-4">
          <h2
            id="home-labs-heading"
            className="text-lg sm:text-xl font-extrabold text-[#1a262d] tracking-tight"
          >
            Interaktywne laboratoria symulacyjne (1–7)
          </h2>
          <p className="text-sm text-[#5a6c77] mt-0.5">
            Eksperymentuj z rozkładami, liczebnością próby, przedziałami ufności, mocą testu i
            regresją na żywych wykresach.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {labItems.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => onSelectLab(lab.tabNumber)}
              className="text-left bg-white hover:bg-[#fefaf3] rounded-xl border border-[#dfe5e8] hover:border-[#e6b979] p-4 transition-colors cursor-pointer group flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#9a5508]">
                    <FlaskConical className="w-3.5 h-3.5 text-[#e28b1f]" />
                    <span>{lab.badge}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#94a3b8] group-hover:text-[#9a5508] transition-transform group-hover:translate-x-0.5" />
                </div>
                <h3 className="text-sm font-bold text-[#1a262d] leading-snug">{lab.title}</h3>
                <p className="text-xs text-[#5a6c77] leading-relaxed mt-1">{lab.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Słownik, ćwiczenia i materiały do pobrania */}
      <section aria-labelledby="home-materials-heading">
        <div className="mb-4">
          <h2
            id="home-materials-heading"
            className="text-lg sm:text-xl font-extrabold text-[#1a262d] tracking-tight"
          >
            Słownik, ćwiczenia i materiały
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={() => onOpenMaterials('exercises', 'cwiczenie-01')}
            className="text-left bg-white hover:bg-[#f8fafb] rounded-xl border border-[#dfe5e8] p-4 transition-colors cursor-pointer flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#f4f6f7] text-[#253640] flex items-center justify-center shrink-0">
              <ClipboardList className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1a262d]">
                10 zestawów ćwiczeń z rozwiązaniami
              </h3>
              <p className="text-xs text-[#5a6c77] leading-relaxed mt-0.5">
                Skale Stevensa, korekta hipotez, detektyw trafności, mity o wartości p i 95% CI,
                zmienne zakłócające, recenzja testu t, p-hacking i etyka badań.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenMaterials('apa7', null)}
            className="text-left bg-white hover:bg-[#f8fafb] rounded-xl border border-[#dfe5e8] p-4 transition-colors cursor-pointer flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#f4f6f7] text-[#253640] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1a262d]">
                Kompendium doboru testu i raportowania APA 7
              </h3>
              <p className="text-xs text-[#5a6c77] leading-relaxed mt-0.5">
                Drzewo wyboru analizy statystycznej, zasady zaokrąglania i gotowe wzorce opisu
                wyników po polsku.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenMaterials('datasets', null)}
            className="text-left bg-white hover:bg-[#f8fafb] rounded-xl border border-[#dfe5e8] p-4 transition-colors cursor-pointer flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#f4f6f7] text-[#253640] flex items-center justify-center shrink-0">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1a262d]">
                Zbiory danych CSV i slajdy wykładowe
              </h3>
              <p className="text-xs text-[#5a6c77] leading-relaxed mt-0.5">
                4 zbiory CSV ze słownikiem zmiennych do jamovi i R oraz pełna prezentacja z wykładu
                (PDF).
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenGlossary('')}
            className="text-left bg-white hover:bg-[#f8fafb] rounded-xl border border-[#dfe5e8] p-4 transition-colors cursor-pointer flex items-start gap-3.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#fef5e7] text-[#9a5508] flex items-center justify-center shrink-0">
              <BookMarked className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1a262d]">
                Słownik terminologiczny PL–EN (80 pojęć)
              </h3>
              <p className="text-xs text-[#5a6c77] leading-relaxed mt-0.5">
                Ujednolicone polskie terminy metodologiczne i statystyczne z odpowiednikami
                angielskimi (skrót Alt + S).
              </p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};

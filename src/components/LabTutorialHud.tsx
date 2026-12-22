/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  Gamepad2,
  ChevronLeft,
  ChevronRight,
  X,
  Zap,
  MousePointerClick,
  Lightbulb,
  ChevronUp,
  ChevronDown,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { LAB_TUTORIALS, LabTutorialDeck } from '../data/labTutorials';
import { usePortalNavigation } from '../context/PortalNavigationContext';
import { MathFormula } from './MathFormula';

const RichTutorialText: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  return (
    <>
      {lines.map((line, lineIdx) => {
        const mathTokens = line.split(/(\$\$[^$]+\$\$|\$[^$\n]+\$)/g);
        return (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            {mathTokens.map((tok, idx) => {
              if (tok.startsWith('$$') && tok.endsWith('$$') && tok.length > 4) {
                return <MathFormula key={idx} displayMode={true} math={tok.slice(2, -2)} />;
              }
              if (tok.startsWith('$') && tok.endsWith('$') && tok.length > 2) {
                return <MathFormula key={idx} math={tok.slice(1, -1)} />;
              }
              const boldParts = tok.split(/(\*\*[^*]+\*\*)/g);
              return (
                <React.Fragment key={idx}>
                  {boldParts.map((bp, bIdx) => {
                    if (bp.startsWith('**') && bp.endsWith('**') && bp.length > 4) {
                      const inner = bp.slice(2, -2);
                      const italicParts = inner.split(/(\*[^*]+\*)/g);
                      return (
                        <strong key={bIdx} className="font-bold text-[#1f2d35]">
                          {italicParts.map((ip, iIdx) =>
                            ip.startsWith('*') && ip.endsWith('*') && ip.length > 2 ? (
                              <em key={iIdx}>{ip.slice(1, -1)}</em>
                            ) : (
                              ip
                            )
                          )}
                        </strong>
                      );
                    }
                    const italicParts = bp.split(/(\*[^*]+\*)/g);
                    return (
                      <React.Fragment key={bIdx}>
                        {italicParts.map((ip, iIdx) =>
                          ip.startsWith('*') && ip.endsWith('*') && ip.length > 2 ? (
                            <em key={iIdx}>{ip.slice(1, -1)}</em>
                          ) : (
                            ip
                          )
                        )}
                      </React.Fragment>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </>
  );
};

interface LabTutorialHudProps {
  badge: string;
  onSelectPreset?: (id: string) => void;
  konspektSlug?: string;
}

const COMPLETED_TUTORIALS_KEY = 'ms2026_completed_tutorials_v1';

export const LabTutorialHud: React.FC<LabTutorialHudProps> = ({
  badge,
  onSelectPreset,
  konspektSlug,
}) => {
  const {
    activeTutorial,
    launchLabTutorial,
    setTutorialStep,
    closeTutorial,
    openKonspektChapter,
  } = usePortalNavigation();

  const [isMinimized, setIsMinimized] = useState<boolean>(false);

  const matchingDecks: LabTutorialDeck[] = Object.values(LAB_TUTORIALS).filter(
    (d) => d.labBadge === badge
  );

  const activeDeck: LabTutorialDeck | undefined = activeTutorial
    ? matchingDecks.find((d) => d.id === activeTutorial.tutorialId)
    : undefined;

  const onSelectPresetRef = useRef(onSelectPreset);
  onSelectPresetRef.current = onSelectPreset;

  const clampedStepIdx = activeDeck && activeTutorial
    ? Math.min(Math.max(0, activeTutorial.stepIndex), activeDeck.steps.length - 1)
    : 0;

  const currentStep = activeDeck ? activeDeck.steps[clampedStepIdx] : undefined;

  // Automatically load the step's preset scenario whenever tutorial or step changes
  useEffect(() => {
    if (!activeDeck || !currentStep) return;
    if (currentStep.presetId && onSelectPresetRef.current) {
      onSelectPresetRef.current(currentStep.presetId);
    }
    if (clampedStepIdx === activeDeck.steps.length - 1) {
      try {
        const saved: string[] = JSON.parse(
          window.localStorage.getItem(COMPLETED_TUTORIALS_KEY) || '[]'
        );
        if (!saved.includes(activeDeck.id)) {
          window.localStorage.setItem(
            COMPLETED_TUTORIALS_KEY,
            JSON.stringify([...saved, activeDeck.id])
          );
        }
      } catch {
        // ignore storage errors
      }
    }
  }, [activeDeck?.id, clampedStepIdx]);

  if (!activeDeck || !currentStep) {
    return null;
  }

  const totalSteps = activeDeck.steps.length;

  return (
    <div className="mt-3 rounded-2xl border-2 border-[#ef9421] bg-gradient-to-r from-[#1f2d35] via-[#253640] to-[#1f2d35] text-white shadow-md overflow-hidden">
      {/* Top Quest Header Bar */}
      <div className="px-3.5 sm:px-4 py-2 bg-black/20 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#ef9421] text-[#1f2d35] text-[10px] font-extrabold uppercase tracking-wider shrink-0">
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Tryb samouczka na żywo</span>
          </span>

          {matchingDecks.length > 1 ? (
            <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-lg">
              {matchingDecks.map((d, idx) => {
                const isSelected = d.id === activeDeck.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => launchLabTutorial(d.labNumber, d.id, 0)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#1f2d35]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Ścieżka {idx + 1}: {d.id === 'lab-5-power' ? 'Moc statystyczna' : 'Test t Studenta'}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="text-xs font-bold text-[#fde9cb] truncate">
              {activeDeck.caseTitle}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          <span className="text-[11px] font-mono text-slate-300 mr-1">
            Krok {clampedStepIdx + 1}/{totalSteps}
          </span>
          <button
            type="button"
            onClick={() => setIsMinimized((v) => !v)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-slate-200 transition-colors cursor-pointer"
            title={isMinimized ? 'Rozwiń instrukcje kroku' : 'Zwiń pasek samouczka'}
          >
            {isMinimized ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Rozwiń</span>
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Zwiń</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={closeTutorial}
            className="p-1 rounded-lg bg-white/10 hover:bg-rose-500/80 text-slate-200 hover:text-white transition-colors cursor-pointer"
            title="Zamknij samouczek na żywo"
            aria-label="Zamknij samouczek"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <div className="p-3.5 sm:p-4 space-y-3">
          {/* Step Progress Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {activeDeck.steps.map((s, idx) => {
              const isCurrent = idx === clampedStepIdx;
              const isPast = idx < clampedStepIdx;
              return (
                <button
                  key={s.stepNumber}
                  type="button"
                  onClick={() => setTutorialStep(idx)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#fef5e7] text-[#9a5508] border-[#ef9421] shadow-2xs'
                      : isPast
                        ? 'bg-[#2a7b6f]/30 text-[#9fe3d8] border-[#2a7b6f]/60 hover:bg-[#2a7b6f]/45'
                        : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10'
                  }`}
                >
                  {isPast && <CheckCircle2 className="w-3 h-3 text-[#6ee7b7]" />}
                  <span>{s.shortTabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Step Main Body: Action + Observation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
            <div className="lg:col-span-7 rounded-xl bg-white text-[#1f2d35] p-3 border border-[#f4cc92] flex flex-col justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#9a5508]">
                    <MousePointerClick className="w-3.5 h-3.5 text-[#e28b1f]" />
                    <span>Krok {currentStep.stepNumber}: {currentStep.title}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#fef5e7] border border-[#f4cc92] text-[10px] font-mono font-bold text-[#9a5508]">
                    {currentStep.hudControlBadge}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#253640] leading-relaxed font-medium">
                  <RichTutorialText text={currentStep.userAction} />
                </p>
              </div>

              {currentStep.presetId && onSelectPreset && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#f4f6f7]">
                  <span className="text-[11px] text-[#5a6c77]">
                    Symulator automatycznie załadował punkt startowy tego kroku.
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectPreset(currentStep.presetId!)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Zap className="w-3 h-3 text-[#e28b1f]" />
                    <span>Przywróć ustawienia etapu</span>
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#ecf7f4] text-[#15453d] p-3 border border-[#84c5ba] flex flex-col justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1f5e54] mb-1">
                  <Lightbulb className="w-3.5 h-3.5 text-[#2a7b6f]" />
                  <span>Kluczowa obserwacja na wykresie</span>
                </div>
                <p className="text-xs text-[#15453d] leading-relaxed">
                  <RichTutorialText text={currentStep.observation || ''} />
                </p>
              </div>
              <div className="text-[10px] font-mono font-semibold text-[#1f5e54] bg-white/70 px-2 py-1 rounded border border-[#b5ded7] truncate">
                {currentStep.kpiReadout}
              </div>
            </div>
          </div>

          {/* Bottom Stepper Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={clampedStepIdx === 0}
              onClick={() => setTutorialStep(Math.max(0, clampedStepIdx - 1))}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                clampedStepIdx === 0
                  ? 'opacity-40 border-white/15 text-slate-400 cursor-not-allowed'
                  : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Poprzedni krok</span>
            </button>

            <div className="flex items-center gap-2">
              {konspektSlug && (
                <button
                  type="button"
                  onClick={() => openKonspektChapter(konspektSlug)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#fde9cb]" />
                  <span>Wróć do opisu w konspekcie</span>
                </button>
              )}

              {clampedStepIdx < totalSteps - 1 ? (
                <button
                  type="button"
                  onClick={() => setTutorialStep(clampedStepIdx + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#ef9421] hover:bg-[#e28b1f] text-[#1f2d35] text-xs font-extrabold shadow-xs transition-all cursor-pointer active:scale-95"
                >
                  <span>Następny krok ({clampedStepIdx + 2}/{totalSteps})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={closeTutorial}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#2a7b6f] hover:bg-[#23685d] text-white text-xs font-extrabold shadow-xs transition-all cursor-pointer active:scale-95"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Zakończ samouczek ✓</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

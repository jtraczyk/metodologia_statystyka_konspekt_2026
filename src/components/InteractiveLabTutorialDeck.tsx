/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Gamepad2,
  ChevronLeft,
  ChevronRight,
  Play,
  CheckCircle2,
  Lightbulb,
  MousePointerClick,
  Sparkles,
} from 'lucide-react';
import { LAB_TUTORIALS, LabTutorialDeck } from '../data/labTutorials';
import { PortalTabNumber } from '../types/appTab';
import { MathFormula } from './MathFormula';
import { TutorialVisualStage } from './TutorialVisualStage';

interface InteractiveLabTutorialDeckProps {
  tutorialId: string;
  onLaunchInLab: (tab: PortalTabNumber, tutorialId: string, stepIndex: number) => void;
}

const COMPLETED_TUTORIALS_KEY = 'ms2026_completed_tutorials_v1';

/**
 * Renders inline Markdown (**bold**, *italic*) and KaTeX ($...$) inside tutorial step descriptions.
 */
export const RichTutorialText: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  return (
    <>
      {lines.map((line, lineIdx) => {
        // Split by $$...$$ (display) or $...$ (inline)
        const mathTokens = line.split(/(\$\$[^\$]+\$\$|\$[^$\n]+\$)/g);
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
              // Parse **bold** and *italic*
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

export const InteractiveLabTutorialDeck: React.FC<InteractiveLabTutorialDeckProps> = ({
  tutorialId,
  onLaunchInLab,
}) => {
  const deck: LabTutorialDeck | undefined = LAB_TUTORIALS[tutorialId];
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [checkpointChoices, setCheckpointChoices] = useState<Record<number, number>>({});
  const [isDone, setIsDone] = useState<boolean>(() => {
    try {
      const saved: string[] = JSON.parse(
        window.localStorage.getItem(COMPLETED_TUTORIALS_KEY) || '[]'
      );
      return saved.includes(tutorialId);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!deck) return;
    if (stepIdx === deck.steps.length - 1 && !isDone) {
      setIsDone(true);
      try {
        const saved: string[] = JSON.parse(
          window.localStorage.getItem(COMPLETED_TUTORIALS_KEY) || '[]'
        );
        if (!saved.includes(tutorialId)) {
          window.localStorage.setItem(
            COMPLETED_TUTORIALS_KEY,
            JSON.stringify([...saved, tutorialId])
          );
        }
      } catch {
        // ignore storage errors
      }
    }
  }, [stepIdx, deck, isDone, tutorialId]);

  if (!deck) return null;

  const totalSteps = deck.steps.length;
  const step = deck.steps[stepIdx] || deck.steps[0];
  const chosenCp = checkpointChoices[stepIdx];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight' && stepIdx < totalSteps - 1) {
      e.preventDefault();
      setStepIdx((s) => s + 1);
    } else if (e.key === 'ArrowLeft' && stepIdx > 0) {
      e.preventDefault();
      setStepIdx((s) => s - 1);
    }
  };

  return (
    <section
      id={`samouczek-${tutorialId}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`Interaktywny samouczek: ${deck.labTitle}`}
      className="my-7 scroll-mt-32 rounded-2xl border-2 border-[#344b57]/25 bg-white shadow-sm overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#ef9421]"
    >
      {/* Top Game-Presentation Banner */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#344b57] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#ef9421] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#f4cc92]">
              <span className="font-bold">Samouczek interaktywny · {deck.labBadge}</span>
              <span>·</span>
              <span>{totalSteps} kroków (~{deck.estimatedMinutes} min)</span>
              {isDone && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2a7b6f] text-white text-[10px] font-sans font-bold normal-case">
                  <CheckCircle2 className="w-3 h-3" />
                  Ukończono
                </span>
              )}
            </div>
            <h3 className="font-extrabold text-sm sm:text-base text-white tracking-tight truncate mt-0.5">
              {deck.caseTitle}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onLaunchInLab(deck.labNumber, deck.id, stepIdx)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ef9421] hover:bg-[#e28b1f] text-white font-bold text-xs shadow-xs transition-colors cursor-pointer shrink-0"
          title="Otwórz to laboratorium z włączonym paskiem samouczka krok po kroku"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Uruchom na żywo w {deck.labBadge} →</span>
        </button>
      </div>

      {/* Story Context Strip (shown cleanly on Step 1 or subtle bar) */}
      <div className="px-4 sm:px-5 py-2.5 bg-[#f4f6f7] border-b border-[#dfe5e8] text-xs text-[#344b57] leading-relaxed">
        <strong className="text-[#1f2d35]">Scenariusz badawczy: </strong>
        {deck.caseContext}
      </div>

      {/* Interactive Stepper Rail (Game Quest Stages) */}
      <div className="px-3 sm:px-5 py-2.5 bg-[#fafbfc] border-b border-[#e2e7ea] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {deck.steps.map((s, idx) => {
          const isCurrent = idx === stepIdx;
          const isVisited = idx < stepIdx || isDone;
          return (
            <button
              key={s.stepNumber}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-[#344b57] text-white border-[#253640] shadow-2xs'
                  : isVisited
                    ? 'bg-[#ecf7f4] text-[#15453d] border-[#84c5ba] hover:bg-[#d9f0ea]'
                    : 'bg-white text-[#5a6c77] border-[#cfd8dd] hover:bg-[#f4f6f7]'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                  isCurrent
                    ? 'bg-[#ef9421] text-white'
                    : isVisited
                      ? 'bg-[#2a7b6f] text-white'
                      : 'bg-[#e8edf0] text-[#5a6c77]'
                }`}
              >
                {s.stepNumber}
              </span>
              <span>{s.shortTabLabel.replace(/^\d+\.\s*/, '')}</span>
            </button>
          );
        })}
      </div>

      {/* Main Slide Body (2-Column: Visual Simulator Stage + Step Briefing) */}
      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left: Dynamic Visual Stage */}
        <div className="md:col-span-5 flex flex-col gap-2.5">
          <TutorialVisualStage
            kind={step.visualKind}
            hudControlBadge={step.hudControlBadge}
            kpiReadout={step.kpiReadout}
            stepNumber={step.stepNumber}
            totalSteps={totalSteps}
          />
          <div className="text-[11px] text-[#6d7b83] text-center hidden sm:block">
            Wskazówka: możesz przełączać slajdy strzałkami <kbd className="px-1.5 py-0.5 bg-[#f4f6f7] border border-[#cfd8dd] rounded font-mono text-[10px]">←</kbd>{' '}
            <kbd className="px-1.5 py-0.5 bg-[#f4f6f7] border border-[#cfd8dd] rounded font-mono text-[10px]">→</kbd>
          </div>
        </div>

        {/* Right: Game Quest Briefing & Narrative */}
        <div className="md:col-span-7 space-y-3.5">
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#9a5508]">
              Etap {step.stepNumber} z {totalSteps}
            </div>
            <h4 className="text-base sm:text-lg font-extrabold text-[#1f2d35] leading-snug mt-0.5">
              {step.title}
            </h4>
          </div>

          {/* Action Box ("Twój ruch w symulatorze") */}
          <div className="p-3 rounded-xl bg-[#fef5e7] border border-[#f4cc92] text-xs sm:text-[13px] text-[#344b57] leading-relaxed flex items-start gap-2.5">
            <MousePointerClick className="w-4 h-4 text-[#e28b1f] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#9a5508] block mb-0.5">
                Instrukcja wykonania w symulatorze:
              </strong>
              <RichTutorialText text={step.userAction} />
            </div>
          </div>

          {/* Concrete Case Explanation */}
          <div className="text-xs sm:text-sm text-[#253640] leading-relaxed">
            <RichTutorialText text={step.caseNarrative} />
          </div>

          {/* Key Takeaway ("Wniosek / Efekt Aha!") */}
          {Boolean(step.observation?.trim()) && (
            <div className="p-3 rounded-xl bg-[#ecf7f4]/85 border border-[#84c5ba] text-xs sm:text-[13px] text-[#15453d] leading-relaxed flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">Co warto zapamiętać: </strong>
                <RichTutorialText text={step.observation!} />
              </div>
            </div>
          )}

          {/* Optional Interactive Prediction Checkpoint on key slides */}
          {step.checkpoint && (
            <div className="p-3.5 rounded-xl bg-[#f4f6f7] border border-[#cfd8dd] space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1f2d35]">
                <Sparkles className="w-3.5 h-3.5 text-[#ef9421]" />
                <span>Pytanie sprawdzające: {step.checkpoint.prompt}</span>
              </div>
              <div className="space-y-1.5">
                {step.checkpoint.options.map((opt, oIdx) => {
                  const isPicked = chosenCp === oIdx;
                  const isRight = step.checkpoint!.correctIndex === oIdx;
                  const answered = chosenCp !== undefined;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setCheckpointChoices((prev) => ({ ...prev, [stepIdx]: oIdx }))
                      }
                      className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                        !answered
                          ? 'bg-white hover:bg-[#fef5e7] border-[#cfd8dd] text-[#253640]'
                          : isRight
                            ? 'bg-[#ecf7f4] border-[#2a7b6f] text-[#15453d] font-bold'
                            : isPicked
                              ? 'bg-rose-50 border-rose-300 text-rose-900'
                              : 'bg-white border-[#e2e7ea] text-[#6d7b83]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {chosenCp !== undefined && (
                <div className="text-xs text-[#1f5e54] font-medium pt-1">
                  {step.checkpoint.feedback}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Presentation Controls */}
      <div className="px-4 sm:px-6 py-3 bg-[#f4f6f7] border-t border-[#dfe5e8] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
          disabled={stepIdx === 0}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
            stepIdx === 0
              ? 'opacity-40 border-[#dfe5e8] text-[#85868c] cursor-not-allowed bg-white'
              : 'bg-white hover:bg-[#e8edf0] border-[#cfd8dd] text-[#344b57] active:scale-95'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Poprzedni krok</span>
        </button>

        {/* Progress Dots */}
        <div className="flex items-center gap-1.5">
          {deck.steps.map((s, idx) => (
            <button
              key={s.stepNumber}
              type="button"
              aria-label={`Przejdź do kroku ${s.stepNumber}`}
              onClick={() => setStepIdx(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === stepIdx
                  ? 'w-6 bg-[#ef9421]'
                  : idx < stepIdx
                    ? 'w-2 bg-[#2a7b6f]'
                    : 'w-2 bg-[#cfd8dd]'
              }`}
            />
          ))}
        </div>

        {stepIdx < totalSteps - 1 ? (
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.min(totalSteps - 1, s + 1))}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#344b57] hover:bg-[#253640] text-white text-xs font-bold shadow-2xs active:scale-95 transition-all cursor-pointer"
          >
            <span>Następny krok ({stepIdx + 2}/{totalSteps})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onLaunchInLab(deck.labNumber, deck.id, 0)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2a7b6f] hover:bg-[#1f5e54] text-white text-xs font-bold shadow-2xs active:scale-95 transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Uruchom w symulatorze →</span>
          </button>
        )}
      </div>
    </section>
  );
};

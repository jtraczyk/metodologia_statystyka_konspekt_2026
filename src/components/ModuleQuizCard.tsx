/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { QuizQuestion } from '../data/moduleQuizzes';
import { MathFormula } from './MathFormula';

interface ModuleQuizCardProps {
  chapterSlug: string;
  questions: QuizQuestion[];
}

const QUIZ_STORAGE_KEY = 'ms2026_quiz_answers_v1';

/**
 * Renders plain text mixed with inline $...$ LaTeX expressions.
 */
const InlineQuizMath: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <MathFormula key={i} math={part.slice(1, -1)} />;
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
};

export const ModuleQuizCard: React.FC<ModuleQuizCardProps> = ({
  chapterSlug,
  questions,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(() => {
    try {
      const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(selectedAnswers));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [selectedAnswers]);

  if (!questions || questions.length === 0) return null;

  const answeredInModule = questions.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const correctInModule = questions.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleResetModuleQuiz = () => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      for (const q of questions) {
        delete next[q.id];
      }
      return next;
    });
  };

  return (
    <section
      id="module-quiz-section"
      aria-label="Pytania samokontrolne do modułu"
      className="mt-10 scroll-mt-28 rounded-2xl border-2 border-[#dfe5e8] bg-[#fafbfc] overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 bg-[#f4f6f7] border-b border-[#dfe5e8] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#ef9421] text-white flex items-center justify-center shrink-0">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-[#1f2d35] text-sm sm:text-base">
              Pytania samokontrolne do modułu
            </h3>
            <p className="text-[11px] text-[#5a6c77]">
              Aktywne przypominanie (efekt testowania) utrwala pojęcia skuteczniej niż ponowne czytanie
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-1 rounded-lg bg-white border border-[#cfd8dd] text-xs font-mono font-bold text-[#344b57]">
            Wynik: {correctInModule} / {questions.length}
          </span>
          {answeredInModule > 0 && (
            <button
              type="button"
              onClick={handleResetModuleQuiz}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-[#e8edf0] border border-[#cfd8dd] text-xs font-semibold text-[#5a6c77] hover:text-[#1f2d35] transition-colors cursor-pointer"
              title="Wyczyść odpowiedzi w tym module"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Powtórz</span>
            </button>
          )}
        </div>
      </div>

      {/* Questions */}
      <div className="p-4 sm:p-6 space-y-5" key={chapterSlug}>
        {questions.map((q, qIdx) => {
          const chosen = selectedAnswers[q.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <div
              key={q.id}
              className="p-4 sm:p-5 rounded-xl bg-white border border-[#dfe5e8] shadow-2xs space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <span className="px-2 py-0.5 rounded-md bg-[#344b57] text-white font-mono text-[11px] font-bold shrink-0 mt-0.5">
                  P{qIdx + 1}
                </span>
                <p className="font-bold text-xs sm:text-sm text-[#1f2d35] leading-relaxed">
                  <InlineQuizMath text={q.question} />
                </p>
              </div>

              <div className="space-y-2 pl-0 sm:pl-8">
                {q.options.map((opt, optIdx) => {
                  const isThisChosen = chosen === optIdx;
                  const isThisRight = q.correctIndex === optIdx;

                  let styleClass =
                    'bg-[#fafbfc] hover:bg-[#f4f6f7] border-[#cfd8dd] text-[#253640]';
                  if (isAnswered) {
                    if (isThisRight) {
                      styleClass =
                        'bg-[#ecf7f4] border-[#2a7b6f] text-[#15453d] font-semibold';
                    } else if (isThisChosen && !isThisRight) {
                      styleClass =
                        'bg-rose-50 border-rose-300 text-rose-900';
                    } else {
                      styleClass = 'bg-white border-[#e2e7ea] text-[#6d7b83] opacity-80';
                    }
                  }

                  const optionLetters = ['A', 'B', 'C', 'D'];

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`w-full flex items-start gap-2.5 p-3 rounded-xl border text-left text-xs sm:text-[13px] leading-relaxed transition-all cursor-pointer ${styleClass}`}
                    >
                      <span className="font-mono font-bold text-[11px] mt-0.5 shrink-0">
                        {optionLetters[optIdx]}.
                      </span>
                      <span className="flex-1">
                        <InlineQuizMath text={opt} />
                      </span>
                      {isAnswered && isThisRight && (
                        <CheckCircle2 className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
                      )}
                      {isAnswered && isThisChosen && !isThisRight && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`ml-0 sm:ml-8 p-3.5 rounded-xl border-l-4 text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-[#ecf7f4]/80 border-[#2a7b6f] text-[#15453d]'
                      : 'bg-[#fef5e7] border-[#ef9421] text-[#344b57]'
                  }`}
                >
                  <div className="font-bold mb-1">
                    {isCorrect
                      ? 'Poprawna odpowiedź.'
                      : 'Wyjaśnienie merytoryczne:'}
                  </div>
                  <InlineQuizMath text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

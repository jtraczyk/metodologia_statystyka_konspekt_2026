/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { BookMarked, Search, X, Languages, Copy, Check } from 'lucide-react';
import { GLOSSARY_SECTIONS, GlossaryTerm } from '../data/glossaryTerms';
import { MathFormula } from './MathFormula';

interface GlossaryModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
}

/**
 * Renders inline text that may contain $...$ LaTeX fragments using MathFormula.
 */
const RichGlossaryText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <MathFormula key={idx} math={part.slice(1, -1)} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  isOpen,
  initialQuery = '',
  onClose,
}) => {
  const [query, setQuery] = useState<string>(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen && initialQuery) {
      setQuery(initialQuery);
      setSelectedCategory('all');
    }
  }, [isOpen, initialQuery]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    const results: (GlossaryTerm & { categoryTitle: string })[] = [];

    for (const sec of GLOSSARY_SECTIONS) {
      if (selectedCategory !== 'all' && sec.id !== selectedCategory) continue;
      for (const item of sec.terms) {
        if (
          !q ||
          item.termPl.toLowerCase().includes(q) ||
          item.termEn.toLowerCase().includes(q) ||
          item.definition.toLowerCase().includes(q)
        ) {
          results.push({ ...item, categoryTitle: sec.shortTitle });
        }
      }
    }
    return results;
  }, [query, selectedCategory]);

  if (!isOpen) return null;

  const handleCopyTerm = (idx: number, item: GlossaryTerm) => {
    const plain = `${item.termPl} (ang. ${item.termEn}) — ${item.definition.replace(/\$/g, '')}`;
    navigator.clipboard?.writeText(plain).catch(() => {});
    setCopiedIdx(idx);
    window.setTimeout(() => {
      setCopiedIdx((prev) => (prev === idx ? null : prev));
    }, 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Słownik terminologii PL–EN"
    >
      <div
        className="bg-white rounded-2xl border border-[#cfd8dd] shadow-2xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#344b57] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#ef9421] flex items-center justify-center text-white shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-bold text-sm sm:text-base tracking-tight truncate">
                Słownik terminologii metodologicznej i statystycznej (PL–EN)
              </h2>
              <p className="text-xs text-[#cfd8dd] truncate">
                Ujednolicone polskie terminy akademickie z odpowiednikami angielskimi (skrót: Alt + S / Esc)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij słownik"
            className="p-1.5 rounded-lg text-[#cfd8dd] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="p-4 bg-[#f4f6f7] border-b border-[#dfe5e8] space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6d7b83] absolute left-3.5 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj po polsku lub po angielsku (np. zmienna zakłócająca, confounder, IQR, homoskedastyczność)..."
              className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm bg-white border border-[#cfd8dd] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ef9421] text-[#1f2d35]"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-2.5 text-[#6d7b83] hover:text-[#1f2d35] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#344b57] text-white'
                  : 'bg-white text-[#5a6c77] border border-[#cfd8dd] hover:bg-[#e8edf0]'
              }`}
            >
              Wszystkie działy ({GLOSSARY_SECTIONS.reduce((s, c) => s + c.terms.length, 0)})
            </button>
            {GLOSSARY_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedCategory(sec.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === sec.id
                    ? 'bg-[#344b57] text-white'
                    : 'bg-white text-[#5a6c77] border border-[#cfd8dd] hover:bg-[#e8edf0]'
                }`}
              >
                {sec.shortTitle} ({sec.terms.length})
              </button>
            ))}
          </div>
        </div>

        {/* Terms List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2.5 bg-white">
          {filteredTerms.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#6d7b83]">
              Brak pojęć pasujących do zapytania „<strong>{query}</strong>”.
            </div>
          ) : (
            filteredTerms.map((item, idx) => (
              <div
                key={`${item.termPl}-${idx}`}
                className="p-3.5 rounded-xl border border-[#dfe5e8] hover:border-[#f4cc92] bg-[#fafbfc] transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#1f2d35] text-sm">
                      <RichGlossaryText text={item.termPl} />
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#e8edf0] text-[#5a6c77]">
                      {item.categoryTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#9a5508] bg-[#fef5e7] px-2 py-0.5 rounded-md border border-[#f4cc92]">
                      <Languages className="w-3.5 h-3.5 text-[#e28b1f]" />
                      <span className="italic">
                        <RichGlossaryText text={item.termEn} />
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyTerm(idx, item)}
                      className="p-1 rounded-md text-[#6d7b83] hover:text-[#1f2d35] hover:bg-[#e8edf0] transition-colors cursor-pointer"
                      title="Skopiuj hasło wraz z definicją"
                    >
                      {copiedIdx === idx ? (
                        <Check className="w-3.5 h-3.5 text-[#2a7b6f]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
                <p className="text-xs sm:text-[13px] text-[#344b57] leading-relaxed">
                  <RichGlossaryText text={item.definition} />
                </p>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#f4f6f7] border-t border-[#dfe5e8] flex items-center justify-between text-xs text-[#5a6c77]">
          <span>
            Wyświetlono <strong>{filteredTerms.length}</strong> pojęć · pełna wersja w pliku{' '}
            <code className="font-mono text-[#344b57]">SLOWNIK.md</code>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#344b57] hover:bg-[#253640] text-white font-semibold transition-colors cursor-pointer"
          >
            Zamknij (Esc)
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Database,
  Download,
  BookOpen,
  FlaskConical,
  Copy,
  Check,
  Table as TableIcon,
} from 'lucide-react';
import { COURSE_DATASETS, CourseDataset } from '../data/courseDatasets';
import { PortalTabNumber } from '../types/appTab';
import { assetUrl } from '../utils/assetUrl';

interface DatasetsExplorerPanelProps {
  highlightedDatasetFile: string | null;
  onSelectChapterSlug: (slug: string) => void;
  onSelectTab: (tab: PortalTabNumber) => void;
}

export const DatasetsExplorerPanel: React.FC<DatasetsExplorerPanelProps> = ({
  highlightedDatasetFile,
  onSelectChapterSlug,
  onSelectTab,
}) => {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [expandedPreviewFile, setExpandedPreviewFile] = useState<string | null>(
    highlightedDatasetFile
  );

  const handleCopyCode = (file: string, code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedFile(file);
    window.setTimeout(() => {
      setCopiedFile((prev) => (prev === file ? null : prev));
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="pb-5 border-b border-[#dfe5e8]">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#1f5e54] uppercase tracking-wider mb-1.5">
          <Database className="w-3.5 h-3.5" />
          <span>Zbiory danych empirycznych i symulacyjnych (CSV)</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#344b57]">
          Katalog zbiorów danych do ćwiczeń w jamovi, R i Pythonie
        </h1>
        <p className="text-xs sm:text-sm text-[#5a6c77] mt-2 leading-relaxed">
          Wszystkie cztery zbiory są zapisane w standardzie UTF-8 (separator kolumn: przecinek{' '}
          <code className="font-mono bg-[#f4f6f7] px-1 rounded">,</code>, separator dziesiętny:{' '}
          <code className="font-mono bg-[#f4f6f7] px-1 rounded">.</code>) i otwierają się
          bezpośrednio w darmowym pakiecie <strong>jamovi</strong>, <strong>RStudio</strong> oraz{' '}
          <strong>Python (pandas)</strong>.
        </p>
      </div>

      {/* Dataset Cards */}
      <div className="space-y-5">
        {COURSE_DATASETS.map((ds: CourseDataset) => {
          const isHighlighted = highlightedDatasetFile === ds.file;
          const isPreviewOpen =
            expandedPreviewFile === ds.file || highlightedDatasetFile === ds.file;

          return (
            <div
              key={ds.file}
              id={`dataset-${ds.file}`}
              className={`rounded-2xl border p-4 sm:p-6 transition-all ${
                isHighlighted
                  ? 'border-[#2a7b6f] bg-[#ecf7f4]/35 ring-2 ring-[#84c5ba]/60'
                  : 'border-[#dfe5e8] bg-[#fafbfc]'
              }`}
            >
              {/* Top Row: Title + Download CTA */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <code className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-[#344b57] text-white">
                      {ds.file}
                    </code>
                    <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white border border-[#cfd8dd] text-[#5a6c77]">
                      N = {ds.rowCount} obserwacji · {ds.variables.length} zmiennych
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1f2d35] leading-snug">
                    {ds.title}
                  </h2>
                </div>

                <a
                  href={assetUrl(`dane/${ds.file}`)}
                  download={ds.file}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#253640] hover:bg-[#1a262d] text-white font-semibold text-xs transition-colors shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Pobierz CSV</span>
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#344b57] leading-relaxed mb-4">
                {ds.description}
              </p>

              {/* Related Modules & Lab Chips */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {ds.relatedModules.map((rm) => (
                  <button
                    key={rm.slug}
                    type="button"
                    onClick={() => onSelectChapterSlug(rm.slug)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-[#fef5e7] text-[#9a5508] border border-[#f4cc92] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#e28b1f]" />
                    <span>{rm.label}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab(ds.relatedLabTab as PortalTabNumber);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-[#e8edf0] text-[#344b57] border border-[#cfd8dd] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-[#5a6c77]" />
                  <span>Powiązane Laboratorium {ds.relatedLabTab} →</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedPreviewFile(isPreviewOpen ? null : ds.file)
                  }
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-[#f4f6f7] text-[#5a6c77] border border-[#cfd8dd] text-xs font-semibold transition-colors cursor-pointer ml-auto"
                >
                  <TableIcon className="w-3.5 h-3.5" />
                  <span>{isPreviewOpen ? 'Ukryj pierwsze wiersze' : 'Podgląd wierszy (5)'}</span>
                </button>
              </div>

              {/* Variables Dictionary Table */}
              <div className="overflow-x-auto rounded-xl border border-[#cfd8dd] bg-white mb-4">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#f4f6f7] text-[#1f2d35] border-b border-[#cfd8dd]">
                      <th className="p-2.5 text-left font-bold">Zmienna</th>
                      <th className="p-2.5 text-left font-bold">Opis merytoryczny i kodowanie</th>
                      <th className="p-2.5 text-left font-bold whitespace-nowrap">Skala Stevensa</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ds.variables.map((v) => (
                      <tr key={v.name} className="border-b border-[#e2e7ea] last:border-b-0">
                        <td className="p-2.5 font-mono font-semibold text-[#1f2d35] whitespace-nowrap">
                          {v.name}
                        </td>
                        <td className="p-2.5 text-[#344b57]">{v.desc}</td>
                        <td className="p-2.5 text-[#5a6c77] whitespace-nowrap">{v.scale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Sample CSV Rows Preview */}
              {isPreviewOpen && (
                <div className="mb-4 overflow-x-auto rounded-xl border border-[#84c5ba] bg-white">
                  <div className="px-3 py-1.5 bg-[#ecf7f4] border-b border-[#84c5ba] text-[11px] font-bold text-[#1f5e54]">
                    Pierwsze 5 wierszy pliku {ds.file}
                  </div>
                  <table className="w-full border-collapse text-[11px] font-mono tabular-nums">
                    <thead>
                      <tr className="bg-[#f4f6f7] border-b border-[#dfe5e8]">
                        {ds.headers.map((h) => (
                          <th key={h} className="px-2.5 py-1.5 text-left font-bold text-[#1f2d35]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ds.sampleRows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-[#f0f3f5] last:border-b-0">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-2.5 py-1.5 text-[#344b57] whitespace-nowrap">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* jamovi hint + R starter snippet */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#fef5e7]/80 border border-[#f4cc92] text-xs">
                  <div className="font-bold text-[#9a5508] mb-1">Ścieżka analizy w jamovi:</div>
                  <div className="text-[#344b57] leading-relaxed">{ds.jamoviHint}</div>
                </div>

                <div className="rounded-xl bg-[#1e293b] text-slate-100 overflow-hidden flex flex-col">
                  <div className="flex items-center justify-between px-3 py-1.5 bg-[#0f172a] border-b border-slate-700 text-[11px] font-mono text-slate-300">
                    <span>Kod startowy w R</span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(ds.file, ds.rSnippet)}
                      className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 font-sans font-semibold text-[11px] cursor-pointer"
                    >
                      {copiedFile === ds.file ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Skopiowano</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Kopiuj</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3 text-[11px] font-mono leading-relaxed overflow-x-auto">
                    <code>{ds.rSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

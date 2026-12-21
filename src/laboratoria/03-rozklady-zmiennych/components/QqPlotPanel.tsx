/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { LineChart, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { DistributionCalculations } from '../types';
import { standardNormalQuantile } from '../utils/statistics';
import { MathFormula } from '../../../components/MathFormula';

interface QqPlotPanelProps {
  activeCalc: DistributionCalculations;
}

export const QqPlotPanel: React.FC<QqPlotPanelProps> = ({ activeCalc }) => {
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const qqStats = useMemo(() => {
    const raw = activeCalc.config.rawSample || [];
    // Limit plotted points to max 300 via even stride if N is very large (keeps SVG crisp & fast)
    const sorted = [...raw].sort((a, b) => a - b);
    const nTotal = sorted.length;
    if (nTotal < 3) {
      return { pairs: [], rSquared: 1, nPlotted: 0, nTotal };
    }

    const mean = activeCalc.empirical.sampleMean;
    const sd = activeCalc.empirical.sampleSD;

    const maxPoints = 250;
    const step = nTotal > maxPoints ? nTotal / maxPoints : 1;
    const indices: number[] = [];
    if (step === 1) {
      for (let i = 0; i < nTotal; i++) indices.push(i);
    } else {
      for (let k = 0; k < maxPoints; k++) {
        indices.push(Math.min(nTotal - 1, Math.round(k * step)));
      }
    }

    // Blom's quantile plotting position: p_i = (i - 3/8) / (n + 1/4)
    const pairs = indices.map((idx) => {
      const rank = idx + 1;
      const p = (rank - 0.375) / (nTotal + 0.25);
      const theoreticalZ = standardNormalQuantile(p);
      const empiricalZ = sd > 1e-9 ? (sorted[idx] - mean) / sd : 0;
      return {
        val: sorted[idx],
        p,
        theoreticalZ,
        empiricalZ,
      };
    });

    // Compute R² linearity fit on Q-Q pairs
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;
    let sumY2 = 0;
    const m = pairs.length;
    for (const pt of pairs) {
      sumX += pt.theoreticalZ;
      sumY += pt.empiricalZ;
      sumXY += pt.theoreticalZ * pt.empiricalZ;
      sumX2 += pt.theoreticalZ * pt.theoreticalZ;
      sumY2 += pt.empiricalZ * pt.empiricalZ;
    }
    const denom = Math.sqrt(
      Math.max(0, (m * sumX2 - sumX * sumX) * (m * sumY2 - sumY * sumY))
    );
    const r = denom > 1e-12 ? (m * sumXY - sumX * sumY) / denom : 1;

    return {
      pairs,
      rSquared: r * r,
      nPlotted: m,
      nTotal,
    };
  }, [activeCalc]);

  const size = 440;
  const pad = 54;
  const zLimit = 3.4;
  const toCoord = (z: number) => {
    const clamped = Math.max(-zLimit, Math.min(zLimit, z));
    return ((clamped + zLimit) / (2 * zLimit)) * (size - 2 * pad) + pad;
  };

  const skew = activeCalc.empirical.sampleSkewness;
  const kurt = activeCalc.empirical.sampleExcessKurtosis;
  const isNormalLike =
    qqStats.rSquared >= 0.97 && Math.abs(skew) < 0.5 && Math.abs(kurt) < 0.8;

  return (
    <div className="bg-white rounded-xl border border-[#dfe5e8] shadow-2xs overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#e2e7ea] bg-[#f4f6f7]/60 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <LineChart className="w-4 h-4 text-[#2a7b6f]" />
          <h3 className="font-bold text-[#1f2d35] text-xs sm:text-sm">
            Wykres kwantylowy (Q–Q) dla aktywnego rozkładu: {activeCalc.config.name}
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono text-[#5a6c77]">
            Liniowość Q–Q (<MathFormula math="R^2" />):{' '}
            <strong className={isNormalLike ? 'text-[#1f5e54]' : 'text-[#9a5508]'}>
              {(qqStats.rSquared * 100).toFixed(1).replace('.', ',')}%
            </strong>
          </span>
          <span
            className={`px-2 py-0.5 rounded-md font-semibold border text-[11px] ${
              isNormalLike
                ? 'bg-[#ecf7f4] text-[#1f5e54] border-[#84c5ba]'
                : 'bg-[#fef5e7] text-[#9a5508] border-[#f4cc92]'
            }`}
          >
            {isNormalLike ? 'Zgodny z rozkładem normalnym' : 'Widoczne odstępstwo od normalności'}
          </span>
        </div>
      </div>

      {/* Main Grid: SVG + Quick Diagnostics */}
      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 flex justify-center">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full max-w-[400px] select-none"
            role="img"
            aria-label="Wykres kwantylowy Q–Q oceny normalności rozkładu"
          >
            {[-3, -2, -1, 0, 1, 2, 3].map((tick) => (
              <g key={tick}>
                <line
                  x1={toCoord(tick)}
                  y1={pad}
                  x2={toCoord(tick)}
                  y2={size - pad}
                  stroke={tick === 0 ? '#cfd8dd' : '#f1f5f9'}
                  strokeWidth={tick === 0 ? 1.4 : 1}
                />
                <line
                  x1={pad}
                  y1={size - toCoord(tick)}
                  x2={size - pad}
                  y2={size - toCoord(tick)}
                  stroke={tick === 0 ? '#cfd8dd' : '#f1f5f9'}
                  strokeWidth={tick === 0 ? 1.4 : 1}
                />
                <text
                  x={toCoord(tick)}
                  y={size - pad + 16}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#5a6c77"
                  fontFamily="monospace"
                >
                  {tick}
                </text>
                <text
                  x={pad - 10}
                  y={size - toCoord(tick) + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fill="#5a6c77"
                  fontFamily="monospace"
                >
                  {tick}
                </text>
              </g>
            ))}

            <rect
              x={pad}
              y={pad}
              width={size - 2 * pad}
              height={size - 2 * pad}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />

            {/* 45-degree Reference Line y = x */}
            <line
              x1={toCoord(-zLimit)}
              y1={size - toCoord(-zLimit)}
              x2={toCoord(zLimit)}
              y2={size - toCoord(zLimit)}
              stroke="#dc2626"
              strokeWidth="2"
              strokeDasharray="5,3"
            />

            {/* Empirical Quantile Points */}
            {qqStats.pairs.map((pt, idx) => {
              const px = toCoord(pt.theoreticalZ);
              const py = size - toCoord(pt.empiricalZ);
              const dev = Math.abs(pt.theoreticalZ - pt.empiricalZ);
              const isDeviating = dev > 0.55;
              return (
                <circle
                  key={idx}
                  cx={px}
                  cy={py}
                  r={isDeviating ? 3.6 : 2.9}
                  fill={isDeviating ? '#ef9421' : '#344b57'}
                  fillOpacity={0.85}
                  stroke="#ffffff"
                  strokeWidth="0.8"
                />
              );
            })}

            <text
              x={size / 2}
              y={size - 14}
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fill="#344b57"
            >
              Kwantyle teoretyczne rozkładu normalnego (z)
            </text>
            <text
              x={15}
              y={size / 2}
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fill="#344b57"
              transform={`rotate(-90 15 ${size / 2})`}
            >
              Kwantyle empiryczne z próby (z)
            </text>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3 text-xs text-[#344b57]">
          <div className="p-3 rounded-xl bg-[#f4f6f7] border border-[#dfe5e8] space-y-1.5">
            <div className="font-bold text-[#1f2d35]">
              Próba losowa (<MathFormula math={`N = ${qqStats.nTotal}`} />)
            </div>
            <p className="leading-relaxed text-[#5a6c77]">
              Przesuwaj suwaki <strong>Skośności (<MathFormula math="\gamma_1" />)</strong> oraz{' '}
              <strong>Kurtozy (<MathFormula math="\gamma_2" />)</strong> w lewym panelu, aby zobaczyć na żywo, jak deformuje się układ kwantyli względem czerwonej przekątnej{' '}
              <MathFormula math="y = x" />:
            </p>
            <ul className="space-y-1 pt-1 text-[11.5px]">
              <li>
                • <strong>Skośność (<MathFormula math={`g_1 = ${skew.toFixed(2).replace('.', ',')}`} />):</strong>{' '}
                wygina punkty w charakterystyczny <strong>łuk</strong> (kształt litery „U” lub odwróconego „U”).
              </li>
              <li>
                • <strong>Kurtoza (<MathFormula math={`g_2 = ${kurt.toFixed(2).replace('.', ',')}`} />):</strong>{' '}
                tworzy <strong>kształt litery „S”</strong> na krańcach (grube ogony rozkładu leptokurtycznego odstają na zewnątrz).
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[#5a6c77] px-1">
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-[#dc2626] inline-block" />
              Linia wzorcowa (<MathFormula math="y = x" />)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ef9421] inline-block" />
              Odchylenie &gt; 0,55 SD
            </span>
          </div>
        </div>
      </div>

      {/* Collapsible Didactic Guide */}
      <div className="border-t border-[#e2e7ea]">
        <button
          type="button"
          onClick={() => setShowGuide(!showGuide)}
          className="w-full px-4 py-2.5 flex items-center justify-between text-left hover:bg-[#f4f6f7]/70 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2 text-xs font-semibold text-[#344b57]">
            <HelpCircle className="w-4 h-4 text-[#e28b1f]" />
            Jak odczytywać wykres kwantylowy Q–Q w diagnostyce założeń testu t i regresji?
          </span>
          {showGuide ? (
            <ChevronUp className="w-4 h-4 text-[#6d7b83]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#6d7b83]" />
          )}
        </button>

        {showGuide && (
          <div className="p-4 bg-[#fafbfc] border-t border-[#e2e7ea] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#344b57]">
            <div className="p-3 bg-white rounded-lg border border-[#dfe5e8]">
              <div className="font-bold text-[#1f2d35] mb-1">1. Linia prosta (rozkład normalny)</div>
              <p className="text-[11.5px] leading-relaxed text-[#5a6c77]">
                Punkty leżą blisko przekątnej <MathFormula math="y = x" />. Kwantyle próby pokrywają się z kwantylami rozkładu Gaussa — założenie normalności jest spełnione.
              </p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-[#dfe5e8]">
              <div className="font-bold text-[#1f2d35] mb-1">2. Łuk / litera „U” (asymetria)</div>
              <p className="text-[11.5px] leading-relaxed text-[#5a6c77]">
                Oba końce wyginają się w tę samą stronę (np. w górę przy skośności prawostronnej, typowej dla czasów reakcji). Rozważ medianę lub transformację logarytmiczną.
              </p>
            </div>
            <div className="p-3 bg-white rounded-lg border border-[#dfe5e8]">
              <div className="font-bold text-[#1f2d35] mb-1">3. Litera „S” i wartości odstające</div>
              <p className="text-[11.5px] leading-relaxed text-[#5a6c77]">
                Przeciwne odgięcie obu końców świadczy o kurtozie (grubych lub lekkich ogonach), a pojedyncze oderwane punkty na skrajach ujawniają wartości odstające.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

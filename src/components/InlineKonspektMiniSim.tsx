/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  Sliders,
  FlaskConical,
  Gamepad2,
  Lightbulb,
  RefreshCw,
  ArrowRight,
  Target,
} from 'lucide-react';
import { PortalTabNumber } from '../types/appTab';
import { MathFormula } from './MathFormula';

export type KonspektMiniSimId =
  | 'lab-1'
  | 'lab-2'
  | 'lab-3'
  | 'lab-4'
  | 'lab-5'
  | 'lab-5-power'
  | 'lab-6'
  | 'lab-7';

interface InlineKonspektMiniSimProps {
  simId: KonspektMiniSimId;
  onSelectTab: (tabNumber: PortalTabNumber) => void;
  onLaunchLabTutorial: (tab: PortalTabNumber, tutorialId: string, stepIndex?: number) => void;
}

const fmtPl = (val: number, digits = 2): string =>
  val.toFixed(digits).replace('.', ',');

/** Standard normal PDF */
function normPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

/** Standard normal CDF (Abramowitz & Stegun approximation, max error < 7.5e-8) */
function normCdf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const z = Math.abs(x) / Math.sqrt(2);
  const t = 1 / (1 + 0.3275911 * z);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-z * z);
  return 0.5 * (1 + sign * erf);
}

/** Deterministic PRNG (Mulberry32) */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randNormal(rng: () => number): number {
  const u1 = Math.max(1e-9, rng());
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

/** Approximate two-sided critical t for alpha = 0.05 or 0.01 */
function approxTCrit(df: number, alpha: 0.05 | 0.01 = 0.05): number {
  const z = alpha === 0.01 ? 2.5758 : 1.95996;
  const d = Math.max(2, df);
  return z + (z * z * z + z) / (4 * d) + (5 * Math.pow(z, 5) + 16 * z * z * z + 3 * z) / (96 * d * d);
}

function spearmanRho(xs: number[], ys: number[]): number {
  const rank = (arr: number[]) => {
    const sorted = arr.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
    const ranks = new Array<number>(arr.length);
    for (let k = 0; k < sorted.length; k++) ranks[sorted[k].i] = k + 1;
    return ranks;
  };
  return pearsonR(rank(xs), rank(ys));
}

function pearsonR(xs: number[], ys: number[]): number {
  const n = xs.length;
  if (n < 2) return 0;
  const mx = xs.reduce((s, v) => s + v, 0) / n;
  const my = ys.reduce((s, v) => s + v, 0) / n;
  let num = 0;
  let dx2 = 0;
  let dy2 = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    num += dx * dy;
    dx2 += dx * dx;
    dy2 += dy * dy;
  }
  const den = Math.sqrt(dx2 * dy2);
  return den === 0 ? 0 : Math.max(-1, Math.min(1, num / den));
}

/* ============================================================================
 * 1. LAB 3 MINI-SIM: Rozkład normalny, skośność i wynik standaryzowany z
 * ========================================================================== */
const MiniSimLab3: React.FC = () => {
  const [shape, setShape] = useState<'normal' | 'pos-skew' | 'neg-skew'>('normal');
  const [rawX, setRawX] = useState<number>(129);

  const mu = 100;
  const sigma = 15;

  const { curvePath, tailPath, stats, xToPx } = useMemo(() => {
    const W = 520;
    const H = 168;
    const padL = 28;
    const padR = 20;
    const padT = 22;
    const padB = 28;
    const xMin = 50;
    const xMax = 150;
    const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);

    // Skew-normal density f(x) = (2/omega) * phi((x-xi)/omega) * Phi(alpha * (x-xi)/omega)
    let xi = 100;
    let omega = 15;
    let alpha = 0;
    if (shape === 'pos-skew') {
      xi = 84;
      omega = 23;
      alpha = 4.2;
    } else if (shape === 'neg-skew') {
      xi = 116;
      omega = 23;
      alpha = -4.2;
    }

    const xs: number[] = [];
    const ys: number[] = [];
    const steps = 160;
    let maxY = 0;
    let totalWeight = 0;
    let weightedMean = 0;
    let modeX = 100;

    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const u = (x - xi) / omega;
      const d = (2 / omega) * normPdf(u) * normCdf(alpha * u);
      xs.push(x);
      ys.push(d);
      if (d > maxY) {
        maxY = d;
        modeX = x;
      }
      totalWeight += d;
      weightedMean += x * d;
    }

    const meanX = weightedMean / totalWeight;
    let cum = 0;
    let medianX = 100;
    let tailArea = 0;
    for (let i = 0; i <= steps; i++) {
      cum += ys[i];
      if (cum / totalWeight >= 0.5 && medianX === 100 && i > 0) {
        medianX = xs[i];
      }
      if (xs[i] >= rawX) {
        tailArea += ys[i];
      }
    }
    if (shape === 'normal') {
      medianX = 100;
      modeX = 100;
    }

    const tailPct =
      shape === 'normal'
        ? (1 - normCdf((rawX - mu) / sigma)) * 100
        : (tailArea / totalWeight) * 100;

    const mapY = (d: number) => H - padB - (d / (maxY * 1.12)) * (H - padT - padB);
    const baseLine = H - padB;

    const cPts = xs.map((x, idx) => `${idx === 0 ? 'M' : 'L'}${mapX(x).toFixed(1)},${mapY(ys[idx]).toFixed(1)}`);

    const tailIndices = xs
      .map((x, idx) => ({ x, y: ys[idx], idx }))
      .filter((p) => p.x >= rawX);
    let tPath = '';
    if (tailIndices.length > 1) {
      tPath =
        `M${mapX(rawX).toFixed(1)},${baseLine} ` +
        tailIndices.map((p) => `L${mapX(p.x).toFixed(1)},${mapY(p.y).toFixed(1)}`).join(' ') +
        ` L${mapX(tailIndices[tailIndices.length - 1].x).toFixed(1)},${baseLine} Z`;
    }

    const zVal = (rawX - mu) / sigma;

    return {
      curvePath: cPts.join(' '),
      tailPath: tPath,
      xToPx: mapX,
      stats: {
        zVal,
        tailPct,
        percentile: Math.max(1, Math.min(99, Math.round(100 - tailPct))),
        meanX: shape === 'normal' ? 100 : meanX,
        medianX,
        modeX,
      },
    };
  }, [shape, rawX]);

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="text-[11px] font-bold text-[#344b57] mb-1">
            1. Kształt rozkładu cechy:
          </div>
          <div className="inline-flex flex-wrap rounded-lg border border-[#cfd8dd] bg-[#f8fafb] p-0.5 gap-0.5 w-full">
            {[
              { id: 'normal', label: 'Symetryczny (IQ)' },
              { id: 'pos-skew', label: 'Prawoskośny (+)' },
              { id: 'neg-skew', label: 'Lewoskośny (−)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setShape(opt.id as typeof shape)}
                className={`flex-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                  shape === opt.id
                    ? 'bg-[#253640] text-white'
                    : 'text-[#475569] hover:text-[#1a262d]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-[#344b57] mb-1">
            <span>2. Surowy wynik osoby badanej (X):</span>
            <span className="font-mono text-[#9a5508] bg-[#fef5e7] px-2 py-0.5 rounded border border-[#f4cc92]">
              X = {rawX} pkt (z = {stats.zVal >= 0 ? '+' : ''}
              {fmtPl(stats.zVal)})
            </span>
          </div>
          <input
            type="range"
            min={65}
            max={140}
            step={1}
            value={rawX}
            onChange={(e) => setRawX(Number(e.target.value))}
            className="w-full accent-[#ef9421] cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-xl border border-[#dfe5e8] bg-white p-2.5">
        <svg viewBox="0 0 520 168" className="w-full h-auto block">
          <line x1="28" y1="140" x2="500" y2="140" stroke="#cbd5e1" strokeWidth="1.2" />
          {[70, 85, 100, 115, 130].map((tick) => (
            <g key={tick}>
              <line
                x1={xToPx(tick)}
                y1="140"
                x2={xToPx(tick)}
                y2="145"
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <text
                x={xToPx(tick)}
                y="158"
                textAnchor="middle"
                fontSize="10"
                fill="#64748b"
                fontFamily="monospace"
              >
                {tick}
              </text>
            </g>
          ))}

          {tailPath && <path d={tailPath} fill="#fde9cb" opacity="0.85" />}
          <path d={curvePath} fill="none" stroke="#253640" strokeWidth="2.4" />

          {/* Mode, Median, Mean lines */}
          <line
            x1={xToPx(stats.modeX)}
            y1="24"
            x2={xToPx(stats.modeX)}
            y2="140"
            stroke="#64748b"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          <line
            x1={xToPx(stats.medianX)}
            y1="24"
            x2={xToPx(stats.medianX)}
            y2="140"
            stroke="#2a7b6f"
            strokeWidth="1.8"
          />
          <line
            x1={xToPx(stats.meanX)}
            y1="24"
            x2={xToPx(stats.meanX)}
            y2="140"
            stroke="#0284c7"
            strokeWidth="1.8"
            strokeDasharray="5 2"
          />

          {/* Selected X marker */}
          <line
            x1={xToPx(rawX)}
            y1="18"
            x2={xToPx(rawX)}
            y2="140"
            stroke="#e28b1f"
            strokeWidth="2.4"
          />
          <circle cx={xToPx(rawX)} cy="18" r="4" fill="#e28b1f" />
          <text
            x={Math.min(475, Math.max(48, xToPx(rawX)))}
            y="13"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#9a5508"
          >
            X = {rawX} (ogon: {fmtPl(stats.tailPct, 1)}%)
          </text>
        </svg>

        <div className="mt-1.5 pt-2 border-t border-[#eef2f4] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[#475569]">
              <span className="w-2.5 h-0.5 bg-[#64748b] inline-block" /> Dominanta Mo ≈{' '}
              <strong>{Math.round(stats.modeX)}</strong>
            </span>
            <span className="inline-flex items-center gap-1 text-[#1f5e54]">
              <span className="w-2.5 h-0.5 bg-[#2a7b6f] inline-block" /> Mediana Me ≈{' '}
              <strong>{fmtPl(stats.medianX, 1)}</strong>
            </span>
            <span className="inline-flex items-center gap-1 text-[#0369a1]">
              <span className="w-2.5 h-0.5 bg-[#0284c7] inline-block" /> Średnia M ≈{' '}
              <strong>{fmtPl(stats.meanX, 1)}</strong>
            </span>
          </div>
          <span className="font-mono text-[#9a5508] font-semibold">
            {stats.percentile}. centyl
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-[#ecf7f4]/80 border border-[#b5ded7] px-3.5 py-2.5 text-xs text-[#15453d] leading-relaxed flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
        <div>
          {shape === 'normal' ? (
            <>
              <strong>Interpretacja:</strong> W symetrycznym rozkładzie normalnym{' '}
              <MathFormula math="Mo = Me = M = 100" />. Wynik <MathFormula math={`X = ${rawX}`} />{' '}
              leży o <strong>{fmtPl(Math.abs(stats.zVal))}</strong> odchylenia standardowego{' '}
              {stats.zVal >= 0 ? 'powyżej' : 'poniżej'} średniej — wyższy wynik uzyskuje około{' '}
              <strong>{fmtPl(stats.tailPct, 1)}%</strong> populacji.
            </>
          ) : shape === 'pos-skew' ? (
            <>
              <strong>Interpretacja (rozkład prawoskośny):</strong> Długi prawy ogon „ciągnie”{' '}
              <strong>średnią arytmetyczną (M)</strong> w prawo mocniej niż odporną{' '}
              <strong>medianę (Me)</strong>, tworząc charakterystyczny porządek{' '}
              <MathFormula math="Mo < Me < M" /> (typowy np. dla czasów reakcji).
            </>
          ) : (
            <>
              <strong>Interpretacja (rozkład lewoskośny):</strong> Pojedyncze bardzo niskie wyniki w
              lewym ogonie (np. efekt sufitowy w łatwym teście) obniżają średnią poniżej mediany:{' '}
              <MathFormula math="M < Me < Mo" />.
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. LAB 1 MINI-SIM: Co ukrywa sam wykres skrzynkowy?
 * ========================================================================== */
const MiniSimLab1: React.FC = () => {
  const [showFullLayers, setShowFullLayers] = useState<boolean>(false);
  const [scenario, setScenario] = useState<'bimodal' | 'outliers'>('bimodal');

  const data = useMemo(() => {
    const rng = mulberry32(scenario === 'bimodal' ? 101 : 202);
    const groupA: { v: number; j: number }[] = [];
    const groupB: { v: number; j: number }[] = [];

    for (let i = 0; i < 64; i++) {
      const va = Math.max(18, Math.min(82, 50 + randNormal(rng) * 13.5));
      groupA.push({ v: va, j: (rng() - 0.5) * 26 });

      if (scenario === 'bimodal') {
        const center = i % 2 === 0 ? 36.5 : 63.5;
        const vb = Math.max(18, Math.min(82, center + randNormal(rng) * 5.2));
        groupB.push({ v: vb, j: (rng() - 0.5) * 26 });
      } else {
        const vb =
          i < 59
            ? 47 + randNormal(rng) * 7.2
            : 84 + (i - 59) * 2.5; // 5 wyraźnych wartości odstających w górnym ogonie
        groupB.push({ v: Math.max(20, Math.min(94, vb)), j: (rng() - 0.5) * 26 });
      }
    }

    const boxStats = (pts: number[]) => {
      const s = [...pts].sort((a, b) => a - b);
      const q = (p: number) => s[Math.min(s.length - 1, Math.floor(p * (s.length - 1)))];
      const q1 = q(0.25);
      const med = q(0.5);
      const q3 = q(0.75);
      const iqr = q3 - q1;
      const loFence = q1 - 1.5 * iqr;
      const hiFence = q3 + 1.5 * iqr;
      const inside = s.filter((x) => x >= loFence && x <= hiFence);
      const outliers = s.filter((x) => x < loFence || x > hiFence);
      const mean = s.reduce((acc, x) => acc + x, 0) / s.length;
      return {
        q1,
        med,
        q3,
        wMin: inside[0] ?? s[0],
        wMax: inside[inside.length - 1] ?? s[s.length - 1],
        outliers,
        mean,
      };
    };

    const kdeCurve = (pts: number[], centerY: number) => {
      const xs: string[] = [];
      const xsBottom: string[] = [];
      const bw = 5.2;
      const densities: { x: number; d: number }[] = [];
      let maxD = 0;
      for (let x = 15; x <= 95; x += 2) {
        let sum = 0;
        for (const p of pts) sum += normPdf((x - p) / bw);
        if (sum > maxD) maxD = sum;
        densities.push({ x, d: sum });
      }
      const mapX = (x: number) => 85 + ((x - 15) / 80) * 410;
      for (const item of densities) {
        const halfH = (item.d / (maxD || 1)) * 24;
        xs.push(`${mapX(item.x).toFixed(1)},${(centerY - halfH).toFixed(1)}`);
        xsBottom.unshift(`${mapX(item.x).toFixed(1)},${(centerY + halfH).toFixed(1)}`);
      }
      return `M${xs.join(' L')} L${xsBottom.join(' L')} Z`;
    };

    const rawA = groupA.map((p) => p.v);
    const rawB = groupB.map((p) => p.v);

    return {
      groupA,
      groupB,
      statsA: boxStats(rawA),
      statsB: boxStats(rawB),
      violinA: kdeCurve(rawA, 52),
      violinB: kdeCurve(rawB, 122),
    };
  }, [scenario]);

  const mapX = (x: number) => 85 + ((x - 15) / 80) * 410;

  const renderGroupRow = (
    label: string,
    cy: number,
    color: string,
    fillViolin: string,
    pts: { v: number; j: number }[],
    st: typeof data.statsA,
    violinPath: string
  ) => (
    <g>
      <text x="14" y={cy + 4} fontSize="11" fontWeight="700" fill="#1e293b">
        {label}
      </text>

      {showFullLayers && (
        <path d={violinPath} fill={fillViolin} stroke={color} strokeWidth="1.2" opacity="0.55" />
      )}

      {/* Whiskers & Box */}
      <line x1={mapX(st.wMin)} y1={cy} x2={mapX(st.wMax)} y2={cy} stroke="#334155" strokeWidth="1.6" />
      <line x1={mapX(st.wMin)} y1={cy - 7} x2={mapX(st.wMin)} y2={cy + 7} stroke="#334155" strokeWidth="1.6" />
      <line x1={mapX(st.wMax)} y1={cy - 7} x2={mapX(st.wMax)} y2={cy + 7} stroke="#334155" strokeWidth="1.6" />

      <rect
        x={mapX(st.q1)}
        y={cy - 11}
        width={Math.max(2, mapX(st.q3) - mapX(st.q1))}
        height={22}
        rx="3"
        fill="white"
        fillOpacity={showFullLayers ? 0.85 : 1}
        stroke={color}
        strokeWidth="2"
      />
      {/* Median */}
      <line
        x1={mapX(st.med)}
        y1={cy - 11}
        x2={mapX(st.med)}
        y2={cy + 11}
        stroke="#1a262d"
        strokeWidth="2.5"
      />
      {/* Mean diamond */}
      <circle cx={mapX(st.mean)} cy={cy} r="3.2" fill="#ef9421" stroke="#fff" strokeWidth="1" />

      {/* Outliers on boxplot */}
      {!showFullLayers &&
        st.outliers.map((o, idx) => (
          <circle
            key={idx}
            cx={mapX(o)}
            cy={cy}
            r="3"
            fill="none"
            stroke="#dc2626"
            strokeWidth="1.5"
          />
        ))}

      {/* Jittered raw points */}
      {showFullLayers &&
        pts.map((p, idx) => (
          <circle
            key={idx}
            cx={mapX(p.v)}
            cy={cy + p.j * 0.65}
            r="2.3"
            fill={color}
            opacity="0.72"
          />
        ))}
    </g>
  );

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="text-[11px] font-bold text-[#344b57] mb-1">
            1. Scenariusz porównania grup:
          </div>
          <div className="inline-flex rounded-lg border border-[#cfd8dd] bg-[#f8fafb] p-0.5 gap-0.5 w-full">
            <button
              type="button"
              onClick={() => setScenario('bimodal')}
              className={`flex-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                scenario === 'bimodal' ? 'bg-[#253640] text-white' : 'text-[#475569]'
              }`}
            >
              Ukryta dwumodalność
            </button>
            <button
              type="button"
              onClick={() => setScenario('outliers')}
              className={`flex-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                scenario === 'outliers' ? 'bg-[#253640] text-white' : 'text-[#475569]'
              }`}
            >
              Wartości odstające
            </button>
          </div>
        </div>

        <div>
          <div className="text-[11px] font-bold text-[#344b57] mb-1">
            2. Warstwy diagnostyczne wykresu:
          </div>
          <div className="inline-flex rounded-lg border border-[#cfd8dd] bg-[#f8fafb] p-0.5 gap-0.5 w-full">
            <button
              type="button"
              onClick={() => setShowFullLayers(false)}
              className={`flex-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                !showFullLayers ? 'bg-[#ef9421] text-[#1a262d]' : 'text-[#475569]'
              }`}
            >
              Tylko skrzynkowy
            </button>
            <button
              type="button"
              onClick={() => setShowFullLayers(true)}
              className={`flex-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                showFullLayers ? 'bg-[#2a7b6f] text-white' : 'text-[#475569]'
              }`}
            >
              + Wiolinowy i punkty
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#dfe5e8] bg-white p-2.5">
        <svg viewBox="0 0 520 176" className="w-full h-auto block">
          <line x1="85" y1="154" x2="495" y2="154" stroke="#cbd5e1" strokeWidth="1.2" />
          {[20, 35, 50, 65, 80, 95].map((tick) => (
            <g key={tick}>
              <line x1={mapX(tick)} y1="154" x2={mapX(tick)} y2="159" stroke="#94a3b8" />
              <text
                x={mapX(tick)}
                y="171"
                textAnchor="middle"
                fontSize="10"
                fill="#64748b"
                fontFamily="monospace"
              >
                {tick}
              </text>
            </g>
          ))}
          {renderGroupRow(
            'Grupa A',
            52,
            '#253640',
            '#cbd5e1',
            data.groupA,
            data.statsA,
            data.violinA
          )}
          {renderGroupRow(
            'Grupa B',
            120,
            '#2a7b6f',
            '#99f6e4',
            data.groupB,
            data.statsB,
            data.violinB
          )}
        </svg>
        <div className="mt-1 pt-2 border-t border-[#eef2f4] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#475569]">
          <span>
            Grupa A: <strong>M = {fmtPl(data.statsA.mean, 1)}</strong>,{' '}
            <strong>Me = {fmtPl(data.statsA.med, 1)}</strong>
          </span>
          <span>
            Grupa B: <strong>M = {fmtPl(data.statsB.mean, 1)}</strong>,{' '}
            <strong>Me = {fmtPl(data.statsB.med, 1)}</strong> (pomarańczowa kropka = średnia M)
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-[#ecf7f4]/80 border border-[#b5ded7] px-3.5 py-2.5 text-xs text-[#15453d] leading-relaxed flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
        <div>
          {!showFullLayers ? (
            <>
              <strong>Co widać teraz?</strong> Sam <strong>wykres skrzynkowy</strong> streszcza próbę
              jedynie do pięciu kwartyli Tukeya. Kliknij przełącznik{' '}
              <strong>„+ Wiolinowy i punkty”</strong>, aby odsłonić rzeczywisty rozkład obserwacji w
              Grupie B!
            </>
          ) : scenario === 'bimodal' ? (
            <>
              <strong>Odkryta struktura:</strong> Mimo niemal identycznej średniej i mediany (
              <MathFormula math="M \approx 50" />), <strong>wykres wiolinowy</strong> ujawnia w
              Grupie B wyraźny <strong>rozkład dwumodalny</strong> (dwie odrębne podpopulacje wokół
              36 i 64 pkt oraz brak osób w pobliżu samej średniej!).
            </>
          ) : (
            <>
              <strong>Odkryta struktura:</strong> Punkty z losowym rozproszeniem uwidaczniają
              skupisko głównych wyników oraz 5 wysokich <strong>wartości odstających</strong> poza
              wąsem <MathFormula math="Q_3 + 1{,}5 \cdot IQR" />, które przesuwają średnią (
              <MathFormula math="M" />) powyżej mediany (<MathFormula math="Me" />).
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. LAB 2 MINI-SIM: Centralne twierdzenie graniczne (CTG) i błąd standardowy SE
 * ========================================================================== */
const MiniSimLab2: React.FC = () => {
  const [popType, setPopType] = useState<'skewed' | 'bimodal'>('skewed');
  const [sampleN, setSampleN] = useState<number>(30);

  const mu = 50;
  const sigma = 12;
  const se = sigma / Math.sqrt(sampleN);

  const { popPath, sampPath, mapX } = useMemo(() => {
    const W = 520;
    const padL = 36;
    const padR = 20;
    const xMin = 15;
    const xMax = 85;
    const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);

    // Top panel: population curve (y: 14..70)
    const popPts: number[] = [];
    const xs: number[] = [];
    let maxPop = 0;
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      xs.push(x);
      let d = 0;
      if (popType === 'skewed') {
        const u = (x - 36) / 18;
        d = u > -0.8 ? normPdf(u) * normCdf(4.5 * u) : 0;
      } else {
        d = 0.5 * normPdf((x - 36) / 5.2) + 0.5 * normPdf((x - 64) / 5.2);
      }
      if (d > maxPop) maxPop = d;
      popPts.push(d);
    }

    const pPath =
      `M${toX(xMin).toFixed(1)},70 ` +
      xs
        .map((x, idx) => `L${toX(x).toFixed(1)},${(70 - (popPts[idx] / (maxPop || 1)) * 48).toFixed(1)}`)
        .join(' ') +
      ` L${toX(xMax).toFixed(1)},70 Z`;

    // Bottom panel: sampling distribution of the mean (y: 92..154)
    // Residual skewness decays as 1 / sqrt(n)
    const residSkew = popType === 'skewed' ? 2.2 / Math.sqrt(sampleN) : 0;
    const sampPts: number[] = [];
    let maxSamp = 0;
    for (let i = 0; i <= 140; i++) {
      const x = xs[i];
      let d = 0;
      if (popType === 'bimodal' && sampleN <= 3) {
        const sep = sampleN === 2 ? 7 : 3.5;
        d =
          0.25 * normPdf((x - (mu - sep)) / (se * 0.75)) +
          0.5 * normPdf((x - mu) / (se * 0.75)) +
          0.25 * normPdf((x - (mu + sep)) / (se * 0.75));
      } else {
        const delta = residSkew / Math.sqrt(1 + residSkew * residSkew);
        const omega = se / Math.sqrt(1 - (2 * delta * delta) / Math.PI);
        const xi = mu - omega * delta * Math.sqrt(2 / Math.PI);
        const u = (x - xi) / omega;
        d = (2 / omega) * normPdf(u) * normCdf(residSkew * u);
      }
      if (d > maxSamp) maxSamp = d;
      sampPts.push(d);
    }

    const sPath =
      `M${toX(xMin).toFixed(1)},152 ` +
      xs
        .map((x, idx) => `L${toX(x).toFixed(1)},${(152 - (sampPts[idx] / (maxSamp || 1)) * 52).toFixed(1)}`)
        .join(' ') +
      ` L${toX(xMax).toFixed(1)},152 Z`;

    return { popPath: pPath, sampPath: sPath, mapX: toX };
  }, [popType, sampleN, se]);

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="text-[11px] font-bold text-[#344b57] mb-1">
            1. Kształt populacji wyjściowej (μ = 50, σ = 12):
          </div>
          <div className="inline-flex rounded-lg border border-[#cfd8dd] bg-[#f8fafb] p-0.5 gap-0.5 w-full">
            <button
              type="button"
              onClick={() => setPopType('skewed')}
              className={`flex-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                popType === 'skewed' ? 'bg-[#253640] text-white' : 'text-[#475569]'
              }`}
            >
              Prawoskośna
            </button>
            <button
              type="button"
              onClick={() => setPopType('bimodal')}
              className={`flex-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                popType === 'bimodal' ? 'bg-[#253640] text-white' : 'text-[#475569]'
              }`}
            >
              Dwumodalna
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-[#344b57] mb-1">
            <span>2. Liczebność pojedynczej próby (n):</span>
            <span className="font-mono text-[#9a5508] bg-[#fef5e7] px-2 py-0.5 rounded border border-[#f4cc92]">
              n = {sampleN} → SE = {fmtPl(se)}
            </span>
          </div>
          <input
            type="range"
            min={2}
            max={64}
            step={1}
            value={sampleN}
            onChange={(e) => setSampleN(Number(e.target.value))}
            className="w-full accent-[#ef9421] cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-xl border border-[#dfe5e8] bg-white p-2.5">
        <svg viewBox="0 0 520 176" className="w-full h-auto block">
          {/* Population panel */}
          <text x="40" y="16" fontSize="10" fontWeight="700" fill="#475569">
            Populacja pojedynczych osób (stałe σ = 12,00)
          </text>
          <path d={popPath} fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
          <line x1="36" y1="70" x2="500" y2="70" stroke="#cbd5e1" />

          {/* Sampling distribution panel */}
          <text x="40" y="92" fontSize="10" fontWeight="700" fill="#1f5e54">
            Rozkład średnich z prób x̄ (n = {sampleN}, SE = {fmtPl(se)})
          </text>
          <path d={sampPath} fill="#99f6e4" fillOpacity="0.65" stroke="#1f5e54" strokeWidth="2.2" />
          <line x1="36" y1="152" x2="500" y2="152" stroke="#cbd5e1" />

          {/* True mu line across both panels */}
          <line
            x1={mapX(50)}
            y1="18"
            x2={mapX(50)}
            y2="154"
            stroke="#e28b1f"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          {[20, 35, 50, 65, 80].map((t) => (
            <text
              key={t}
              x={mapX(t)}
              y="168"
              textAnchor="middle"
              fontSize="10"
              fill={t === 50 ? '#9a5508' : '#64748b'}
              fontWeight={t === 50 ? '700' : '400'}
              fontFamily="monospace"
            >
              {t === 50 ? 'μ = 50' : t}
            </text>
          ))}
        </svg>
      </div>

      <div className="rounded-lg bg-[#ecf7f4]/80 border border-[#b5ded7] px-3.5 py-2.5 text-xs text-[#15453d] leading-relaxed flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
        <div>
          <strong>Centralne twierdzenie graniczne (CTG):</strong> Mimo że pojedyncze obserwacje na
          górze mają rozkład silnie {popType === 'skewed' ? 'prawoskośny' : 'dwumodalny'}, rozkład
          średnich z prób na dole dla <MathFormula math={`n = ${sampleN}`} />{' '}
          {sampleN >= 25
            ? 'układa się w wąski, symetryczny dzwon normalny wokół μ = 50'
            : 'dopiero stopniowo zbliża się do symetrii — zwiększ suwak n powyżej 30'}
          , a <strong>błąd standardowy średniej</strong> maleje do{' '}
          <MathFormula math={`SE = 12 / \\sqrt{${sampleN}} = ${fmtPl(se)}`} />.
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. LAB 4 MINI-SIM: 95% przedziały ufności w serii 20 replikacji
 * ========================================================================== */
const MiniSimLab4: React.FC = () => {
  const [sampleN, setSampleN] = useState<number>(20);
  const [confLevel, setConfLevel] = useState<95 | 99>(95);
  const [seedOffset, setSeedOffset] = useState<number>(1);

  const mu = 50;
  const sigma = 10;

  const { intervals, hitsCount, avgHalfWidth } = useMemo(() => {
    const rng = mulberry32(400 + seedOffset * 97);
    const alpha: 0.05 | 0.01 = confLevel === 99 ? 0.01 : 0.05;
    const tCrit = approxTCrit(sampleN - 1, alpha);

    const list: { mean: number; lo: number; hi: number; hits: boolean }[] = [];
    let hits = 0;
    let sumHalf = 0;

    for (let k = 0; k < 20; k++) {
      const pts: number[] = [];
      for (let i = 0; i < sampleN; i++) {
        pts.push(mu + randNormal(rng) * sigma);
      }
      const m = pts.reduce((a, b) => a + b, 0) / sampleN;
      const variance = pts.reduce((a, b) => a + (b - m) * (b - m), 0) / (sampleN - 1);
      const se = Math.sqrt(variance) / Math.sqrt(sampleN);
      const half = tCrit * se;
      const lo = m - half;
      const hi = m + half;
      const ok = lo <= mu && hi >= mu;
      if (ok) hits++;
      sumHalf += half;
      list.push({ mean: m, lo, hi, hits: ok });
    }

    return {
      intervals: list,
      hitsCount: hits,
      avgHalfWidth: sumHalf / 20,
    };
  }, [sampleN, confLevel, seedOffset]);

  const mapX = (x: number) => 36 + ((x - 32) / 36) * 456;

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-6">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#344b57] mb-1">
            <span>1. Liczebność próby w każdym badaniu (n):</span>
            <span className="font-mono text-[#9a5508] bg-[#fef5e7] px-2 py-0.5 rounded border border-[#f4cc92]">
              n = {sampleN} (margines ±{fmtPl(avgHalfWidth, 1)})
            </span>
          </div>
          <input
            type="range"
            min={8}
            max={90}
            step={2}
            value={sampleN}
            onChange={(e) => setSampleN(Number(e.target.value))}
            className="w-full accent-[#ef9421] cursor-pointer"
          />
        </div>

        <div className="sm:col-span-3">
          <div className="text-[11px] font-bold text-[#344b57] mb-1">2. Poziom ufności:</div>
          <div className="inline-flex rounded-lg border border-[#cfd8dd] bg-[#f8fafb] p-0.5 gap-0.5 w-full">
            {[95, 99].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setConfLevel(lvl as 95 | 99)}
                className={`flex-1 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                  confLevel === lvl ? 'bg-[#253640] text-white' : 'text-[#475569]'
                }`}
              >
                {lvl}% CI
              </button>
            ))}
          </div>
        </div>

        <div className="sm:col-span-3">
          <button
            type="button"
            onClick={() => setSeedOffset((s) => s + 1)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-xs font-bold transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#e28b1f]" />
            <span>Nowe 20 prób</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#dfe5e8] bg-white p-2.5">
        <svg viewBox="0 0 520 178" className="w-full h-auto block">
          <line x1="36" y1="154" x2="492" y2="154" stroke="#cbd5e1" />
          {[35, 40, 45, 50, 55, 60, 65].map((t) => (
            <text
              key={t}
              x={mapX(t)}
              y="168"
              textAnchor="middle"
              fontSize="10"
              fill={t === 50 ? '#9a5508' : '#64748b'}
              fontWeight={t === 50 ? '700' : '400'}
              fontFamily="monospace"
            >
              {t === 50 ? 'μ = 50' : t}
            </text>
          ))}

          {/* True mu line */}
          <line
            x1={mapX(50)}
            y1="8"
            x2={mapX(50)}
            y2="154"
            stroke="#e28b1f"
            strokeWidth="2"
            strokeDasharray="4 2"
          />

          {intervals.map((iv, idx) => {
            const y = 12 + idx * 7;
            const x1 = Math.max(18, mapX(iv.lo));
            const x2 = Math.min(505, mapX(iv.hi));
            const xm = mapX(iv.mean);
            const col = iv.hits ? '#2a7b6f' : '#dc2626';
            return (
              <g key={idx}>
                <line
                  x1={x1}
                  y1={y}
                  x2={x2}
                  y2={y}
                  stroke={col}
                  strokeWidth={iv.hits ? 1.8 : 2.4}
                />
                <circle cx={xm} cy={y} r="2.2" fill={col} />
              </g>
            );
          })}
        </svg>
        <div className="mt-1 pt-2 border-t border-[#eef2f4] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="text-[#1f5e54] font-semibold">
            Pokryło μ = 50: <strong>{hitsCount} z 20 przedziałów ({Math.round((hitsCount / 20) * 100)}%)</strong>
          </span>
          <span className="text-rose-700 font-semibold">
            Chybiło (czerwone, p &lt; {confLevel === 99 ? '0,01' : '0,05'}):{' '}
            <strong>{20 - hitsCount} z 20</strong>
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-[#ecf7f4]/80 border border-[#b5ded7] px-3.5 py-2.5 text-xs text-[#15453d] leading-relaxed flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
        <div>
          <strong>Interpretacja częstościowa:</strong> Parametr populacji <MathFormula math="\mu = 50" />{' '}
          stoi nieruchomo — w kolejnych replikacjach skaczą wyłącznie granice przedziałów z prób.
          Zwiększenie <MathFormula math="n" /> wyraźnie zwęża przedziały (zwiększa precyzję), lecz przy{' '}
          <strong>95% poziomie ufności</strong> przeciętnie 1 na 20 przedziałów (5%) nadal nie obejmuje{' '}
          <MathFormula math="\mu" />, co odpowiada <strong>błędowi I rodzaju</strong>.
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. LAB 5 MINI-SIM: Test t dla prób niezależnych — sygnał, szum i moc (1 − β)
 * ========================================================================== */
const MiniSimLab5: React.FC = () => {
  const [cohenD, setCohenD] = useState<number>(0.5);
  const [groupN, setGroupN] = useState<number>(30);

  const { h0Path, h1Path, powerPath, betaPath, tCrit, powerPct, betaPct, mapX } = useMemo(() => {
    const df = 2 * groupN - 2;
    const tc = approxTCrit(df, 0.05);
    const ncp = cohenD * Math.sqrt(groupN / 2); // non-centrality parameter

    // Power approximation for two-sided t-test
    const pwr = 1 - normCdf(tc - ncp) + normCdf(-tc - ncp);
    const pwrClamped = Math.max(0.05, Math.min(0.999, cohenD === 0 ? 0.05 : pwr));

    const W = 520;
    const padL = 28;
    const padR = 20;
    const baseY = 142;
    const scaleH = 275;
    const tMin = -3.6;
    const tMax = 6.8;
    const toX = (t: number) => padL + ((t - tMin) / (tMax - tMin)) * (W - padL - padR);
    const toY = (d: number) => baseY - d * scaleH;

    const xs: number[] = [];
    for (let i = 0; i <= 160; i++) xs.push(tMin + (i / 160) * (tMax - tMin));

    const h0Pts = xs.map((t, i) => `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(normPdf(t)).toFixed(1)}`);
    const h1Pts = xs.map(
      (t, i) => `${i === 0 ? 'M' : 'L'}${toX(t).toFixed(1)},${toY(normPdf(t - ncp)).toFixed(1)}`
    );

    const pwrXs = xs.filter((t) => t >= tc);
    const pPath =
      pwrXs.length > 1
        ? `M${toX(tc).toFixed(1)},${baseY} ` +
          pwrXs.map((t) => `L${toX(t).toFixed(1)},${toY(normPdf(t - ncp)).toFixed(1)}`).join(' ') +
          ` L${toX(pwrXs[pwrXs.length - 1]).toFixed(1)},${baseY} Z`
        : '';

    const betaXs = xs.filter((t) => t >= -tc && t <= tc);
    const bPath =
      betaXs.length > 1 && cohenD > 0
        ? `M${toX(-tc).toFixed(1)},${baseY} ` +
          betaXs.map((t) => `L${toX(t).toFixed(1)},${toY(normPdf(t - ncp)).toFixed(1)}`).join(' ') +
          ` L${toX(tc).toFixed(1)},${baseY} Z`
        : '';

    return {
      h0Path: h0Pts.join(' '),
      h1Path: h1Pts.join(' '),
      powerPath: pPath,
      betaPath: bPath,
      tCrit: tc,
      powerPct: pwrClamped * 100,
      betaPct: (1 - pwrClamped) * 100,
      mapX: toX,
    };
  }, [cohenD, groupN]);

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-[#344b57] mb-1">
            <span>1. Wielkość efektu w populacji (d Cohena):</span>
            <span className="font-mono text-[#9a5508] bg-[#fef5e7] px-2 py-0.5 rounded border border-[#f4cc92]">
              d = {fmtPl(cohenD)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={cohenD}
            onChange={(e) => setCohenD(Number(e.target.value))}
            className="w-full accent-[#ef9421] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-[#344b57] mb-1">
            <span>2. Liczebność pojedynczej grupy (n):</span>
            <span className="font-mono text-[#1f5e54] bg-[#ecf7f4] px-2 py-0.5 rounded border border-[#84c5ba]">
              n = {groupN} (N = {groupN * 2})
            </span>
          </div>
          <input
            type="range"
            min={15}
            max={120}
            step={1}
            value={groupN}
            onChange={(e) => setGroupN(Number(e.target.value))}
            className="w-full accent-[#2a7b6f] cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-xl border border-[#dfe5e8] bg-white p-2.5">
        <svg viewBox="0 0 520 168" className="w-full h-auto block">
          <line x1="28" y1="142" x2="500" y2="142" stroke="#cbd5e1" />
          {[-2, 0, 2, 4, 6].map((tk) => (
            <text
              key={tk}
              x={mapX(tk)}
              y="158"
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
              fontFamily="monospace"
            >
              t = {tk}
            </text>
          ))}

          {betaPath && <path d={betaPath} fill="#fde68a" opacity="0.55" />}
          {powerPath && <path d={powerPath} fill="#6ee7b7" opacity="0.65" />}

          <path d={h0Path} fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <path d={h1Path} fill="none" stroke="#1f5e54" strokeWidth="2.4" />

          {/* Critical t lines */}
          <line
            x1={mapX(tCrit)}
            y1="16"
            x2={mapX(tCrit)}
            y2="142"
            stroke="#dc2626"
            strokeWidth="1.8"
          />
          <line
            x1={mapX(-tCrit)}
            y1="16"
            x2={mapX(-tCrit)}
            y2="142"
            stroke="#dc2626"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <text
            x={mapX(tCrit) + 4}
            y="24"
            fontSize="10"
            fontWeight="700"
            fill="#dc2626"
            fontFamily="monospace"
          >
            +t_kryt = {fmtPl(tCrit)}
          </text>
        </svg>

        <div className="mt-1 pt-2 border-t border-[#eef2f4] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="text-[#475569]">
            Poziom istotności: <strong>α = 0,05</strong> (df = {2 * groupN - 2})
          </span>
          {cohenD === 0 ? (
            <span className="text-rose-700 font-semibold">
              Brak efektu (H₀ prawdziwa) → fałszywe alarmy: 5,0%
            </span>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-amber-800 font-semibold">
                Błąd II rodzaju (β): <strong>{fmtPl(betaPct, 1)}%</strong>
              </span>
              <span
                className={`font-bold px-2 py-0.5 rounded ${
                  powerPct >= 80
                    ? 'bg-[#ecf7f4] text-[#15453d] border border-[#84c5ba]'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                Moc (1 − β): {fmtPl(powerPct, 1)}%
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-lg bg-[#ecf7f4]/80 border border-[#b5ded7] px-3.5 py-2.5 text-xs text-[#15453d] leading-relaxed flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
        <div>
          {cohenD === 0 ? (
            <>
              <strong>Prawdziwa H₀ (d = 0,00):</strong> Oba rozkłady całkowicie się pokrywają. Mimo braku
              efektu dokładnie <strong>5% prób</strong> przekroczy czerwone linie{' '}
              <MathFormula math="\pm t_{\text{kryt}}" />, dając wynik fałszywie istotny (błąd I rodzaju).
            </>
          ) : powerPct < 80 ? (
            <>
              <strong>Niewystarczająca moc ({fmtPl(powerPct, 0)}% &lt; 80%):</strong> Przy{' '}
              <MathFormula math={`d = ${fmtPl(cohenD)}`} /> oraz <MathFormula math={`n = ${groupN}`} />{' '}
              rozkłady <MathFormula math="H_0" /> i <MathFormula math="H_1" /> silnie na siebie zachodzą
              — aż <strong>{fmtPl(betaPct, 0)}% badań</strong> przeoczy istniejący efekt (żółte pole{' '}
              <MathFormula math="\beta" />). Zwiększ liczebność <MathFormula math="n" />!
            </>
          ) : (
            <>
              <strong>Dobra moc statystyczna ({fmtPl(powerPct, 0)}% ≥ 80%):</strong> Liczebność{' '}
              <MathFormula math={`n = ${groupN}`} /> na grupę skutecznie rozdziela sygnał (
              <MathFormula math="H_1" />) od szumu (<MathFormula math="H_0" />), dając wysoką szansę
              wykrycia efektu <MathFormula math={`d = ${fmtPl(cohenD)}`} />.
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 6. LAB 6 MINI-SIM: Korelacja r Pearsona, R² i pojedyncza wartość odstająca
 * ========================================================================== */
const MiniSimLab6: React.FC = () => {
  const [targetR, setTargetR] = useState<number>(-0.65);
  const [hasOutlier, setHasOutlier] = useState<boolean>(false);

  const { points, rVal, r2Pct, rhoVal, linePts } = useMemo(() => {
    const rng = mulberry32(606);
    const xs: number[] = [];
    const ys: number[] = [];

    for (let i = 0; i < 42; i++) {
      const z1 = randNormal(rng);
      const z2 = randNormal(rng);
      const yCorr = targetR * z1 + Math.sqrt(Math.max(0, 1 - targetR * targetR)) * z2;
      const x = Math.max(10, Math.min(44, 26 + z1 * 6.5));
      const y = Math.max(4, Math.min(39, 24 + yCorr * 6.2));
      xs.push(x);
      ys.push(y);
    }

    const pts: { x: number; y: number; isOutlier?: boolean }[] = xs.map((x, idx) => ({
      x,
      y: ys[idx],
    }));

    if (hasOutlier) {
      // Skrajna obserwacja przełamująca kierunek zależności
      const ox = 44;
      const oy = targetR <= 0 ? 39 : 4;
      xs.push(ox);
      ys.push(oy);
      pts.push({ x: ox, y: oy, isOutlier: true });
    }

    const r = pearsonR(xs, ys);
    const rho = spearmanRho(xs, ys);

    const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
    const my = ys.reduce((a, b) => a + b, 0) / ys.length;
    let num = 0;
    let den = 0;
    for (let i = 0; i < xs.length; i++) {
      num += (xs[i] - mx) * (ys[i] - my);
      den += (xs[i] - mx) * (xs[i] - mx);
    }
    const b1 = den === 0 ? 0 : num / den;
    const b0 = my - b1 * mx;

    return {
      points: pts,
      rVal: r,
      r2Pct: r * r * 100,
      rhoVal: rho,
      linePts: { x1: 9, y1: b0 + b1 * 9, x2: 45, y2: b0 + b1 * 45 },
    };
  }, [targetR, hasOutlier]);

  const mapX = (x: number) => 42 + ((x - 8) / 38) * 452;
  const mapY = (y: number) => 148 - ((y - 2) / 40) * 130;

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-7">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#344b57] mb-1">
            <span>1. Korelacja bazowa w próbie (np. lęk AMAS a wynik testu):</span>
            <span className="font-mono text-[#9a5508] bg-[#fef5e7] px-2 py-0.5 rounded border border-[#f4cc92]">
              r_bazowe = {targetR > 0 ? '+' : ''}
              {fmtPl(targetR)}
            </span>
          </div>
          <input
            type="range"
            min={-0.9}
            max={0.9}
            step={0.05}
            value={targetR}
            onChange={(e) => setTargetR(Number(e.target.value))}
            className="w-full accent-[#ef9421] cursor-pointer"
          />
        </div>

        <div className="sm:col-span-5">
          <button
            type="button"
            onClick={() => setHasOutlier((v) => !v)}
            className={`w-full px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
              hasOutlier
                ? 'bg-rose-600 text-white border-rose-700'
                : 'bg-[#f8fafb] hover:bg-[#eef2f5] text-[#253640] border-[#cfd8dd]'
            }`}
          >
            {hasOutlier ? '✓ Wartość odstająca aktywna (usuń)' : '+ Dodaj 1 wartość odstającą'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#dfe5e8] bg-white p-2.5">
        <svg viewBox="0 0 520 172" className="w-full h-auto block">
          <line x1="42" y1="148" x2="496" y2="148" stroke="#cbd5e1" />
          <line x1="42" y1="16" x2="42" y2="148" stroke="#cbd5e1" />
          <text x="268" y="166" textAnchor="middle" fontSize="10" fill="#64748b">
            Predyktor X (np. lęk matematyczny AMAS)
          </text>
          <text
            x="14"
            y="84"
            textAnchor="middle"
            fontSize="10"
            fill="#64748b"
            transform="rotate(-90 14 84)"
          >
            Wynik Y
          </text>

          {/* Regression trend line */}
          <line
            x1={mapX(linePts.x1)}
            y1={Math.max(14, Math.min(148, mapY(linePts.y1)))}
            x2={mapX(linePts.x2)}
            y2={Math.max(14, Math.min(148, mapY(linePts.y2)))}
            stroke={hasOutlier ? '#dc2626' : '#ef9421'}
            strokeWidth="2.3"
          />

          {points.map((p, idx) =>
            p.isOutlier ? (
              <g key={idx}>
                <circle
                  cx={mapX(p.x)}
                  cy={mapY(p.y)}
                  r="6"
                  fill="#dc2626"
                  stroke="#fee2e2"
                  strokeWidth="2.5"
                />
                <text
                  x={mapX(p.x) - 8}
                  y={mapY(p.y) + (p.y > 20 ? 15 : -9)}
                  textAnchor="end"
                  fontSize="10"
                  fontWeight="700"
                  fill="#dc2626"
                >
                  Wartość odstająca!
                </text>
              </g>
            ) : (
              <circle
                key={idx}
                cx={mapX(p.x)}
                cy={mapY(p.y)}
                r="3.2"
                fill="#253640"
                opacity="0.78"
              />
            )
          )}
        </svg>

        <div className="mt-1 pt-2 border-t border-[#eef2f4] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span>
            r Pearsona: <strong className="font-mono text-[#1a262d]">{fmtPl(rVal)}</strong>
          </span>
          <span>
            Wspólna wariancja R²:{' '}
            <strong className="font-mono text-[#9a5508]">{fmtPl(r2Pct, 1)}%</strong>
          </span>
          <span>
            ρ Spearmana (rangowe):{' '}
            <strong className="font-mono text-[#1f5e54]">{fmtPl(rhoVal)}</strong>
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-[#ecf7f4]/80 border border-[#b5ded7] px-3.5 py-2.5 text-xs text-[#15453d] leading-relaxed flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
        <div>
          {hasOutlier ? (
            <>
              <strong>Wrażliwość na wartość odstającą:</strong> Jedna skrajna obserwacja (czerwony
              punkt) gwałtownie zmieniła parametryczne <MathFormula math={`r = ${fmtPl(rVal)}`} />,
              podczas gdy oparty na rangach współczynnik Spearmana pozostał znacznie bliżej głównego
              trendu (<MathFormula math={`\\rho = ${fmtPl(rhoVal)}`} />). Zawsze oglądaj wykres
              rozrzutu przed interpretacją <MathFormula math="r" />!
            </>
          ) : (
            <>
              <strong>Relacja r oraz R²:</strong> Współczynnik{' '}
              <MathFormula math={`r = ${fmtPl(rVal)}`} /> oznacza, że obie zmienne dzielą{' '}
              <strong>{fmtPl(r2Pct, 1)}% wspólnej wariancji</strong> (
              <MathFormula math={`R^2 = (${fmtPl(rVal)})^2`} />
              ), a pozostałe {fmtPl(100 - r2Pct, 1)}% zmienności wynika z innych czynników i błędu
              pomiaru.
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 7. LAB 7 MINI-SIM: Regresja MNK, reszty e_i oraz obserwacja wpływowa (Cook)
 * ========================================================================== */
const MiniSimLab7: React.FC = () => {
  const [hasInfluential, setHasInfluential] = useState<boolean>(false);
  const [userSlope, setUserSlope] = useState<number | null>(null); // null = auto OLS

  const { pts, olsB0, olsB1, cleanB0, cleanB1, activeB0, activeB1, sse, minSse, maxCookD } =
    useMemo(() => {
      const basePts = [
        { x: 1.4, y: 3.9 },
        { x: 1.9, y: 4.5 },
        { x: 2.3, y: 4.2 },
        { x: 2.8, y: 4.9 },
        { x: 3.2, y: 5.3 },
        { x: 3.6, y: 5.0 },
        { x: 4.1, y: 5.6 },
        { x: 4.5, y: 5.9 },
        { x: 5.0, y: 6.1 },
        { x: 5.4, y: 6.5 },
      ];

      const fitOls = (arr: { x: number; y: number }[]) => {
        const n = arr.length;
        const mx = arr.reduce((s, p) => s + p.x, 0) / n;
        const my = arr.reduce((s, p) => s + p.y, 0) / n;
        let num = 0;
        let den = 0;
        for (const p of arr) {
          num += (p.x - mx) * (p.y - my);
          den += (p.x - mx) * (p.x - mx);
        }
        const b1 = num / den;
        const b0 = my - b1 * mx;
        return { b0, b1, mx, my, sxx: den };
      };

      const clean = fitOls(basePts);
      const allPts: { x: number; y: number; influential?: boolean }[] = [...basePts];
      if (hasInfluential) {
        allPts.push({ x: 6.8, y: 2.4, influential: true });
      }

      const ols = fitOls(allPts);
      const b1 = userSlope !== null ? userSlope : ols.b1;
      const b0 = ols.my - b1 * ols.mx;

      const calcSse = (ic: number, sl: number) =>
        allPts.reduce((s, p) => {
          const e = p.y - (ic + sl * p.x);
          return s + e * e;
        }, 0);

      const minVal = calcSse(ols.b0, ols.b1);
      const curVal = calcSse(b0, b1);

      // Exact Cook's D for OLS model
      const mse = minVal / (allPts.length - 2);
      let maxD = 0;
      for (const p of allPts) {
        const h = 1 / allPts.length + Math.pow(p.x - ols.mx, 2) / ols.sxx;
        const e = p.y - (ols.b0 + ols.b1 * p.x);
        const d = (e * e) / (2 * mse) * (h / Math.pow(1 - h, 2));
        if (d > maxD) maxD = d;
      }

      return {
        pts: allPts,
        olsB0: ols.b0,
        olsB1: ols.b1,
        cleanB0: clean.b0,
        cleanB1: clean.b1,
        activeB0: b0,
        activeB1: b1,
        sse: curVal,
        minSse: minVal,
        maxCookD: maxD,
      };
    }, [hasInfluential, userSlope]);

  const mapX = (x: number) => 44 + ((x - 0.8) / 6.5) * 450;
  const mapY = (y: number) => 148 - ((y - 1.8) / 5.4) * 130;

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-6">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#344b57] mb-1">
            <span>1. Nachylenie prostej b₁ (sprawdź ręcznie lub MNK):</span>
            <span className="font-mono text-[#9a5508] bg-[#fef5e7] px-2 py-0.5 rounded border border-[#f4cc92]">
              b₁ = {fmtPl(activeB1)}
            </span>
          </div>
          <input
            type="range"
            min={-0.3}
            max={0.9}
            step={0.02}
            value={Number(activeB1.toFixed(2))}
            onChange={(e) => setUserSlope(Number(e.target.value))}
            className="w-full accent-[#ef9421] cursor-pointer"
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="button"
            onClick={() => setUserSlope(null)}
            className="w-full px-2.5 py-1.5 rounded-lg bg-[#253640] hover:bg-[#1a262d] text-white text-xs font-bold cursor-pointer"
          >
            Optimum MNK
          </button>
        </div>

        <div className="sm:col-span-4">
          <button
            type="button"
            onClick={() => {
              setHasInfluential((v) => !v);
              setUserSlope(null);
            }}
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
              hasInfluential
                ? 'bg-rose-600 text-white border-rose-700'
                : 'bg-[#f8fafb] hover:bg-[#eef2f5] text-[#253640] border-[#cfd8dd]'
            }`}
          >
            {hasInfluential ? '✓ Punkt Cooka D > 0,5 (usuń)' : '+ Punkt o dużej odl. Cooka'}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#dfe5e8] bg-white p-2.5">
        <svg viewBox="0 0 520 170" className="w-full h-auto block">
          <line x1="44" y1="148" x2="496" y2="148" stroke="#cbd5e1" />
          <line x1="44" y1="16" x2="44" y2="148" stroke="#cbd5e1" />

          {/* Clean reference OLS line when influential point is active */}
          {hasInfluential && (
            <line
              x1={mapX(1.0)}
              y1={mapY(cleanB0 + cleanB1 * 1.0)}
              x2={mapX(7.0)}
              y2={mapY(cleanB0 + cleanB1 * 7.0)}
              stroke="#94a3b8"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
          )}

          {/* Residuals e_i */}
          {pts.map((p, idx) => {
            const yHat = activeB0 + activeB1 * p.x;
            return (
              <line
                key={`res-${idx}`}
                x1={mapX(p.x)}
                y1={mapY(p.y)}
                x2={mapX(p.x)}
                y2={Math.max(14, Math.min(148, mapY(yHat)))}
                stroke={p.influential ? '#dc2626' : '#0284c7'}
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
            );
          })}

          {/* Active line */}
          <line
            x1={mapX(1.0)}
            y1={Math.max(14, Math.min(148, mapY(activeB0 + activeB1 * 1.0)))}
            x2={mapX(7.0)}
            y2={Math.max(14, Math.min(148, mapY(activeB0 + activeB1 * 7.0)))}
            stroke={hasInfluential ? '#dc2626' : '#2a7b6f'}
            strokeWidth="2.4"
          />

          {pts.map((p, idx) => (
            <circle
              key={idx}
              cx={mapX(p.x)}
              cy={mapY(p.y)}
              r={p.influential ? 6 : 3.8}
              fill={p.influential ? '#dc2626' : '#253640'}
              stroke="#fff"
              strokeWidth="1.2"
            />
          ))}
        </svg>

        <div className="mt-1 pt-2 border-t border-[#eef2f4] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="font-mono text-[#1a262d]">
            Ŷ = {fmtPl(activeB0)} {activeB1 >= 0 ? '+' : '−'} {fmtPl(Math.abs(activeB1))}·X
          </span>
          <span>
            Suma kwadratów reszt ∑eᵢ²:{' '}
            <strong className="font-mono text-[#0369a1]">{fmtPl(sse)}</strong>{' '}
            <span className="text-[#64748b]">(minimum MNK: {fmtPl(minSse)})</span>
          </span>
          <span className={maxCookD > 0.5 ? 'text-rose-700 font-bold' : 'text-[#1f5e54]'}>
            max D Cooka = {fmtPl(maxCookD)}
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-[#ecf7f4]/80 border border-[#b5ded7] px-3.5 py-2.5 text-xs text-[#15453d] leading-relaxed flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
        <div>
          {hasInfluential ? (
            <>
              <strong>Obserwacja wpływowa (D Cooka = {fmtPl(maxCookD)} &gt; 0,50):</strong> Punkt na
              prawym skraju ma jednocześnie wysoką dźwignię (<MathFormula math="h_i" />) i dużą
              resztę, więc „ciągnie” prostą MNK w dół (z <MathFormula math={`b_1 = ${fmtPl(cleanB1)}`} />{' '}
              aż do <MathFormula math={`b_1 = ${fmtPl(olsB1)}`} />; szara linia przerywana to model bez
              tego punktu).
            </>
          ) : (
            <>
              <strong>Zasada najmniejszych kwadratów (MNK):</strong> Przerywane pionowe odcinki to{' '}
              <strong>reszty modelu</strong> (<MathFormula math="e_i = y_i - \hat{y}_i" />). Każde
              odchylenie suwaka od estymatora MNK (<MathFormula math={`b_1 = ${fmtPl(olsB1)}`} />)
              natychmiast powiększa sumę kwadratów reszt <MathFormula math="\sum e_i^2" />.
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 8. LAB 5 POWER MINI-SIM: Niewystarczająca moc i „klątwa zwycięzcy”
 * ========================================================================== */
const MiniSimLab5Power: React.FC = () => {
  const [groupN, setGroupN] = useState<number>(16);
  const [trueDelta, setTrueDelta] = useState<0.3 | 0.5>(0.3);

  const { curvePath, sigPath, dCrit, powerPct, expectedPublishedD, exaggeration, mapX } =
    useMemo(() => {
      const df = 2 * groupN - 2;
      const seD = Math.sqrt(2 / groupN);
      const tCrit = approxTCrit(df, 0.05);
      const dc = tCrit * seD; // minimum observed |d| required for p < 0.05

      const W = 520;
      const padL = 28;
      const padR = 20;
      const baseY = 142;
      const dMin = -0.6;
      const dMax = 1.6;
      const toX = (d: number) => padL + ((d - dMin) / (dMax - dMin)) * (W - padL - padR);

      const xs: number[] = [];
      const ys: number[] = [];
      let maxY = 0;
      let sigWeight = 0;
      let sigWeightedSum = 0;
      let totalWeight = 0;

      for (let i = 0; i <= 180; i++) {
        const d = dMin + (i / 180) * (dMax - dMin);
        const dens = normPdf((d - trueDelta) / seD) / seD;
        xs.push(d);
        ys.push(dens);
        if (dens > maxY) maxY = dens;
        totalWeight += dens;
        if (d >= dc) {
          sigWeight += dens;
          sigWeightedSum += d * dens;
        }
      }

      const toY = (dens: number) => baseY - (dens / (maxY * 1.12)) * 116;
      const cPts = xs.map((d, i) => `${i === 0 ? 'M' : 'L'}${toX(d).toFixed(1)},${toY(ys[i]).toFixed(1)}`);

      const sigPairs = xs.map((d, i) => ({ d, y: ys[i] })).filter((p) => p.d >= dc);
      const sPath =
        sigPairs.length > 1
          ? `M${toX(dc).toFixed(1)},${baseY} ` +
            sigPairs.map((p) => `L${toX(p.d).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ') +
            ` L${toX(sigPairs[sigPairs.length - 1].d).toFixed(1)},${baseY} Z`
          : '';

      const pwr = 1 - normCdf((dc - trueDelta) / seD) + normCdf((-dc - trueDelta) / seD);
      const pubD = sigWeight > 0 ? sigWeightedSum / sigWeight : dc;

      return {
        curvePath: cPts.join(' '),
        sigPath: sPath,
        dCrit: dc,
        powerPct: Math.max(5, Math.min(99.9, pwr * 100)),
        expectedPublishedD: pubD,
        exaggeration: pubD / trueDelta,
        mapX: toX,
      };
    }, [groupN, trueDelta]);

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-5">
          <div className="text-[11px] font-bold text-[#344b57] mb-1">
            1. Prawdziwy efekt w populacji (δ):
          </div>
          <div className="inline-flex rounded-lg border border-[#cfd8dd] bg-[#f8fafb] p-0.5 gap-0.5 w-full">
            {[
              { v: 0.3, label: 'Mały (δ = 0,30)' },
              { v: 0.5, label: 'Umiarkowany (δ = 0,50)' },
            ].map((o) => (
              <button
                key={o.v}
                type="button"
                onClick={() => setTrueDelta(o.v as 0.3 | 0.5)}
                className={`flex-1 py-1 px-2 rounded-md text-[11px] font-semibold cursor-pointer ${
                  trueDelta === o.v ? 'bg-[#253640] text-white' : 'text-[#475569]'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sm:col-span-7">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#344b57] mb-1">
            <span>2. Liczebność pojedynczej grupy (n):</span>
            <span className="font-mono text-[#9a5508] bg-[#fef5e7] px-2 py-0.5 rounded border border-[#f4cc92]">
              n = {groupN} na grupę (moc: {fmtPl(powerPct, 0)}%)
            </span>
          </div>
          <input
            type="range"
            min={12}
            max={180}
            step={2}
            value={groupN}
            onChange={(e) => setGroupN(Number(e.target.value))}
            className="w-full accent-[#ef9421] cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-xl border border-[#dfe5e8] bg-white p-2.5">
        <svg viewBox="0 0 520 168" className="w-full h-auto block">
          <line x1="28" y1="142" x2="500" y2="142" stroke="#cbd5e1" />
          {[-0.5, 0, 0.3, 0.5, 1.0, 1.5].map((tk) => (
            <text
              key={tk}
              x={mapX(tk)}
              y="158"
              textAnchor="middle"
              fontSize="10"
              fill={tk === trueDelta ? '#1f5e54' : '#64748b'}
              fontWeight={tk === trueDelta ? '700' : '400'}
              fontFamily="monospace"
            >
              {fmtPl(tk, 1)}
            </text>
          ))}

          {sigPath && <path d={sigPath} fill="#fde9cb" opacity="0.9" />}
          <path d={curvePath} fill="none" stroke="#253640" strokeWidth="2.3" />

          {/* True delta */}
          <line
            x1={mapX(trueDelta)}
            y1="20"
            x2={mapX(trueDelta)}
            y2="142"
            stroke="#2a7b6f"
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <text x={mapX(trueDelta)} y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1f5e54">
            δ = {fmtPl(trueDelta)}
          </text>

          {/* Significance threshold d_crit */}
          <line
            x1={mapX(dCrit)}
            y1="20"
            x2={mapX(dCrit)}
            y2="142"
            stroke="#dc2626"
            strokeWidth="2"
          />
          <text
            x={Math.min(458, mapX(dCrit) + 5)}
            y="28"
            fontSize="10"
            fontWeight="700"
            fill="#dc2626"
          >
            próg p &lt; 0,05 (d ≥ {fmtPl(dCrit)})
          </text>
        </svg>

        <div className="mt-1 pt-2 border-t border-[#eef2f4] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span>
            Prawdziwe δ = <strong>{fmtPl(trueDelta)}</strong>
          </span>
          <span>
            Średni „istotny” efekt w publikacjach:{' '}
            <strong className="text-rose-700 font-mono">
              d̄_istotne ≈ {fmtPl(expectedPublishedD)} ({fmtPl(exaggeration, 1)}× zawyżenie)
            </strong>
          </span>
        </div>
      </div>

      <div className="rounded-lg bg-[#ecf7f4]/80 border border-[#b5ded7] px-3.5 py-2.5 text-xs text-[#15453d] leading-relaxed flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#2a7b6f] shrink-0 mt-0.5" />
        <div>
          <strong>Mechanizm „klątwy zwycięzcy”:</strong> Przy <MathFormula math={`n = ${groupN}`} />{' '}
          próg istotności <MathFormula math="p < 0{,}05" /> wymaga zaobserwowania efektu co najmniej{' '}
          <MathFormula math={`d \\ge ${fmtPl(dCrit)}`} />. Jeśli do czasopism trafiają wyłącznie
          wyniki istotne (pomarańczowy ogon), publikowana literatura zawyża prawdziwy efekt{' '}
          <strong>{fmtPl(exaggeration, 1)}-krotnie</strong>! Dopiero duża próba (przesuń{' '}
          <MathFormula math="n" /> w prawo) redukuje to obciążenie.
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * METADATA & SHELL WRAPPER
 * ========================================================================== */
const MINI_SIM_META: Record<
  KonspektMiniSimId,
  {
    labNumber: PortalTabNumber;
    tutorialId: string;
    badge: string;
    title: string;
    goal: string;
    fullLabLabel: string;
  }
> = {
  'lab-3': {
    labNumber: 3,
    tutorialId: 'lab-3',
    badge: 'Mini-symulacja · Laboratorium 3',
    title: 'Rozkład normalny, skośność oraz wynik standaryzowany z',
    goal: 'Przesuń wynik X oraz zmień asymetrię rozkładu, aby zobaczyć na żywo zachowanie średniej (M), mediany (Me), dominanty (Mo) i odsetka populacji w ogonie.',
    fullLabLabel: 'Otwórz pełne laboratorium (Lab 3: Rozkłady i Q–Q) →',
  },
  'lab-1': {
    labNumber: 1,
    tutorialId: 'lab-1',
    badge: 'Mini-symulacja · Laboratorium 1',
    title: 'Wykres skrzynkowy kontra wykres wiolinowy i surowe punkty',
    goal: 'Porównaj dwie grupy o zbliżonej średniej i sprawdź, co ukrywa sam wykres skrzynkowy przed włączeniem wykresu wiolinowego oraz punktów z rozproszeniem.',
    fullLabLabel: 'Otwórz pełne laboratorium (Lab 1: Statystyki opisowe) →',
  },
  'lab-2': {
    labNumber: 2,
    tutorialId: 'lab-2',
    badge: 'Mini-symulacja · Laboratorium 2',
    title: 'Centralne twierdzenie graniczne (CTG) i błąd standardowy SE',
    goal: 'Zwiększaj liczebność próby n losowanej z populacji skośnej lub dwumodalnej i obserwuj wyłanianie się normalnego rozkładu średnich.',
    fullLabLabel: 'Otwórz pełne laboratorium (Lab 2: Twierdzenie graniczne) →',
  },
  'lab-4': {
    labNumber: 4,
    tutorialId: 'lab-4',
    badge: 'Mini-symulacja · Laboratorium 4',
    title: '95% przedziały ufności w serii 20 niezależnych badań',
    goal: 'Zmieniaj liczebność próby n i losuj kolejne serie badań, aby zobaczyć różnicę między szerokością przedziału (precyzją) a częstością pokrycia parametru μ.',
    fullLabLabel: 'Otwórz pełne laboratorium (Lab 4: Przedziały ufności) →',
  },
  'lab-5': {
    labNumber: 5,
    tutorialId: 'lab-5',
    badge: 'Mini-symulacja · Laboratorium 5',
    title: 'Test t dla prób niezależnych: wielkość efektu d, próba n i moc testu',
    goal: 'Dopasuj wielkość efektu d Cohena oraz liczebność grupy n, aby uzyskać co najmniej 80% mocy statystycznej (1 − β) przy α = 0,05.',
    fullLabLabel: 'Otwórz pełne laboratorium (Lab 5: Test t i moc) →',
  },
  'lab-6': {
    labNumber: 6,
    tutorialId: 'lab-6',
    badge: 'Mini-symulacja · Laboratorium 6',
    title: 'Korelacja r Pearsona, wspólna wariancja R² i wartość odstająca',
    goal: 'Sprawdź kształt chmury punktów dla różnych wartości r oraz zobacz, jak pojedyncza wartość odstająca zniekształca r Pearsona w porównaniu z ρ Spearmana.',
    fullLabLabel: 'Otwórz pełne laboratorium (Lab 6: Korelacja) →',
  },
  'lab-7': {
    labNumber: 7,
    tutorialId: 'lab-7',
    badge: 'Mini-symulacja · Laboratorium 7',
    title: 'Regresja liniowa MNK, reszty modelu i odległość Cooka',
    goal: 'Poruszaj nachyleniem prostej, aby wyczuć minimum sumy kwadratów reszt (MNK), oraz włącz obserwację wpływową o dużej odległości Cooka.',
    fullLabLabel: 'Otwórz pełne laboratorium (Lab 7: Regresja 2D i 3D) →',
  },
  'lab-5-power': {
    labNumber: 5,
    tutorialId: 'lab-5-power',
    badge: 'Mini-symulacja · Analiza mocy (Lab 5)',
    title: 'Badanie o niewystarczającej mocy i przeszacowanie wielkości efektu',
    goal: 'Sprawdź, jak mała liczebność grupy n przy rzeczywistym efekcie δ = 0,30 zawyża próg istotności i prowadzi do publikowania przeszacowanych efektów.',
    fullLabLabel: 'Otwórz pełne laboratorium (Lab 5: Analiza mocy) →',
  },
};

export const InlineKonspektMiniSim: React.FC<InlineKonspektMiniSimProps> = ({
  simId,
  onSelectTab,
  onLaunchLabTutorial,
}) => {
  const meta = MINI_SIM_META[simId];
  if (!meta) return null;

  return (
    <section
      id={`samouczek-${simId}`}
      aria-label={meta.title}
      className="my-6 rounded-2xl border border-[#cfd8dd] bg-[#f8fafb] overflow-hidden shadow-2xs"
    >
      {/* Header */}
      <div className="px-4 sm:px-5 py-3.5 bg-white border-b border-[#e5eaed]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#9a5508]">
            <Sliders className="w-3.5 h-3.5 text-[#e28b1f]" />
            <span>{meta.badge} · Tryb podstawowy</span>
          </span>
        </div>
        <h3 className="text-sm sm:text-base font-extrabold text-[#1a262d] leading-snug">
          {meta.title}
        </h3>
        <p className="mt-1 text-xs text-[#475569] leading-relaxed flex items-start gap-1.5">
          <Target className="w-3.5 h-3.5 text-[#2a7b6f] shrink-0 mt-0.5" />
          <span>
            <strong className="text-[#253640]">Cel dydaktyczny:</strong> {meta.goal}
          </span>
        </p>
      </div>

      {/* Interactive Widget Body */}
      <div className="p-4 sm:p-5">
        {simId === 'lab-3' && <MiniSimLab3 />}
        {simId === 'lab-1' && <MiniSimLab1 />}
        {simId === 'lab-2' && <MiniSimLab2 />}
        {simId === 'lab-4' && <MiniSimLab4 />}
        {simId === 'lab-5' && <MiniSimLab5 />}
        {simId === 'lab-6' && <MiniSimLab6 />}
        {simId === 'lab-7' && <MiniSimLab7 />}
        {simId === 'lab-5-power' && <MiniSimLab5Power />}
      </div>

      {/* Footer Links to Full Laboratory */}
      <div className="px-4 sm:px-5 py-3 bg-white border-t border-[#e5eaed] flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-[#64748b]">
          Chcesz przetestować wszystkie parametry, własne scenariusze i surowe dane?
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onLaunchLabTutorial(meta.labNumber, meta.tutorialId, 0)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fef5e7] hover:bg-[#fde9cb] text-[#9a5508] border border-[#f4cc92] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Gamepad2 className="w-3.5 h-3.5 text-[#e28b1f]" />
            <span>Samouczek krok po kroku</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectTab(meta.labNumber);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#253640] hover:bg-[#1a262d] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <FlaskConical className="w-3.5 h-3.5 text-[#f4cc92]" />
            <span>{meta.fullLabLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#f4cc92]" />
          </button>
        </div>
      </div>
    </section>
  );
};

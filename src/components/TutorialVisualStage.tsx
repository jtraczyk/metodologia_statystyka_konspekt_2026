/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Crosshair } from 'lucide-react';
import { TutorialVisualKind } from '../data/labTutorials';

interface TutorialVisualStageProps {
  kind: TutorialVisualKind;
  hudControlBadge: string;
  kpiReadout: string;
  stepNumber: number;
  totalSteps: number;
}

/**
 * Generates a smooth Gaussian SVG path for mini-HUD diagrams.
 */
function bellPath(cx: number, sd: number, peakY: number, baseY: number, skew = 0): string {
  const pts: string[] = [];
  let maxVal = 1.0;
  if (skew !== 0) {
    maxVal = 0.0;
    for (let xi = 20; xi <= 300; xi += 2) {
      const z = (xi - cx) / sd;
      const cdf = 1.0 / (1.0 + Math.exp(-1.702 * skew * z));
      const v = Math.exp(-0.5 * z * z) * 2.0 * cdf;
      if (v > maxVal) maxVal = v;
    }
    if (maxVal === 0) maxVal = 1.0;
  }

  for (let x = 20; x <= 300; x += 4) {
    const z = (x - cx) / sd;
    let normV: number;
    if (skew !== 0) {
      const cdf = 1.0 / (1.0 + Math.exp(-1.702 * skew * z));
      normV = (Math.exp(-0.5 * z * z) * 2.0 * cdf) / maxVal;
    } else {
      normV = Math.exp(-0.5 * z * z);
    }
    const y = baseY - Math.max(0.0, Math.min(1.0, normV)) * (baseY - peakY);
    pts.push(`${x === 20 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export const TutorialVisualStage: React.FC<TutorialVisualStageProps> = ({
  kind,
  hudControlBadge,
  kpiReadout,
  stepNumber,
  totalSteps,
}) => {
  const renderSvgScene = () => {
    switch (kind) {
      // ==================== LAB 1: BOX, VIOLIN, JITTER ====================
      case 'box-hidden-bimodal':
        return (
          <g>
            <text x="88" y="26" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
              Grupa A (M=50)
            </text>
            <text x="232" y="26" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
              Grupa B (M=50)
            </text>
            {/* Identical-looking boxplots */}
            {[88, 232].map((cx, i) => (
              <g key={i}>
                <line x1={cx} y1="42" x2={cx} y2="148" stroke="#cbd5e1" strokeWidth="2" />
                <line x1={cx - 12} y1="42" x2={cx + 12} y2="42" stroke="#cbd5e1" strokeWidth="2" />
                <line x1={cx - 12} y1="148" x2={cx + 12} y2="148" stroke="#cbd5e1" strokeWidth="2" />
                <rect
                  x={cx - 24}
                  y="68"
                  width="48"
                  height="54"
                  rx="4"
                  fill={i === 0 ? '#344b57' : '#1e3a4c'}
                  stroke={i === 0 ? '#84c5ba' : '#ef9421'}
                  strokeWidth="2"
                />
                <line x1={cx - 24} y1="95" x2={cx + 24} y2="95" stroke="#fbbf24" strokeWidth="2.5" />
              </g>
            ))}
            <text x="160" y="99" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="800">
              Me ≈ 50 = ?
            </text>
          </g>
        );

      case 'box-violin-reveal':
        return (
          <g>
            <text x="88" y="24" textAnchor="middle" fill="#84c5ba" fontSize="10" fontWeight="700">
              Grupa A: Normalny
            </text>
            <text x="232" y="24" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="700">
              Grupa B: Dwumodalny
            </text>
            {/* Unimodal violin left */}
            <path
              d="M88,36 C126,62 128,128 88,154 C48,128 50,62 88,36 Z"
              fill="rgba(132,197,186,0.28)"
              stroke="#84c5ba"
              strokeWidth="2"
            />
            <rect x="78" y="70" width="20" height="50" rx="3" fill="#0f172a" stroke="#84c5ba" strokeWidth="1.5" />
            <line x1="78" y1="95" x2="98" y2="95" stroke="#fff" strokeWidth="2" />
            {/* Bimodal violin right */}
            <path
              d="M232,34 C268,48 264,78 240,95 C264,112 268,142 232,156 C196,142 200,112 224,95 C200,78 196,48 232,34 Z"
              fill="rgba(239,148,33,0.32)"
              stroke="#ef9421"
              strokeWidth="2"
            />
            <circle cx="232" cy="95" r="14" fill="none" stroke="#f87171" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="232" y="170" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="700">
              Przewężenie w środku
            </text>
          </g>
        );

      case 'box-jitter-n':
        return (
          <g>
            <text x="88" y="24" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
              N = 100 (rzadka chmura)
            </text>
            <text x="232" y="24" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="700">
              N = 500 (gęsta chmura)
            </text>
            {/* Sparse points left */}
            {[48, 62, 74, 83, 91, 96, 102, 110, 121, 136, 78, 88, 105, 115].map((y, idx) => (
              <circle key={idx} cx={74 + ((idx * 17) % 28)} cy={y} r="2.6" fill="#84c5ba" opacity="0.85" />
            ))}
            {/* Dense points right */}
            {Array.from({ length: 58 }).map((_, idx) => {
              const y = 46 + ((idx * 19) % 98);
              const x = 210 + ((idx * 29) % 44);
              return <circle key={idx} cx={x} cy={y} r="2.3" fill="#ef9421" opacity="0.78" />;
            })}
            <circle cx="88" cy="160" r="3.8" fill="#f87171" stroke="#fff" strokeWidth="1" />
            <text x="128" y="163" fill="#fca5a5" fontSize="9" fontWeight="700">
              ← Wartość odstająca
            </text>
          </g>
        );

      case 'box-variance-compare':
        return (
          <g>
            <line x1="25" y1="95" x2="295" y2="95" stroke="#475569" strokeDasharray="4 3" />
            <text x="88" y="26" textAnchor="middle" fill="#84c5ba" fontSize="10" fontWeight="700">
              SD = 6 (jednorodna)
            </text>
            <rect x="66" y="80" width="44" height="30" rx="4" fill="rgba(132,197,186,0.3)" stroke="#84c5ba" strokeWidth="2" />
            <line x1="88" y1="68" x2="88" y2="122" stroke="#84c5ba" strokeWidth="2" />
            <text x="232" y="26" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="700">
              SD = 22 (rozproszona)
            </text>
            <line x1="232" y1="34" x2="232" y2="158" stroke="#ef9421" strokeWidth="2" />
            <rect x="210" y="54" width="44" height="82" rx="4" fill="rgba(239,148,33,0.3)" stroke="#ef9421" strokeWidth="2" />
            <text x="160" y="91" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">
              Wspólne M = 50
            </text>
          </g>
        );

      case 'box-skew-mean-median':
        return (
          <g>
            <path
              d="M55,148 L55,120 C75,60 95,58 135,98 C175,132 230,144 285,148 Z"
              fill="rgba(239,148,33,0.28)"
              stroke="#ef9421"
              strokeWidth="2.2"
            />
            <line x1="108" y1="44" x2="108" y2="152" stroke="#84c5ba" strokeWidth="2.2" />
            <text x="108" y="36" textAnchor="middle" fill="#84c5ba" fontSize="10" fontWeight="800">
              Me = 42
            </text>
            <line x1="152" y1="44" x2="152" y2="152" stroke="#f87171" strokeWidth="2.2" strokeDasharray="4 2" />
            <text x="166" y="36" textAnchor="start" fill="#fca5a5" fontSize="10" fontWeight="800">
              M = 48 (przesunięta w prawo →)
            </text>
          </g>
        );

      // ==================== LAB 3: DISTRIBUTIONS & Q-Q ====================
      case 'dist-iq-sigma':
        return (
          <g>
            <rect x="116" y="32" width="88" height="118" fill="rgba(132,197,186,0.18)" />
            <rect x="72" y="32" width="176" height="118" fill="rgba(239,148,33,0.10)" />
            <path d={bellPath(160, 44, 36, 150)} fill="rgba(132,197,186,0.25)" stroke="#84c5ba" strokeWidth="2.5" />
            <line x1="160" y1="32" x2="160" y2="150" stroke="#fbbf24" strokeWidth="2" />
            <text x="160" y="24" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="800">
              μ = 100 (68,3% w ±1σ)
            </text>
            <text x="116" y="165" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">85</text>
            <text x="160" y="165" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="700">100</text>
            <text x="204" y="165" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">115</text>
          </g>
        );

      case 'dist-zscore-129':
        return (
          <g>
            <path d={bellPath(150, 42, 36, 150)} fill="rgba(52,75,87,0.45)" stroke="#94a3b8" strokeWidth="2" />
            {/* Shaded right tail above z = +1.93 */}
            <path
              d="M231,132 L231,150 L295,150 L295,149 C270,148 250,143 231,132 Z"
              fill="#ef9421"
            />
            <line x1="231" y1="36" x2="231" y2="152" stroke="#ef9421" strokeWidth="2.5" />
            <circle cx="231" cy="132" r="4.5" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
            <text x="225" y="50" textAnchor="end" fill="#fbbf24" fontSize="10.5" fontWeight="800">
              Jan: X = 129 (z = +1,93)
            </text>
            <text x="242" y="122" fill="#fed7aa" fontSize="9.5" fontWeight="700">
              2,7%
            </text>
          </g>
        );

      case 'dist-pos-skew':
        return (
          <g>
            <path d={bellPath(112, 42, 34, 150, 1.5)} fill="rgba(239,148,33,0.24)" stroke="#ef9421" strokeWidth="2.5" />
            <line x1="94" y1="34" x2="94" y2="150" stroke="#38bdf8" strokeWidth="2" />
            <line x1="118" y1="48" x2="118" y2="150" stroke="#84c5ba" strokeWidth="2" />
            <line x1="146" y1="68" x2="146" y2="150" stroke="#f87171" strokeWidth="2" />
            <text x="90" y="26" textAnchor="end" fill="#38bdf8" fontSize="9.5" fontWeight="800">Mo</text>
            <text x="118" y="26" textAnchor="middle" fill="#84c5ba" fontSize="9.5" fontWeight="800">Me</text>
            <text x="150" y="26" textAnchor="start" fill="#fca5a5" fontSize="9.5" fontWeight="800">M (średnia)</text>
            <text x="160" y="167" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
              Prawoskośny: Mo &lt; Me &lt; M
            </text>
          </g>
        );

      case 'dist-kurtosis-tails':
        return (
          <g>
            {/* Normal reference */}
            <path d={bellPath(160, 45, 58, 150)} fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
            {/* Leptokurtic: taller peak + heavier tails */}
            <path
              d="M25,143 C85,140 132,126 148,55 C154,26 166,26 172,55 C188,126 235,140 295,143"
              fill="rgba(239,148,33,0.22)"
              stroke="#ef9421"
              strokeWidth="2.5"
            />
            <text x="160" y="22" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="800">
              Leptokurtyczny (γ₂ &gt; 0): smukły szczyt i grube ogony
            </text>
            <circle cx="48" cy="142" r="7" fill="none" stroke="#f87171" strokeWidth="1.6" />
            <circle cx="272" cy="142" r="7" fill="none" stroke="#f87171" strokeWidth="1.6" />
          </g>
        );

      case 'dist-qq-detective':
        return (
          <g>
            {/* 3 mini Q-Q panels */}
            {[
              { x: 24, label: 'Normalny (y=x)', d: 'M32,138 L96,54', col: '#84c5ba' },
              { x: 122, label: 'Skośny (łuk U)', d: 'M130,132 Q162,134 194,50', col: '#fbbf24' },
              { x: 220, label: 'Kurtoza (litera S)', d: 'M228,144 C248,108 268,84 292,46', col: '#f87171' },
            ].map((p, idx) => (
              <g key={idx}>
                <rect x={p.x} y="38" width="80" height="108" rx="6" fill="#0f172a" stroke="#334155" />
                <line x1={p.x + 8} y1="138" x2={p.x + 72} y2="54" stroke="#475569" strokeDasharray="3 2" />
                <path d={p.d} fill="none" stroke={p.col} strokeWidth="3" strokeLinecap="round" />
                <text x={p.x + 40} y="162" textAnchor="middle" fill={p.col} fontSize="9" fontWeight="700">
                  {p.label}
                </text>
              </g>
            ))}
          </g>
        );

      // ==================== LAB 2: CENTRAL LIMIT THEOREM ====================
      case 'clt-skewed-pop':
      case 'clt-small-n2':
      case 'clt-rule-n30':
      case 'clt-medium-n10':
      case 'clt-bimodal-magic': {
        const isBimodal = kind === 'clt-bimodal-magic';
        const isSkewed = kind === 'clt-skewed-pop';
        const isWide = kind === 'clt-small-n2';
        const bottomSd = isWide ? 34 : kind === 'clt-skewed-pop' ? 22 : 13;
        return (
          <g>
            {/* Top population */}
            <text x="26" y="22" fill="#94a3b8" fontSize="9.5" fontWeight="700">
              {isSkewed ? 'Populacja: Rozkład skośny (σ = 10)' : 'Populacja (σ = 10)'}
            </text>
            {isBimodal ? (
              <path
                d="M30,78 C55,78 72,30 98,30 C122,30 138,74 160,74 C182,74 198,30 222,30 C248,30 265,78 290,78"
                fill="rgba(56,189,248,0.22)"
                stroke="#38bdf8"
                strokeWidth="2"
              />
            ) : (
              <path
                d={bellPath(isSkewed ? 95 : 160, isSkewed ? 36 : 42, 28, 78, isSkewed ? 2.5 : 0)}
                fill="rgba(56,189,248,0.22)"
                stroke="#38bdf8"
                strokeWidth="2"
              />
            )}
            <line x1="20" y1="78" x2="300" y2="78" stroke="#334155" />
            {/* Falling mean arrow */}
            <line x1="160" y1="80" x2="160" y2="104" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="160" cy="94" r="4.5" fill="#fbbf24" />
            {/* Bottom sampling distribution of means */}
            <text x="26" y="106" fill="#fbbf24" fontSize="9.5" fontWeight="700">
              Rozkład średnich x̄ ({isWide ? 'n=2, SE=7,07' : 'n=30, SE=1,83'})
            </text>
            <path
              d={bellPath(160, bottomSd, 108, 162)}
              fill="rgba(239,148,33,0.34)"
              stroke="#ef9421"
              strokeWidth="2.4"
            />
            <line x1="160" y1="24" x2="160" y2="164" stroke="#84c5ba" strokeWidth="1.4" strokeDasharray="3 3" />
          </g>
        );
      }

      // ==================== LAB 4: CONFIDENCE INTERVALS ====================
      case 'ci-single-draw':
      case 'ci-waterfall-95':
      case 'ci-narrow-n50':
      case 'ci-tradeoff-80-99':
      case 'ci-pvalue-dance': {
        const halfW = kind === 'ci-narrow-n50' ? 18 : kind === 'ci-tradeoff-80-99' ? 54 : 34;
        const rows =
          kind === 'ci-single-draw'
            ? [{ cx: 172, miss: false }]
            : [
                { cx: 152, miss: false },
                { cx: 168, miss: false },
                { cx: 144, miss: false },
                { cx: 214, miss: kind !== 'ci-tradeoff-80-99' },
                { cx: 158, miss: false },
                { cx: 165, miss: false },
              ];
        return (
          <g>
            <line x1="160" y1="20" x2="160" y2="164" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 3" />
            <text x="160" y="16" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="800">
              Prawdziwy parametr μ = 50
            </text>
            {rows.map((r, idx) => {
              const y = 38 + idx * 20;
              const col = r.miss ? '#f87171' : '#84c5ba';
              const x1 = r.miss ? 174 : r.cx - halfW;
              const x2 = r.miss ? 174 + 2 * halfW : r.cx + halfW;
              const mid = (x1 + x2) / 2;
              return (
                <g key={idx}>
                  <line x1={x1} y1={y} x2={x2} y2={y} stroke={col} strokeWidth="3" strokeLinecap="round" />
                  <circle cx={mid} cy={y} r="3.8" fill={col} />
                  {r.miss && (
                    <text x={x2 + 6} y={y + 3} fill="#fca5a5" fontSize="9" fontWeight="800">
                      Chybienie (p &lt; 0,05)
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      }

      // ==================== LAB 5: T-TEST & STATISTICAL POWER ====================
      case 'ttest-signal-noise':
      case 'ttest-alpha-trap':
      case 'ttest-power-n86':
      case 'ttest-strict-alpha':
      case 'ttest-one-sided':
      case 'power-underpowered-n14':
      case 'power-winner-curse':
      case 'power-sesoi-target':
      case 'power-80-vs-90': {
        const h0X = 115;
        const h1X =
          kind === 'ttest-alpha-trap'
            ? 115
            : kind === 'power-underpowered-n14' || kind === 'power-winner-curse'
              ? 138
              : kind === 'ttest-power-n86' || kind === 'power-80-vs-90' || kind === 'power-sesoi-target'
                ? 212
                : 168;
        const critX = kind === 'ttest-strict-alpha' ? 182 : kind === 'ttest-one-sided' ? 154 : 164;
        return (
          <g>
            {/* H0 curve */}
            <path d={bellPath(h0X, 28, 40, 152)} fill="rgba(148,163,184,0.22)" stroke="#94a3b8" strokeWidth="2" />
            {/* H1 curve */}
            <path d={bellPath(h1X, 28, 40, 152)} fill="rgba(42,123,111,0.38)" stroke="#84c5ba" strokeWidth="2.4" />
            {/* Critical threshold line */}
            <line x1={critX} y1="24" x2={critX} y2="156" stroke="#f87171" strokeWidth="2.2" strokeDasharray="4 2" />
            <text x={h0X} y="32" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">
              H₀ (brak efektu)
            </text>
            {h1X !== h0X && (
              <text x={h1X} y="32" textAnchor="middle" fill="#84c5ba" fontSize="9.5" fontWeight="800">
                H₁ (efekt d &gt; 0)
              </text>
            )}
            <text x={critX + 4} y="166" fill="#fca5a5" fontSize="9" fontWeight="800">
              Próg krytyczny → Moc (1−β)
            </text>
          </g>
        );
      }

      // ==================== LAB 6: CORRELATION & VENN R2 ====================
      case 'corr-negative-amas':
      case 'corr-venn-r2':
      case 'corr-zero-cloud':
      case 'corr-outlier-sabotage':
      case 'corr-weak-large-n': {
        if (kind === 'corr-venn-r2') {
          return (
            <g>
              <circle cx="132" cy="92" r="46" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" strokeWidth="2.2" />
              <circle cx="188" cy="92" r="46" fill="rgba(239,148,33,0.30)" stroke="#ef9421" strokeWidth="2.2" />
              <text x="102" y="95" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="700">Var(X)</text>
              <text x="218" y="95" textAnchor="middle" fill="#fed7aa" fontSize="10" fontWeight="700">Var(Y)</text>
              <text x="160" y="90" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">R² = r²</text>
              <text x="160" y="104" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="700">49% / 25%</text>
            </g>
          );
        }

        const isNeg = kind === 'corr-negative-amas';
        const isZero = kind === 'corr-zero-cloud' || kind === 'corr-outlier-sabotage';
        const hasOutlier = kind === 'corr-outlier-sabotage';
        return (
          <g>
            <line x1="40" y1="148" x2="280" y2="148" stroke="#475569" strokeWidth="1.5" />
            <line x1="40" y1="26" x2="40" y2="148" stroke="#475569" strokeWidth="1.5" />
            {Array.from({ length: 18 }).map((_, i) => {
              const px = 58 + i * 10 + ((i * 7) % 9);
              const py = isNeg
                ? 42 + i * 5.2 + ((i * 13) % 16) - 8
                : isZero
                  ? 75 + ((i * 29) % 48)
                  : 126 - i * 3.2 + ((i * 19) % 28) - 14;
              return <circle key={i} cx={px} cy={py} r="3.2" fill="#84c5ba" opacity="0.9" />;
            })}
            {hasOutlier && (
              <>
                <circle cx="264" cy="36" r="6" fill="#ef9421" stroke="#fff" strokeWidth="2" />
                <text x="252" y="34" textAnchor="end" fill="#fbbf24" fontSize="9.5" fontWeight="800">
                  1 wartość odstająca →
                </text>
              </>
            )}
            <line
              x1="50"
              y1={isNeg ? 40 : hasOutlier ? 122 : isZero ? 98 : 118}
              x2="272"
              y2={isNeg ? 138 : hasOutlier ? 42 : isZero ? 98 : 66}
              stroke="#ef9421"
              strokeWidth="2.5"
            />
          </g>
        );
      }

      // ==================== LAB 7: 2D & 3D REGRESSION ====================
      case 'reg-2d-ols':
        return (
          <g>
            <line x1="45" y1="136" x2="275" y2="42" stroke="#ef9421" strokeWidth="2.6" />
            {[
              [70, 142, 126],
              [105, 92, 111],
              [145, 114, 95],
              [185, 62, 79],
              [225, 84, 62],
              [255, 36, 50],
            ].map(([x, yObs, yHat], idx) => (
              <g key={idx}>
                <line x1={x} y1={yObs} x2={x} y2={yHat} stroke="#f87171" strokeWidth="1.8" strokeDasharray="3 2" />
                <circle cx={x} cy={yObs} r="4" fill="#84c5ba" />
              </g>
            ))}
            <text x="160" y="164" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="700">
              MNK minimalizuje sumę kwadratów reszt ∑eᵢ²
            </text>
          </g>
        );

      case 'reg-3d-plane':
      case 'reg-vif-explosion':
      case 'reg-cooks-outlier':
      case 'reg-apa-report': {
        const isVif = kind === 'reg-vif-explosion';
        const isCook = kind === 'reg-cooks-outlier';
        if (kind === 'reg-apa-report') {
          return (
            <g>
              <rect x="34" y="34" width="252" height="114" rx="8" fill="#0f172a" stroke="#475569" />
              <line x1="34" y1="60" x2="286" y2="60" stroke="#84c5ba" strokeWidth="1.5" />
              <line x1="34" y1="122" x2="286" y2="122" stroke="#475569" />
              <text x="46" y="51" fill="#84c5ba" fontSize="9.5" fontWeight="800">Predyktor</text>
              <text x="135" y="51" fill="#84c5ba" fontSize="9.5" fontWeight="800">b (równanie)</text>
              <text x="212" y="51" fill="#fbbf24" fontSize="9.5" fontWeight="800">β (siła)</text>
              <text x="260" y="51" fill="#38bdf8" fontSize="9.5" fontWeight="800">sr²</text>
              <text x="46" y="82" fill="#e2e8f0" fontSize="9.5">Sen (X₁)</text>
              <text x="148" y="82" fill="#e2e8f0" fontSize="9.5">0,55</text>
              <text x="216" y="82" fill="#fbbf24" fontSize="9.5" fontWeight="700">0,48</text>
              <text x="256" y="82" fill="#38bdf8" fontSize="9.5">0,21</text>
              <text x="46" y="106" fill="#e2e8f0" fontSize="9.5">Stres (X₂)</text>
              <text x="144" y="106" fill="#e2e8f0" fontSize="9.5">−0,45</text>
              <text x="212" y="106" fill="#fbbf24" fontSize="9.5" fontWeight="700">−0,39</text>
              <text x="256" y="106" fill="#38bdf8" fontSize="9.5">0,14</text>
              <text x="160" y="139" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">
                Tabela APA 7 aktualizowana na bieżąco
              </text>
            </g>
          );
        }
        return (
          <g>
            {/* Isometric 3D Axes */}
            <line x1="160" y1="134" x2="62" y2="156" stroke="#64748b" strokeWidth="1.5" />
            <line x1="160" y1="134" x2="262" y2="154" stroke="#64748b" strokeWidth="1.5" />
            <line x1="160" y1="134" x2="160" y2="26" stroke="#64748b" strokeWidth="1.5" />
            {/* 3D OLS Regression Plane */}
            <polygon
              points={isCook ? '72,96 175,52 258,118 152,138' : '72,114 175,44 258,86 152,144'}
              fill={isVif ? 'rgba(248,113,113,0.28)' : 'rgba(42,123,111,0.36)'}
              stroke={isVif ? '#f87171' : '#84c5ba'}
              strokeWidth="2"
            />
            {isVif ? (
              <>
                <line x1="88" y1="142" x2="238" y2="62" stroke="#fbbf24" strokeWidth="3.5" strokeDasharray="5 3" />
                <text x="160" y="30" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="800">
                  VIF &gt; 5: współliniowość — niestabilna płaszczyzna
                </text>
              </>
            ) : (
              [
                [112, 88],
                [148, 72],
                [192, 68],
                [214, 96],
                [136, 112],
              ].map(([px, py], i) => <circle key={i} cx={px} cy={py} r="3.6" fill="#e2e8f0" />)
            )}
            {isCook && (
              <>
                <circle cx="248" cy="134" r="6.5" fill="#ef4444" stroke="#fff" strokeWidth="2" />
                <line x1="248" y1="112" x2="248" y2="134" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 2" />
                <text x="240" y="156" textAnchor="end" fill="#fca5a5" fontSize="9.5" fontWeight="800">
                  Dᵢ &gt; 0,50 zniekształca nachylenie
                </text>
              </>
            )}
          </g>
        );
      }
    }
  };

  return (
    <div className="rounded-xl bg-[#0f172a] border border-slate-700 text-white overflow-hidden shadow-md flex flex-col justify-between">
      {/* Top Game-HUD Target Control Strip */}
      <div className="px-3 py-2 bg-[#1e293b] border-b border-slate-700/90 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Crosshair className="w-3.5 h-3.5 text-[#ef9421] shrink-0 animate-pulse" />
          <span className="text-[11px] font-mono font-semibold text-amber-300 truncate">
            {hudControlBadge}
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-400 shrink-0">
          {stepNumber}/{totalSteps}
        </span>
      </div>

      {/* Center Dynamic SVG Canvas */}
      <div className="p-2 bg-gradient-to-b from-[#0f172a] to-[#162235] flex items-center justify-center">
        <svg
          viewBox="0 0 320 176"
          className="w-full h-auto max-h-[195px] select-none"
          role="img"
          aria-label="Schemat wizualny kroku samouczka"
        >
          {renderSvgScene()}
        </svg>
      </div>

      {/* Bottom Live KPI Telemetry Bar */}
      <div className="px-3 py-1.5 bg-[#0b1120] border-t border-slate-800 text-[10.5px] font-mono text-emerald-300 truncate text-center">
        {kpiReadout}
      </div>
    </div>
  );
};

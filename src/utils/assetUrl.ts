/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Resolves a public asset path safely under Vite's configured `base`
 * (both locally and on GitHub Pages under `/metodologia-i-statystyka/`).
 */
export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanRel = relativePath.replace(/^\.?\//, '');
  return `${normalizedBase}${cleanRel}`;
}

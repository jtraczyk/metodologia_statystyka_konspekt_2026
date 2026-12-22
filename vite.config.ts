import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {execSync} from 'node:child_process';
import path from 'path';
import {defineConfig} from 'vite';

function resolveLastUpdatedDate(): string {
  let targetDate = new Date();
  try {
    const gitIso = execSync('git log -1 --format=%cI', {
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf-8',
    }).trim();
    if (gitIso) {
      const parsed = new Date(gitIso);
      if (!Number.isNaN(parsed.getTime())) {
        targetDate = parsed;
      }
    }
  } catch {
    // Fallback to current build timestamp when git is unavailable
  }

  try {
    const parts = new Intl.DateTimeFormat('pl-PL', {
      timeZone: 'Europe/Warsaw',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).formatToParts(targetDate);
    const day = parts.find((p) => p.type === 'day')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const year = parts.find((p) => p.type === 'year')?.value;
    if (day && month && year) {
      return `${day}.${month}.${year}`;
    }
  } catch {
    // Fallback formatting
  }

  const dd = String(targetDate.getDate()).padStart(2, '0');
  const mm = String(targetDate.getMonth() + 1).padStart(2, '0');
  const yyyy = targetDate.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export default defineConfig(() => {
  const lastUpdated = resolveLastUpdatedDate();

  return {
    base: '/metodologia-i-statystyka/',
    define: {
      __APP_LAST_UPDATED__: JSON.stringify(lastUpdated),
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

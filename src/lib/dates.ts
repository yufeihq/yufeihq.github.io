import { execSync } from 'node:child_process';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** 2026-10-21 */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** 21 October 2026 */
export function longDate(date: Date | string): string {
  const [y, m, d] = (typeof date === 'string' ? date : isoDate(date)).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** October 2026 */
export function monthYear(date: Date | string): string {
  const [y, m] = (typeof date === 'string' ? date : isoDate(date)).split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

// When the site last changed: the date of the latest commit
// (today's date while the folder is not a git repository yet).
function lastCommit(): string {
  try {
    const out = execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch {}
  return isoDate(new Date());
}
export const lastUpdated = lastCommit();

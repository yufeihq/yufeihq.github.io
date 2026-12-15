// Everything that runs in the reader's browser: the motion effects switched on in
// src/site.config.ts, the light/dark toggle, and the print button.
import { initNetwork } from './network';
import { scramble } from './scramble';

const root = document.documentElement;
const on = (name: string) => (root.dataset.fx ?? '').split(' ').includes(name);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Background network: only where there is a mouse, so phones keep a clean page.
const bg = document.querySelector<HTMLCanvasElement>('canvas.bg');
if (bg && window.matchMedia('(hover: hover) and (pointer: fine)').matches) initNetwork(bg, !reduced);

// Name scramble: once per visit, on the first page opened.
const name = document.querySelector<HTMLElement>('[data-scramble]');
if (name && on('scramble') && !reduced && root.classList.contains('first-load')) scramble(name);

// "Print / save as PDF"
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());

// Light / dark toggle
const toggle = document.querySelector<HTMLButtonElement>('.theme-toggle');
if (toggle) {
  const label = () => { toggle.textContent = root.dataset.theme === 'dark' ? 'light' : 'dark'; };
  const apply = (next: string) => {
    if (next === 'dark') root.dataset.theme = 'dark';
    else delete root.dataset.theme;
    try { localStorage.setItem('theme', next); } catch {}
    label();
    document.dispatchEvent(new Event('themechange'));
  };
  label();
  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!on('themeSwitch') || reduced) return apply(next);
    if (!document.startViewTransition) {
      // Older browsers: a short cross-fade instead.
      root.classList.add('theme-fade');
      apply(next);
      window.setTimeout(() => root.classList.remove('theme-fade'), 400);
      return;
    }
    // The new theme spreads out in a circle from the toggle.
    const box = toggle.getBoundingClientRect();
    const x = box.left + box.width / 2, y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.startViewTransition(() => apply(next)).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {});
  });
}

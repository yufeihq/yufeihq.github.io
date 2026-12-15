// The name starts as random letters and settles into place from left to right.

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';

export function scramble(el: HTMLElement, duration = 1000, delay = 120) {
  const final = el.textContent ?? '';
  if (!final.trim()) return;
  el.setAttribute('aria-label', final); // screen readers get the real name throughout

  const random = (ch: string) => {
    if (/\s/.test(ch)) return ch;
    const set = ch === ch.toUpperCase() && ch !== ch.toLowerCase() ? UPPER : ch !== ch.toUpperCase() ? LOWER : null;
    return set ? set[Math.floor(Math.random() * set.length)] : ch; // non-Latin characters stay as they are
  };

  const chars = [...final];
  let noise = chars.map(random);
  let lastShuffle = 0;
  const start = performance.now() + delay;
  el.textContent = noise.join('');

  const frame = (now: number) => {
    const t = Math.min(Math.max((now - start) / duration, 0), 1);
    const settled = Math.floor((1 - Math.pow(1 - t, 2)) * chars.length);
    if (now - lastShuffle > 55) { noise = chars.map(random); lastShuffle = now; }
    el.textContent = chars.slice(0, settled).join('') + noise.slice(settled).join('');
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = final;
  };
  requestAnimationFrame(frame);
}

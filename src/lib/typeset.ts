import { ACRONYM } from './caps.mjs';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const caps = (s: string) => s.replace(ACRONYM, '<span class="caps">$1</span>');

// Plain text from a data file → safe HTML with typographic touches: curly quotes and
// apostrophes, acronyms in small capitals, **bold**, and [text](https://…) as a link.
// Use with set:html.
export function typeset(text: string): string {
  const smart = text
    .replace(/(^|[\s(\[{—–-])"/g, '$1“').replace(/"/g, '”')
    .replace(/(^|[\s(\[{—–-])'/g, '$1‘').replace(/'/g, '’')
    .replace(/ -- /g, ' — ');
  return escapeHtml(smart)
    .split(/(\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]*\))/) // keep link addresses out of the acronym pass
    .map((part) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]*)\)$/);
      return link ? `<a href="${link[2]}">${caps(link[1])}</a>` : caps(part);
    })
    .join('')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

// An e-mail address written so that it is not a link and not a plain address:
// { user: 'jane.doe', domain: 'nyu.edu' } → "jane [dot] doe [at] nyu [dot] edu"
export function emailText({ user, domain }: { user: string; domain: string }): string {
  return user && domain ? `${user} [at] ${domain}`.replace(/\./g, ' [dot] ') : '';
}

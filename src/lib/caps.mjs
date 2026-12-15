// Acronyms such as NLP or LLMs are set in small capitals, so they sit quietly in a line of text.
// Used for Markdown posts (as a rehype plugin, see astro.config.mjs) and for text from data files.

// Two or more capitals standing alone, optionally followed by a plural "s".
export const ACRONYM = /\b([A-Z]{2,})(?=s?\b)/g;

const SKIP = new Set(['pre', 'code', 'kbd', 'samp', 'script', 'style', 'svg', 'math']);
const hasClass = (node, name) => [].concat(node.properties?.className ?? []).includes(name);

function split(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(ACRONYM)) {
    if (m.index > last) out.push({ type: 'text', value: text.slice(last, m.index) });
    out.push({ type: 'element', tagName: 'span', properties: { className: ['caps'] }, children: [{ type: 'text', value: m[1] }] });
    last = m.index + m[1].length;
  }
  if (last < text.length) out.push({ type: 'text', value: text.slice(last) });
  return out;
}

function walk(node) {
  if (!node.children) return;
  if (node.type === 'element' && (SKIP.has(node.tagName) || hasClass(node, 'katex') || hasClass(node, 'caps'))) return;
  node.children = node.children.flatMap((child) => {
    if (child.type === 'text') return split(child.value);
    walk(child);
    return [child];
  });
}

export default function rehypeCaps() {
  return (tree) => walk(tree);
}

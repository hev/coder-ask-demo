#!/usr/bin/env node
// Ingest Coder's published docs (coder/coder, pinned to the v2.34.3 release tag)
// into an Astro content collection.
//
// Source is a sparse checkout of coder/coder's docs/ tree. Coder's docs carry no
// frontmatter — pages are bare `# H1` and the nav, titles, descriptions, and
// ordering all live in docs/manifest.json. We read that manifest to recover each
// page's { title, description, group, order }, then normalize the markdown so
// (a) the Astro `docs` collection builds and (b) @hevmind/ask gets clean prose:
//   - strip the "GENERATED CONTENT" / other HTML comments
//   - GitHub alerts ( > [!TIP] ) -> bold blockquote
//   - drop layout-only wrappers ( <div class="tabs">, <children>, <Image> )
//   - rewrite relative .md links -> /docs/<slug> so they resolve on the demo site
//   - rewrite relative image paths -> the pinned raw.githubusercontent URL
// Subdir paths are preserved (admin/templates -> /docs/admin/templates) so slugs
// match coder.com/docs and deep-link anchors line up.
//
//   node scripts/ingest.mjs            # dry run: plan only
//   node scripts/ingest.mjs --write    # write src/content/docs/**/*.md
import { mkdir, writeFile, rm, readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const WRITE = process.argv.includes('--write');
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = process.env.CODER_DOCS_SRC || '/tmp/coder-coder/docs';
const OUT = path.resolve(__dirname, '../src/content/docs');
const REF = process.env.CODER_REF || 'v2.34.3';
// Images live under docs/images/; we serve them straight from GitHub at the
// pinned tag instead of vendoring ~400 binaries into the demo.
const RAW_BASE = `https://raw.githubusercontent.com/coder/coder/${REF}/docs`;

// Fallback group when a file isn't in the manifest (rare). Top dir -> group.
const GROUP_FALLBACK = {
  about: 'About',
  support: 'About',
  start: 'About',
  install: 'Install',
  'user-guides': 'User Guides',
  admin: 'Administration',
  'ai-coder': 'Run AI Coding Agents in Coder',
  tutorials: 'Tutorials',
  reference: 'Reference',
};

// --- manifest -------------------------------------------------------------

// Walk routes[].children recursively. The top-level route's title is the group;
// preorder position is the sort order. First write wins (a path that appears in
// two places keeps its first/nav placement).
function readManifest(raw) {
  const m = JSON.parse(raw);
  const meta = new Map();
  let order = 0;
  const norm = (p) => p.replace(/^\.\//, '').replace(/^\//, '');
  const walk = (node, group) => {
    const g = group ?? node.title; // top-level node defines its own group
    if (node.path) {
      const rel = norm(node.path);
      if (!meta.has(rel)) {
        meta.set(rel, {
          title: node.title,
          description: (node.description || '').trim(),
          group: g,
          order: order++,
        });
      }
    }
    for (const child of node.children || []) walk(child, g);
  };
  for (const route of m.routes || []) walk(route, undefined);
  return meta;
}

// --- fs walk --------------------------------------------------------------

async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir)) {
    if (entry === '.style') continue; // internal docs style guide, not content
    const full = path.join(dir, entry);
    const s = await stat(full);
    if (s.isDirectory()) out.push(...(await walk(full, base)));
    else if (entry.endsWith('.md')) out.push(path.relative(base, full));
  }
  return out;
}

// rel: source-relative path like "admin/templates/index.md" or "README.md".
// Astro's glob loader strips dots from collection ids (esr-2.24-2.29 -> esr-224-229),
// so we strip them here too — otherwise the digest's deep links wouldn't match the
// pages Astro actually renders.
function slugFor(rel) {
  if (rel === 'README.md') return 'about'; // the docs root / About landing
  let s = rel.replace(/\.md$/, '');
  s = s.replace(/\/index$/, ''); // install/index -> install
  s = s.replace(/\./g, ''); // match Astro id generation: dots are removed
  return s;
}

// Heading text drifts between the Go corpus slugger and Astro's github-slugger on
// emoji, HTML entities, and ampersands. Normalize the *visible* heading so both
// produce the same anchor (and the deep links resolve).
function sanitizeHeading(text) {
  return text
    .replace(/&amp;/g, ' and ')
    .replace(/&(?:[a-z]+|#\d+);/gi, '') // drop other HTML entities
    .replace(/&/g, ' and ')
    .replace(
      /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\u{2300}-\u{23FF}️]/gu,
      '',
    ) // emoji, dingbats, arrows, symbols, variation selectors
    .replace(/\s+/g, ' ')
    .trim();
}

// Map any relative target ("../../images/x.png", "./images/y.svg") to the pinned
// raw URL. All images live under docs/images/, so we anchor on the images/ segment.
function rawImage(target) {
  const i = target.indexOf('images/');
  if (i === -1) return target;
  return `${RAW_BASE}/${target.slice(i)}`;
}

const ALERT = { note: 'Note', tip: 'Tip', important: 'Important', warning: 'Warning', caution: 'Caution' };

function cleanBody(body, rel) {
  const fromDir = path.posix.dirname(rel);
  const lines = body.split('\n');
  const kept = [];
  let fence = null; // { marker: '`' | '~', len } while inside a code fence
  let inComment = false; // multi-line <!-- ... -->
  for (let line of lines) {
    // CommonMark fence tracking: an opening fence may carry an info string
    // (```terraform); a *closing* fence is a bare run of the same marker (no
    // info string). Naive toggling treats a second ```lang as a close and
    // desyncs, leaking real `##` headings out of unclosed code blocks.
    const fm = line.match(/^(\s*)(`{3,}|~{3,})(.*)$/);
    if (fm) {
      const marker = fm[2][0];
      const len = fm[2].length;
      const info = fm[3].trim();
      if (!fence) {
        fence = { marker, len };
      } else if (marker === fence.marker && len >= fence.len && info === '') {
        fence = null;
      }
      kept.push(line);
      continue;
    }

    if (fence) {
      // Inside a code fence, demote ATX H2-H6 (e.g. `## Usage` in an example, or
      // `## comment` in YAML) to a single `#`. The corpus parser sections on H2+
      // even inside fences, which would emit anchors Astro never renders; single
      // `#` is handled correctly. Keeps the comment, drops the phantom anchor.
      if (/^#{2,6}\s/.test(line)) line = line.replace(/^#{2,6}(\s)/, '#$1');
      kept.push(line);
      continue;
    }

    // Normalize ATX heading text so the corpus and Astro slug it identically.
    const heading = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (heading) {
      const text = sanitizeHeading(heading[2]);
      if (text) line = `${heading[1]} ${text}`;
    }

    // Multi-line HTML comment passthrough.
    if (inComment) {
      const end = line.indexOf('-->');
      if (end === -1) continue;
      line = line.slice(end + 3);
      inComment = false;
    }
    // Strip inline / opening HTML comments (the "GENERATED CONTENT" banner etc).
    line = line.replace(/<!--[\s\S]*?-->/g, '');
    if (/<!--/.test(line)) { line = line.slice(0, line.indexOf('<!--')); inComment = true; }

    // Drop MDX import/export lines.
    if (/^(import|export)\s/.test(line)) continue;
    // Drop standalone layout wrappers: <div ...>, </div>, <children></children>,
    // capitalized JSX components (<Image .../>, <Tabs>, ...). The optional trailing
    // group catches open+close on one line. Leave <https://> autolinks and inline
    // HTML (tables, <details>, <a>) alone.
    if (/^\s*<\/?(div|children|columns?|center)\b[^>]*>(\s*<\/(?:div|children|columns?|center)>)?\s*$/i.test(line)) continue;
    if (/^\s*<\/?[A-Z][A-Za-z0-9]*(\s[^>]*)?\/?>\s*$/.test(line)) continue;

    // GitHub alert marker -> bold blockquote label.
    const alert = line.match(/^(\s*>)\s*\[!(\w+)\]\s*(.*)$/);
    if (alert) {
      const label = ALERT[alert[2].toLowerCase()] || alert[2];
      kept.push(`${alert[1]} **${label}**${alert[3] ? ` ${alert[3]}` : ''}`);
      continue;
    }

    // Rewrite relative image links (markdown + raw <img>/<source> src) to raw URL.
    line = line.replace(/(!\[[^\]]*\]\()([^)\s]+\.(?:png|jpe?g|gif|svg|webp|mp4))(\s+"[^"]*")?(\))/gi,
      (_m, pre, p, title, post) => `${pre}${/^https?:/.test(p) ? p : rawImage(path.posix.normalize(path.posix.join(fromDir, p)))}${title || ''}${post}`);
    line = line.replace(/(\b(?:src|poster)=")([^"]+\.(?:png|jpe?g|gif|svg|webp|mp4))(")/gi,
      (_m, pre, p, post) => `${pre}${/^https?:/.test(p) ? p : rawImage(path.posix.normalize(path.posix.join(fromDir, p)))}${post}`);

    // Rewrite relative links (./, ../, or bare). Targets that stay inside docs/
    // become /docs/<slug>; targets that escape docs/ point at repo source files,
    // so they go to GitHub at the pinned tag. (Images were already rewritten to
    // absolute raw URLs above, so they're skipped by the https guard.)
    line = line.replace(/\]\((?!https?:|\/|#|mailto:)([^)\s]+?)(#[^)\s]*)?\)/g, (_m, p, hash) => {
      const joined = path.posix.normalize(path.posix.join(fromDir, p));
      if (joined.startsWith('../')) {
        const repoPath = path.posix.normalize(path.posix.join('docs', fromDir, p));
        return `](https://github.com/coder/coder/blob/${REF}/${repoPath}${hash || ''})`;
      }
      return `](/docs/${slugFor(joined)}${hash || ''})`;
    });

    kept.push(line);
  }
  return kept.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function deriveDescription(body, title) {
  const para = body
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .find((s) => /^[A-Za-z]/.test(s) && !s.startsWith('```') && !s.startsWith('#') && !s.startsWith('<') && !s.startsWith('>'));
  return (para || title)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_>#]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 160)
    .trim();
}

// --- main -----------------------------------------------------------------

const manifest = readManifest(await readFile(path.join(SRC, 'manifest.json'), 'utf8'));
const rels = (await walk(SRC)).sort();
const docs = [];
let derived = 0;
let unlistedOrder = 9000;
for (const rel of rels) {
  const raw = await readFile(path.join(SRC, rel), 'utf8');
  const body = cleanBody(raw, rel);
  const h1 = body.match(/^#\s+(.+?)\s*$/m);
  const meta = manifest.get(rel);
  if (!meta) derived++;
  const title = (meta?.title || (h1 && h1[1]) || slugFor(rel).split('/').pop().replace(/[_-]/g, ' ')).trim();
  // Drop a leading H1 that duplicates the title; the layout renders the title.
  const bodyNoH1 = body.replace(/^#\s+.+\r?\n+/, '').trim();
  const description = meta?.description || deriveDescription(bodyNoH1, title);
  const group = meta?.group || GROUP_FALLBACK[rel.includes('/') ? rel.split('/')[0] : ''] || 'Reference';
  const order = meta?.order ?? unlistedOrder++;
  docs.push({ slug: slugFor(rel), title, description, group, order, body: bodyNoH1, bytes: bodyNoH1.length });
}

const totalBytes = docs.reduce((n, d) => n + d.bytes, 0);
console.log(`source ${rels.length} files -> ${docs.length} pages, ${(totalBytes / 1024).toFixed(0)}KB body  (${derived} derived meta, ${docs.length - derived} from manifest)`);
const byGroup = {};
for (const d of docs) (byGroup[d.group] ??= []).push(d.slug);
for (const [g, ss] of Object.entries(byGroup).sort()) console.log(`  [${g}] (${ss.length})`);

if (!WRITE) {
  console.log('\n(dry run — pass --write to emit files)');
} else {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  for (const d of docs) {
    const fm = `---\ntitle: ${JSON.stringify(d.title)}\ndescription: ${JSON.stringify(d.description)}\ngroup: ${JSON.stringify(d.group)}\norder: ${d.order}\n---\n\n${d.body}\n`;
    const dest = path.join(OUT, `${d.slug}.md`);
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, fm, 'utf8');
  }
  console.log(`\nwrote ${docs.length} files to ${path.relative(process.cwd(), OUT)}`);
}

import fs from 'node:fs';
import path from 'node:path';

const sourceRoot = path.resolve(import.meta.dirname, '../../../megnum-design/components');
const outDir = path.resolve(import.meta.dirname, '../generated');
const outFile = path.join(outDir, 'catalog-data.json');

const GROUP_ORDER = {
  'Megnum Custom': 0,
  General: 1,
  Layout: 2,
  Navigation: 3,
  'Data Entry': 4,
  'Data Display': 5,
  Feedback: 6,
  Other: 7,
};

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { meta: {}, body: content };
  const raw = match[1];
  const body = content.slice(match[0].length);
  const meta = {};
  let currentParent = null;

  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const indent = line.search(/\S/);
    const kv = line.match(/^\s*([\w-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    let val = kv[2].trim();
    if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
      val = val.slice(1, -1);
    }

    if (indent === 0) {
      if (val === '') {
        meta[key] = {};
        currentParent = key;
      } else {
        meta[key] = val;
        currentParent = null;
      }
    } else if (currentParent && typeof meta[currentParent] === 'object') {
      meta[currentParent][key] = val;
    }
  }
  return { meta, body };
}

function extractSection(body, heading) {
  const regex = new RegExp(`##\\s+${heading}\\s*\\r?\\n([\\s\\S]*?)(?=\\r?\\n##\\s+|$)`, 'i');
  const match = body.match(regex);
  return match ? match[1].trim() : '';
}

function parseFirstMarkdownTable(section) {
  const lines = section.split(/\r?\n/).map((l) => l.trim());
  const headerIdx = lines.findIndex((l) => l.startsWith('|') && l.includes('|'));
  if (headerIdx === -1 || headerIdx + 2 >= lines.length) return [];

  const rows = [];
  for (let i = headerIdx + 2; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line.startsWith('|')) break;
    const cells = line
      .split(/(?<!\\)\|/)
      .slice(1, -1)
      .map((c) => c.trim().replace(/\\\|/g, '|'));
    if (cells.length >= 4) {
      rows.push({
        property: cells[0] || '-',
        description: cells[1] || '-',
        type: cells[2] || '-',
        default: cells[3] || '-',
        version: cells[4] || '-',
      });
    }
  }
  return rows.slice(0, 30);
}

const entries = fs.readdirSync(sourceRoot, { withFileTypes: true });
const components = [];

for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  if (entry.name.startsWith('_') || entry.name === 'overview' || entry.name === 'locale' || entry.name === 'theme' || entry.name === 'style') {
    continue;
  }

  const mdPath = path.join(sourceRoot, entry.name, 'index.en-US.md');
  if (!fs.existsSync(mdPath)) continue;

  const content = fs.readFileSync(mdPath, 'utf8');
  const { meta, body } = parseFrontmatter(content);
  if (meta.category !== 'Components' || !meta.title) continue;

  const groupTitle =
    typeof meta.group === 'object' && meta.group.title
      ? meta.group.title
      : typeof meta.group === 'string'
        ? meta.group
        : 'Other';

  const whenToUseRaw = extractSection(body, 'When To Use');
  const whenToUse = whenToUseRaw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 6);

  const apiSection = extractSection(body, 'API');
  const apiRows = parseFirstMarkdownTable(apiSection);

  components.push({
    key: entry.name,
    title: meta.title,
    group: groupTitle,
    groupOrder: GROUP_ORDER[groupTitle] ?? 99,
    description: meta.description || '',
    cover: meta.cover || '',
    coverDark: meta.coverDark || '',
    tag: meta.tag || '',
    whenToUse,
    apiRows,
  });
}

components.sort((a, b) => a.groupOrder - b.groupOrder || a.title.localeCompare(b.title));

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(components, null, 2), 'utf8');
console.log(`Extracted ${components.length} components to ${outFile}`);

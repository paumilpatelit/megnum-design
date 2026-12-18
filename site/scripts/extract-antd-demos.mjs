import fs from 'node:fs';
import path from 'node:path';

const sourceRoot = path.resolve(import.meta.dirname, '../../../megnum-design/components');
const catalogPath = path.resolve(import.meta.dirname, '../generated/catalog-data.json');
const outDemosDir = path.resolve(import.meta.dirname, '../generated/demos');
const manifestPath = path.resolve(import.meta.dirname, '../generated/demos-manifest.json');

const ALLOWED_PACKAGES = new Set([
  'react',
  'react-dom',
  'antd',
  'megnum-design',
  '@ant-design/icons',
  'dayjs',
  'clsx',
]);

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

if (fs.existsSync(outDemosDir)) {
  fs.rmSync(outDemosDir, { recursive: true, force: true });
}
fs.mkdirSync(outDemosDir, { recursive: true });

function getImports(code) {
  const imports = [];
  for (const m of code.matchAll(/(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/g)) {
    imports.push(m[1]);
  }
  return imports;
}

function isPkgAllowed(specifier) {
  if (specifier.startsWith('.')) return false;
  if (specifier.startsWith('@/')) return false;
  if (specifier.startsWith('@@/')) return false;
  const pkg = specifier.startsWith('@')
    ? specifier.split('/').slice(0, 2).join('/')
    : specifier.split('/')[0];
  return ALLOWED_PACKAGES.has(pkg);
}

function getBasePkg(specifier) {
  return specifier.startsWith('@')
    ? specifier.split('/').slice(0, 2).join('/')
    : specifier.split('/')[0];
}

const manifest = {};
const usedExternalPkgs = new Set();
let totalCopied = 0;
let totalSkipped = 0;
const skippedPkgCounts = {};

for (const comp of catalog) {
  const mdPath = path.join(sourceRoot, comp.key, 'index.en-US.md');
  if (!fs.existsSync(mdPath)) continue;

  const txt = fs.readFileSync(mdPath, 'utf8');
  const compDemos = [];

  for (const m of txt.matchAll(/<code\s+src="\.\/demo\/([^"]+)"([^>]*)>([\s\S]*?)<\/code>/g)) {
    const rawFile = m[1].trim();
    const attrs = m[2] || '';
    const title = m[3].replace(/<[^>]+>/g, '').trim() || rawFile.replace(/\.tsx?$/, '');

    if (/\bdebug\b/.test(attrs)) continue;

    let srcFile = path.join(sourceRoot, comp.key, 'demo', rawFile);
    if (!fs.existsSync(srcFile) && !srcFile.endsWith('.tsx')) {
      srcFile += '.tsx';
    }
    if (!fs.existsSync(srcFile)) continue;

    const rawCode = fs.readFileSync(srcFile, 'utf8');
    const imports = getImports(rawCode);
    const badImports = imports.filter((s) => !isPkgAllowed(s));

    if (badImports.length > 0) {
      totalSkipped += 1;
      for (const b of badImports) {
        const k = b.startsWith('.') ? '(relative)' : getBasePkg(b);
        skippedPkgCounts[k] = (skippedPkgCounts[k] || 0) + 1;
      }
      continue;
    }

    // Rewrite antd imports to megnum-design so every demo runs on the wrapper!
    const rewrittenCode = rawCode.replace(
      /(from\s+)(['"])antd\2/g,
      "$1'megnum-design'",
    );

    for (const s of imports) {
      const k = getBasePkg(s);
      if (k !== 'antd' && k !== 'react' && k !== 'react-dom' && k !== 'megnum-design') {
        usedExternalPkgs.add(k);
      }
    }

    const demoBase = rawFile.replace(/\.tsx?$/, '').replace(/[^a-zA-Z0-9_-]/g, '-');
    const outFile = `${demoBase}.tsx`;
    const compOutDir = path.join(outDemosDir, comp.key);
    fs.mkdirSync(compOutDir, { recursive: true });
    fs.writeFileSync(path.join(compOutDir, outFile), rewrittenCode, 'utf8');

    compDemos.push({
      id: demoBase,
      title,
      path: `./generated/demos/${comp.key}/${outFile}`,
      code: rewrittenCode,
    });
    totalCopied += 1;
  }

  if (compDemos.length > 0) {
    manifest[comp.key] = compDemos;
  }
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
console.log(`Copied ${totalCopied} live demos across ${Object.keys(manifest).length} components (skipped ${totalSkipped}).`);
console.log('External packages used:', Array.from(usedExternalPkgs));
console.log(
  'Top skipped reasons:',
  Object.entries(skippedPkgCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8),
);

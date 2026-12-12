import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function listFilesRecursive(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...listFilesRecursive(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

/**
 * Strips JS/CSS comments AND string literals when scanning for executable
 * API calls so explanatory i18n/ledger text does not cause false positives,
 * while also returning extracted string contents to scan for external URLs.
 */
function analyzeJsSource(source) {
  let codeOnly = '';
  let stringLiterals = '';
  let i = 0;
  let state = 'code'; // code | single | double | template | line-comment | block-comment

  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];

    if (state === 'code') {
      if (ch === '/' && next === '/') {
        state = 'line-comment';
        i += 2;
        continue;
      }
      if (ch === '/' && next === '*') {
        state = 'block-comment';
        i += 2;
        continue;
      }
      if (ch === "'") {
        state = 'single';
        codeOnly += ' ';
        i += 1;
        continue;
      }
      if (ch === '"') {
        state = 'double';
        codeOnly += ' ';
        i += 1;
        continue;
      }
      if (ch === '`') {
        state = 'template';
        codeOnly += ' ';
        i += 1;
        continue;
      }
      codeOnly += ch;
      i += 1;
    } else if (state === 'line-comment') {
      if (ch === '\n') {
        state = 'code';
        codeOnly += '\n';
      }
      i += 1;
    } else if (state === 'block-comment') {
      if (ch === '*' && next === '/') {
        state = 'code';
        i += 2;
      } else {
        i += 1;
      }
    } else {
      if (ch === '\\' && i + 1 < source.length) {
        stringLiterals += source[i] + source[i + 1];
        i += 2;
        continue;
      }
      if (
        (state === 'single' && ch === "'") ||
        (state === 'double' && ch === '"') ||
        (state === 'template' && ch === '`')
      ) {
        stringLiterals += '\n';
        state = 'code';
        i += 1;
        continue;
      }
      stringLiterals += ch;
      i += 1;
    }
  }
  return { codeOnly, stringLiterals };
}

function stripHtmlComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '');
}

test('package.json maintains zero runtime dependencies and Vite as sole devDependency', () => {
  const pkg = JSON.parse(fs.readFileSync(path.resolve('package.json'), 'utf8'));

  const runtimeDeps = pkg.dependencies ? Object.keys(pkg.dependencies) : [];
  assert.deepEqual(runtimeDeps, []);

  const devDeps = pkg.devDependencies ? Object.keys(pkg.devDependencies) : [];
  assert.deepEqual(devDeps, ['vite']);
});

test('production source and index.html pass zero-tracking, anti-DOM-injection, and no-external-asset audit', () => {
  const srcFiles = listFilesRecursive(path.resolve('src'));
  const htmlPath = path.resolve('index.html');
  const htmlRaw = fs.readFileSync(htmlPath, 'utf8');
  const htmlClean = stripHtmlComments(htmlRaw);

  // Verify inline SVG data URI favicon and zero external stylesheet/script/font tags in index.html
  assert.match(htmlClean, /rel="icon"[\s\S]*href="data:image\/svg\+xml,/);
  assert.equal(/<script[^>]+src=["']https?:\/\//i.test(htmlClean), false);
  assert.equal(/<link[^>]+href=["']https?:\/\//i.test(htmlClean), false);

  const forbiddenDomPatterns = [
    /\.\s*innerHTML\b/,
    /\.\s*outerHTML\b/,
    /\binsertAdjacentHTML\s*\(/,
    /\bdocument\s*\.\s*write\s*\(/
  ];

  const forbiddenStoragePatterns = [
    /\blocalStorage\b/,
    /\bsessionStorage\b/,
    /\bindexedDB\b/,
    /\bdocument\s*\.\s*cookie\b/,
    /\bwindow\s*\.\s*caches\b/
  ];

  const forbiddenNetworkPatterns = [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\bnew\s+WebSocket\b/,
    /\bnew\s+EventSource\b/,
    /\bsendBeacon\s*\(/
  ];

  const forbiddenExternalAssetPatterns = [
    /fonts\.googleapis\.com/i,
    /fonts\.gstatic\.com/i,
    /cdn\.jsdelivr\.net/i,
    /unpkg\.com/i,
    /cdnjs\.cloudflare\.com/i,
    /googletagmanager\.com/i,
    /google-analytics\.com/i,
    /plausible\.io/i,
    /mixpanel\.com/i,
    /sentry\.io/i
  ];

  for (const filePath of srcFiles) {
    const raw = fs.readFileSync(filePath, 'utf8');
    const { codeOnly, stringLiterals } = analyzeJsSource(raw);
    const rel = path.relative(process.cwd(), filePath);

    for (const pattern of forbiddenDomPatterns) {
      assert.equal(pattern.test(codeOnly), false, `Forbidden DOM injection pattern ${pattern} in ${rel}`);
    }
    for (const pattern of forbiddenStoragePatterns) {
      assert.equal(pattern.test(codeOnly), false, `Forbidden persistent storage ${pattern} in ${rel}`);
    }
    for (const pattern of forbiddenNetworkPatterns) {
      assert.equal(pattern.test(codeOnly), false, `Forbidden runtime network API ${pattern} in ${rel}`);
    }
    for (const pattern of forbiddenExternalAssetPatterns) {
      assert.equal(
        pattern.test(codeOnly) || pattern.test(stringLiterals),
        false,
        `Forbidden external asset/analytics ${pattern} in ${rel}`
      );
    }

    if (!rel.includes(`${path.sep}i18n${path.sep}`)) {
      assert.equal(
        /(innerHTML|outerHTML|insertAdjacentHTML|localStorage|sessionStorage|indexedDB|XMLHttpRequest|sendBeacon)/.test(
          stringLiterals
        ),
        false,
        `Forbidden API literal found outside i18n in ${rel}`
      );
    }
  }
});

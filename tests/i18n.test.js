import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { EN_DICTIONARY } from '../src/i18n/en.js';
import { ID_DICTIONARY } from '../src/i18n/id.js';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, flattenKeys, t } from '../src/i18n/i18n.js';

function findDuplicateObjectKeys(sourceText) {
  // Simple indentation/brace-aware check per object block isn't needed if we count identical property lines
  // within each brace depth using a stack of Sets.
  const stack = [new Set()];
  const duplicates = [];
  const lines = sourceText.split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('//') || line.startsWith('/*') || line.startsWith('*')) {
      continue;
    }
    const keyMatch = /^['"]?([a-zA-Z0-9_-]+)['"]?\s*:/.exec(line);
    if (keyMatch) {
      const currentScope = stack[stack.length - 1];
      if (currentScope.has(keyMatch[1])) {
        duplicates.push(keyMatch[1]);
      } else {
        currentScope.add(keyMatch[1]);
      }
    }
    const opens = (line.match(/\{/g) || []).length;
    const closes = (line.match(/\}/g) || []).length;
    for (let i = 0; i < opens; i += 1) {
      stack.push(new Set());
    }
    for (let i = 0; i < closes; i += 1) {
      if (stack.length > 1) {
        stack.pop();
      }
    }
  }
  return duplicates;
}

test('i18n dictionaries have 100% key parity and zero empty values', () => {
  assert.equal(DEFAULT_LANGUAGE, 'id');
  assert.deepEqual(SUPPORTED_LANGUAGES, ['id', 'en']);

  const idFlat = flattenKeys(ID_DICTIONARY);
  const enFlat = flattenKeys(EN_DICTIONARY);

  const idKeys = Object.keys(idFlat).sort();
  const enKeys = Object.keys(enFlat).sort();

  assert.deepEqual(idKeys, enKeys);
  assert.ok(idKeys.length > 70);

  for (const key of idKeys) {
    assert.equal(typeof idFlat[key], 'string', `ID value for ${key} must be string`);
    assert.equal(typeof enFlat[key], 'string', `EN value for ${key} must be string`);
    assert.ok(idFlat[key].trim().length > 0, `ID key ${key} must not be empty`);
    assert.ok(enFlat[key].trim().length > 0, `EN key ${key} must not be empty`);
  }
});

test('i18n source files contain zero duplicate keys within any object scope', () => {
  const idSource = fs.readFileSync(path.resolve('src/i18n/id.js'), 'utf8');
  const enSource = fs.readFileSync(path.resolve('src/i18n/en.js'), 'utf8');

  assert.deepEqual(findDuplicateObjectKeys(idSource), []);
  assert.deepEqual(findDuplicateObjectKeys(enSource), []);
});

test('t() interpolates parameters and keeps canonical URLs/DOIs untouched', () => {
  const idMsg = t('id', 'a11y.activeFilterStatus', {
    count: 1,
    total: 3,
    domain: 'Psikoedukasi'
  });
  const enMsg = t('en', 'a11y.activeFilterStatus', {
    count: 1,
    total: 3,
    domain: 'Psychoeducation'
  });

  assert.equal(idMsg, 'Menampilkan 1 dari 3 aplikasi pada domain: Psikoedukasi.');
  assert.equal(enMsg, 'Showing 1 of 3 applications in domain: Psychoeducation.');
  assert.ok(t('id', 'diagram.identitySub').includes('0009-0004-2394-2559'));
  assert.ok(t('en', 'diagram.identitySub').includes('0009-0004-2394-2559'));
  assert.equal(t('id', 'diagram.identitySubLine2'), '0009-0004-2394-2559');
  assert.equal(t('en', 'diagram.identitySubLine2'), '0009-0004-2394-2559');
  assert.equal(t('id', 'diagram.archivalSubLine1'), 'MIT License · v1.0.0');
  assert.equal(t('en', 'diagram.archivalSubLine1'), 'MIT License · v1.0.0');
  assert.equal(t('id', 'diagram.archivalSubLine2'), '2026-12-12');
  assert.equal(t('en', 'diagram.archivalSubLine2'), '2026-12-12');
  assert.deepEqual(
    t('id', 'ledger.roadmapStages').map((s) => s.status),
    ['completed', 'completed', 'planned', 'planned']
  );
  assert.deepEqual(
    t('en', 'ledger.roadmapStages').map((s) => s.status),
    ['completed', 'completed', 'planned', 'planned']
  );
  assert.equal(t('id', 'metrics.apa7RefsLabel'), 'Referensi APA 7 Tercatat');
  assert.equal(t('id', 'metrics.activeRefDoisLabel'), 'Referensi dengan DOI Aktif');
  assert.equal(t('id', 'metrics.runtimeDepsLabel'), 'Dependensi Runtime Produksi');
  assert.equal(t('en', 'metrics.apa7RefsLabel'), 'APA 7 References Recorded');
  assert.equal(t('en', 'metrics.activeRefDoisLabel'), 'References with Active DOIs');
  assert.equal(t('en', 'metrics.runtimeDepsLabel'), 'Production Runtime Dependencies');
});

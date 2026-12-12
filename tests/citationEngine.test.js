import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS } from '../src/logic/portfolioCatalog.js';
import {
  buildAllCitationsBundle,
  buildApa7Citation,
  buildBibtexCitation,
  escapeBibtex,
  validateCitationMetadata
} from '../src/logic/citationEngine.js';

test('buildApa7Citation produces deterministic, accurate APA 7 software release citations', () => {
  const apa1 = buildApa7Citation('platform-psikoedukasi');
  const apa2 = buildApa7Citation('toolkit-regulasi-diri');
  const apa3 = buildApa7Citation('simulator-desain-riset');

  assert.equal(
    apa1,
    'Marindal, Y. Y. (2026). Platform Asesmen Mandiri & Psikoedukasi Interaktif (Version 1.0.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25116448'
  );
  assert.equal(
    apa2,
    'Marindal, Y. Y. (2026). Toolkit Interaktif Regulasi Diri & Ketenangan Pra-Performa (Version 1.0.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25116467'
  );
  assert.equal(
    apa3,
    'Marindal, Y. Y. (2026). Simulator Interaktif Desain Riset & Validitas Internal (Version 1.0.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25116486'
  );

  assert.equal(apa1, buildApa7Citation('platform-psikoedukasi'));
});

test('buildBibtexCitation generates valid @software entries with unique keys and escaped characters', () => {
  const bib1 = buildBibtexCitation('platform-psikoedukasi');
  const bib2 = buildBibtexCitation('toolkit-regulasi-diri');
  const bib3 = buildBibtexCitation('simulator-desain-riset');

  assert.match(bib1, /^@software\{marindal_2026_25116448,/);
  assert.match(bib2, /^@software\{marindal_2026_25116467,/);
  assert.match(bib3, /^@software\{marindal_2026_25116486,/);

  assert.ok(bib1.includes('title     = {{Platform Asesmen Mandiri \\& Psikoedukasi Interaktif}},'));
  assert.ok(bib1.includes('doi       = {10.5281/zenodo.25116448},'));
  assert.ok(bib1.includes('url       = {https://doi.org/10.5281/zenodo.25116448},'));
  assert.ok(bib1.includes('month     = dec,'));
  assert.ok(bib1.includes('version   = {v1.0.0},'));
});

test('escapeBibtex escapes reserved BibTeX symbols correctly', () => {
  assert.equal(escapeBibtex('A & B_1 % $ # {x} ~ ^ \\'), 'A \\& B\\_1 \\% \\$ \\# \\{x\\} \\textasciitilde{} \\textasciicircum{} \\textbackslash{}');
});

test('buildAllCitationsBundle outputs all three projects in catalog order without extraneous text', () => {
  const apaBundle = buildAllCitationsBundle('apa7');
  const apaEntries = apaBundle.split('\n\n');
  assert.equal(apaEntries.length, 3);
  assert.ok(apaEntries[0].includes('25116448'));
  assert.ok(apaEntries[1].includes('25116467'));
  assert.ok(apaEntries[2].includes('25116486'));

  const bibBundle = buildAllCitationsBundle('bibtex');
  const bibEntries = bibBundle.split('\n\n');
  assert.equal(bibEntries.length, 3);
  assert.ok(bibEntries.every((entry) => entry.startsWith('@software{') && entry.endsWith('}')));
});

test('citation engine rejects unknown project IDs, incomplete metadata, and unsupported formats', () => {
  assert.throws(
    () => buildApa7Citation('unknown-app'),
    (err) => err.code === 'UNKNOWN_PROJECT_ID'
  );

  assert.throws(
    () => buildAllCitationsBundle('ris'),
    (err) => err.code === 'UNSUPPORTED_FORMAT'
  );

  const incompleteCatalog = [
    {
      ...PORTFOLIO_PROJECTS[0],
      zenodo: {
        ...PORTFOLIO_PROJECTS[0].zenodo,
        publisher: '',
        doi: ''
      }
    }
  ];

  const validation = validateCitationMetadata(incompleteCatalog[0]);
  assert.equal(validation.valid, false);
  assert.deepEqual(validation.missingFields, ['publisher', 'doi']);

  assert.throws(
    () => buildBibtexCitation(incompleteCatalog[0].id, incompleteCatalog),
    (err) => err.code === 'INCOMPLETE_METADATA' && err.missingFields.includes('publisher')
  );
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HUB_IDENTITY,
  PORTFOLIO_CATALOG,
  PORTFOLIO_PROJECTS,
  RESEARCHER_PROFILE,
  ROADMAP_STAGES,
  computeEcosystemMetrics,
  getAvailableDomains,
  getProjectById
} from '../src/logic/portfolioCatalog.js';

test('catalog contains exact canonical researcher identity and hub metadata', () => {
  assert.equal(HUB_IDENTITY.name, 'YAKOBMARINDAL-HUB');
  assert.equal(HUB_IDENTITY.productName, 'Open-Science Digital Psychology Lab & Portfolio Hub');
  assert.equal(HUB_IDENTITY.interfaceName, 'OBSIDIAN EDITORIAL STUDIO');
  assert.equal(HUB_IDENTITY.deploymentStatus, 'live');
  assert.equal(HUB_IDENTITY.targetUrl, 'https://yakobmarindal.netlify.app');
  assert.equal(HUB_IDENTITY.targetRepositoryUrl, 'https://github.com/yakobmarindal/yakobmarindal-hub');
  assert.equal(HUB_IDENTITY.license, 'MIT');

  assert.equal(RESEARCHER_PROFILE.fullName, 'Yakob Yenbiser Marindal');
  assert.equal(RESEARCHER_PROFILE.monogram, 'YM');
  assert.equal(
    RESEARCHER_PROFILE.affiliation,
    'Department of Psychology, Universitas Pendidikan Muhammadiyah (UNIMUDA) Sorong, Southwest Papua, Indonesia'
  );
  assert.equal(RESEARCHER_PROFILE.orcidUrl, 'https://orcid.org/0009-0004-2394-2559');
  assert.equal(RESEARCHER_PROFILE.githubUrl, 'https://github.com/yakobmarindal');
  assert.equal(RESEARCHER_PROFILE.email, 'yymarindal@gmail.com');
  assert.equal(RESEARCHER_PROFILE.mailtoUrl, 'mailto:yymarindal@gmail.com');
});

test('catalog holds exactly three projects with unique IDs and canonical metadata', () => {
  assert.equal(PORTFOLIO_PROJECTS.length, 3);

  const ids = new Set(PORTFOLIO_PROJECTS.map((p) => p.id));
  const dois = new Set(PORTFOLIO_PROJECTS.map((p) => p.zenodo.doi));
  assert.equal(ids.size, 3);
  assert.equal(dois.size, 3);

  const [p1, p2, p3] = PORTFOLIO_PROJECTS;

  assert.equal(p1.slug, 'platform-psikoedukasi');
  assert.equal(p1.title, 'Platform Asesmen Mandiri & Psikoedukasi Interaktif');
  assert.equal(p1.liveUrl, 'https://platform-psikoedukasi.netlify.app');
  assert.equal(p1.repositoryUrl, 'https://github.com/yakobmarindal/platform-psikoedukasi');
  assert.equal(p1.zenodo.doiUrl, 'https://doi.org/10.5281/zenodo.25116448');
  assert.equal(p1.version, 'v1.0.0');
  assert.equal(p1.releaseDate, '2026-12-12');
  assert.equal(p1.metrics.automatedTests, 119);
  assert.equal(p1.metrics.apa7References, 6);
  assert.equal(p1.metrics.activeDoiReferences, 5);
  assert.equal(p1.metrics.pdfExportPages, 2);
  assert.equal(p1.trackingServices, 0);

  assert.equal(p2.slug, 'toolkit-regulasi-diri');
  assert.equal(p2.title, 'Toolkit Interaktif Regulasi Diri & Ketenangan Pra-Performa');
  assert.equal(p2.liveUrl, 'https://toolkit-regulasi-diri.netlify.app');
  assert.equal(p2.repositoryUrl, 'https://github.com/yakobmarindal/toolkit-regulasi-diri');
  assert.equal(p2.zenodo.doiUrl, 'https://doi.org/10.5281/zenodo.25116467');
  assert.equal(p2.version, 'v1.0.0');
  assert.equal(p2.releaseDate, '2026-12-12');
  assert.equal(p2.metrics.automatedTests, 97);
  assert.equal(p2.metrics.apa7References, 11);
  assert.equal(p2.metrics.activeDoiReferences, 9);
  assert.equal(p2.metrics.localWebAudioDefaultOff, true);
  assert.equal(p2.trackingServices, 0);

  assert.equal(p3.slug, 'simulator-desain-riset');
  assert.equal(p3.title, 'Simulator Interaktif Desain Riset & Validitas Internal');
  assert.equal(p3.liveUrl, 'https://simulator-desain-riset.netlify.app');
  assert.equal(p3.repositoryUrl, 'https://github.com/yakobmarindal/simulator-desain-riset');
  assert.equal(p3.zenodo.doiUrl, 'https://doi.org/10.5281/zenodo.25116486');
  assert.equal(p3.version, 'v1.0.0');
  assert.equal(p3.releaseDate, '2026-12-12');
  assert.equal(p3.metrics.automatedTests, 57);
  assert.equal(p3.metrics.apa7References, 7);
  assert.equal(p3.metrics.activeDoiReferences, 4);
  assert.equal(p3.metrics.experimentalDesigns, 9);
  assert.equal(p3.metrics.internalValidityThreats, 8);
  assert.equal(p3.metrics.cdpVerifiedWcagAndPdf, true);
  assert.equal(p3.trackingServices, 0);
});

test('catalog and nested structures are deeply immutable', () => {
  assert.equal(Object.isFrozen(PORTFOLIO_CATALOG), true);
  assert.equal(Object.isFrozen(PORTFOLIO_PROJECTS), true);
  assert.equal(Object.isFrozen(RESEARCHER_PROFILE), true);
  assert.equal(Object.isFrozen(ROADMAP_STAGES), true);
  assert.equal(Object.isFrozen(ROADMAP_STAGES[1]), true);
  assert.equal(Object.isFrozen(PORTFOLIO_PROJECTS[0].metrics), true);
  assert.equal(Object.isFrozen(PORTFOLIO_PROJECTS[0].zenodo), true);
  assert.equal(Object.isFrozen(PORTFOLIO_PROJECTS[0].zenodo.keywords), true);
  assert.equal(Object.isFrozen(PORTFOLIO_PROJECTS[0].features.id), true);

  assert.throws(() => {
    PORTFOLIO_PROJECTS[0].title = 'Mutated';
  }, TypeError);

  assert.throws(() => {
    PORTFOLIO_PROJECTS[0].metrics.automatedTests = 999;
  }, TypeError);

  assert.throws(() => {
    PORTFOLIO_PROJECTS[0].zenodo.keywords.push('tampered');
  }, TypeError);
});

test('computeEcosystemMetrics computes aggregate values directly from projects without hardcoding', () => {
  const metrics = computeEcosystemMetrics();
  assert.equal(Object.isFrozen(metrics), true);
  assert.equal(metrics.totalApps, 3);
  assert.equal(metrics.liveApps, 3);
  assert.equal(metrics.zenodoDois, 3);
  assert.equal(metrics.automatedTests, 273);
  assert.equal(metrics.apa7References, 24);
  assert.equal(metrics.activeDoiReferences, 18);
  assert.equal(metrics.trackingServices, 0);
  assert.equal(metrics.runtimeDependencies, 0);

  // Verify computation dynamically responds to project input subset
  const subset = computeEcosystemMetrics([PORTFOLIO_PROJECTS[0], PORTFOLIO_PROJECTS[2]]);
  assert.equal(subset.totalApps, 2);
  assert.equal(subset.zenodoDois, 2);
  assert.equal(subset.automatedTests, 176);
  assert.equal(subset.apa7References, 13);
  assert.equal(subset.activeDoiReferences, 9);
});

test('lookup helpers resolve valid project IDs and domain list cleanly', () => {
  assert.equal(getProjectById('toolkit-regulasi-diri')?.order, 2);
  assert.equal(getProjectById('non-existent'), null);
  assert.deepEqual(getAvailableDomains(), [
    'psychoeducation',
    'self-regulation',
    'research-methodology'
  ]);
});

test('canonical roadmap marks Stage 1 and Stage 2 completed while keeping Stages 3 and 4 planned', () => {
  assert.equal(ROADMAP_STAGES.length, 4);
  assert.equal(PORTFOLIO_CATALOG.roadmap, ROADMAP_STAGES);
  assert.deepEqual(
    ROADMAP_STAGES.map((stage) => ({ id: stage.id, status: stage.status })),
    [
      { id: 'stage-1', status: 'completed' },
      { id: 'stage-2', status: 'completed' },
      { id: 'stage-3', status: 'planned' },
      { id: 'stage-4', status: 'planned' }
    ]
  );
  assert.throws(() => {
    ROADMAP_STAGES[2].status = 'completed';
  }, TypeError);
});

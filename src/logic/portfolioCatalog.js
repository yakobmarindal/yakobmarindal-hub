/**
 * Canonical, deeply immutable portfolio catalog and pure ecosystem metrics.
 * Single source of truth for researcher identity, three software releases,
 * verified DataCite/ORCID metadata, and aggregated metrics.
 */

export function deepFreeze(value) {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  Object.freeze(value);

  if (Array.isArray(value)) {
    for (const item of value) {
      deepFreeze(item);
    }
  } else {
    for (const key of Object.keys(value)) {
      deepFreeze(value[key]);
    }
  }

  return value;
}

export const HUB_IDENTITY = deepFreeze({
  id: 'yakobmarindal-hub',
  name: 'YAKOBMARINDAL-HUB',
  productName: 'Open-Science Digital Psychology Lab & Portfolio Hub',
  interfaceName: 'OBSIDIAN EDITORIAL STUDIO',
  targetUrl: 'https://yakobmarindal.netlify.app',
  targetRepositoryUrl: 'https://github.com/yakobmarindal/yakobmarindal-hub',
  deploymentStatus: 'live',
  license: 'MIT',
  copyright: 'Copyright (c) 2026 Yakob Yenbiser Marindal',
  canonicalReleaseDate: '2026-12-12',
  version: 'v1.0.0'
});

export const RESEARCHER_PROFILE = deepFreeze({
  fullName: 'Yakob Yenbiser Marindal',
  monogram: 'YM',
  affiliation:
    'Department of Psychology, Universitas Pendidikan Muhammadiyah (UNIMUDA) Sorong, Southwest Papua, Indonesia',
  orcidId: '0009-0004-2394-2559',
  orcidUrl: 'https://orcid.org/0009-0004-2394-2559',
  githubUsername: 'yakobmarindal',
  githubUrl: 'https://github.com/yakobmarindal',
  email: 'yymarindal@gmail.com',
  mailtoUrl: 'mailto:yymarindal@gmail.com',
  orcidVerification: {
    verifiedAt: '2026-12-12',
    source: 'ORCID Public API v3.0',
    educationRole: 'Bachelor of Psychology (S1) — In Progress',
    rorUrl: 'https://ror.org/02pn4f312',
    publicWorksCount: 3
  }
});

export const PORTFOLIO_PROJECTS = deepFreeze([
  {
    id: 'platform-psikoedukasi',
    order: 1,
    slug: 'platform-psikoedukasi',
    title: 'Platform Asesmen Mandiri & Psikoedukasi Interaktif',
    domain: 'psychoeducation',
    status: 'live',
    liveUrl: 'https://platform-psikoedukasi.netlify.app',
    repositoryUrl: 'https://github.com/yakobmarindal/platform-psikoedukasi',
    version: 'v1.0.0',
    releaseDate: '2026-12-12',
    publicationYear: 2026,
    license: 'MIT',
    trackingServices: 0,
    runtimeDependencyCount: 0,
    description: {
      id: 'Platform asesmen mandiri non-diagnostik dan psikoedukasi berbasis literatur untuk membantu mahasiswa memahami stres akademik serta kejenuhan belajar secara privat di peramban.',
      en: 'A non-diagnostic self-reflection and literature-grounded psychoeducation platform helping university students navigate academic stress and burnout privately in the browser.'
    },
    metrics: {
      automatedTests: 119,
      apa7References: 6,
      activeDoiReferences: 5,
      pdfExportPages: 2
    },
    features: {
      id: [
        '119 automated tests tercatat pada rilis',
        '6 referensi APA 7 (5 dengan DOI aktif)',
        'Ekspor ringkasan PDF A4 2 halaman',
        '0 layanan tracking, lisensi MIT'
      ],
      en: [
        '119 automated tests recorded on release',
        '6 APA 7 references (5 with active DOIs)',
        '2-page A4 PDF summary export',
        '0 tracking services, MIT license'
      ]
    },
    zenodo: {
      doi: '10.5281/zenodo.25116448',
      doiUrl: 'https://doi.org/10.5281/zenodo.25116448',
      recordId: '25116448',
      conceptDoi: '10.5281/zenodo.25116447',
      recordUrl: 'https://zenodo.org/doi/10.5281/zenodo.25116448',
      title: 'Platform Asesmen Mandiri & Psikoedukasi Interaktif',
      creatorFull: 'Marindal, Yakob Yenbiser',
      creatorApa: 'Marindal, Y. Y.',
      creatorGiven: 'Yakob Yenbiser',
      creatorFamily: 'Marindal',
      orcidId: '0009-0004-2394-2559',
      affiliation: 'Universitas Pendidikan Muhammadiyah (UNIMUDA) Sorong',
      publisher: 'Zenodo',
      publicationYear: 2026,
      issuedDate: '2026-12-12',
      version: 'v1.0.0',
      resourceType: 'Software',
      apaResourceDescriptor: 'Computer software',
      license: 'MIT License',
      licenseId: 'MIT',
      keywords: [
        'psychology',
        'psychoeducation',
        'academic-stress',
        'zero-tracking',
        'open-science'
      ],
      supplementUrl:
        'https://github.com/yakobmarindal/platform-psikoedukasi/tree/v1.0.0',
      verifiedVia: 'DataCite REST API & DOI Content Negotiation (2026-12-12)'
    }
  },
  {
    id: 'toolkit-regulasi-diri',
    order: 2,
    slug: 'toolkit-regulasi-diri',
    title: 'Toolkit Interaktif Regulasi Diri & Ketenangan Pra-Performa',
    domain: 'self-regulation',
    status: 'live',
    liveUrl: 'https://toolkit-regulasi-diri.netlify.app',
    repositoryUrl: 'https://github.com/yakobmarindal/toolkit-regulasi-diri',
    version: 'v1.0.0',
    releaseDate: '2026-12-12',
    publicationYear: 2026,
    license: 'MIT',
    trackingServices: 0,
    runtimeDependencyCount: 0,
    description: {
      id: 'Perangkat interaktif regulasi diri pra-performa yang memadukan relaksasi otot progresif, pemandu napas lambat dengan Web Audio API lokal (default MATI), pembingkaian ulang self-talk, dan lembar sesi A4.',
      en: 'An interactive pre-performance self-regulation toolkit combining progressive muscle relaxation, slow-breathing cues via local Web Audio API (OFF by default), self-talk reframing, and A4 session sheets.'
    },
    metrics: {
      automatedTests: 97,
      apa7References: 11,
      activeDoiReferences: 9,
      pdfExportSupported: true,
      localWebAudioDefaultOff: true
    },
    features: {
      id: [
        '97 automated tests tercatat pada rilis',
        '11 referensi APA 7 (9 dengan DOI aktif)',
        'Web Audio API lokal, default MATI & dukungan PDF A4',
        '0 layanan tracking, lisensi MIT'
      ],
      en: [
        '97 automated tests recorded on release',
        '11 APA 7 references (9 with active DOIs)',
        'Local Web Audio API, OFF by default & A4 PDF support',
        '0 tracking services, MIT license'
      ]
    },
    zenodo: {
      doi: '10.5281/zenodo.25116467',
      doiUrl: 'https://doi.org/10.5281/zenodo.25116467',
      recordId: '25116467',
      conceptDoi: '10.5281/zenodo.25116466',
      recordUrl: 'https://zenodo.org/doi/10.5281/zenodo.25116467',
      title: 'Toolkit Interaktif Regulasi Diri & Ketenangan Pra-Performa',
      creatorFull: 'Marindal, Yakob Yenbiser',
      creatorApa: 'Marindal, Y. Y.',
      creatorGiven: 'Yakob Yenbiser',
      creatorFamily: 'Marindal',
      orcidId: '0009-0004-2394-2559',
      affiliation: 'Universitas Pendidikan Muhammadiyah (UNIMUDA) Sorong',
      publisher: 'Zenodo',
      publicationYear: 2026,
      issuedDate: '2026-12-12',
      version: 'v1.0.0',
      resourceType: 'Software',
      apaResourceDescriptor: 'Computer software',
      license: 'MIT License',
      licenseId: 'MIT',
      keywords: [
        'psychology',
        'self-regulation',
        'progressive-muscle-relaxation',
        'zero-tracking',
        'open-science'
      ],
      supplementUrl:
        'https://github.com/yakobmarindal/toolkit-regulasi-diri/tree/v1.0.0',
      verifiedVia: 'DataCite REST API & DOI Content Negotiation (2026-12-12)'
    }
  },
  {
    id: 'simulator-desain-riset',
    order: 3,
    slug: 'simulator-desain-riset',
    title: 'Simulator Interaktif Desain Riset & Validitas Internal',
    domain: 'research-methodology',
    status: 'live',
    liveUrl: 'https://simulator-desain-riset.netlify.app',
    repositoryUrl: 'https://github.com/yakobmarindal/simulator-desain-riset',
    version: 'v1.0.0',
    releaseDate: '2026-12-12',
    publicationYear: 2026,
    license: 'MIT',
    trackingServices: 0,
    runtimeDependencyCount: 0,
    description: {
      id: 'Studio metodologi riset kuantitatif untuk mengeksplorasi 9 desain eksperimen, notasi Campbell-Stanley, 8 ancaman validitas internal, serta cetak biru riset A4 2 halaman.',
      en: 'A quantitative research methodology simulator for exploring 9 experimental designs, Campbell-Stanley notation, 8 internal validity threats, and 2-page A4 research design blueprints.'
    },
    metrics: {
      automatedTests: 57,
      apa7References: 7,
      activeDoiReferences: 4,
      experimentalDesigns: 9,
      internalValidityThreats: 8,
      pdfExportPages: 2,
      cdpVerifiedWcagAndPdf: true
    },
    features: {
      id: [
        '57 automated tests tercatat pada rilis',
        '7 referensi APA 7 (4 dengan DOI aktif)',
        '9 desain eksperimen & 8 ancaman validitas internal',
        'WCAG 2.1 AA & PDF A4 2 halaman diverifikasi via CDP'
      ],
      en: [
        '57 automated tests recorded on release',
        '7 APA 7 references (4 with active DOIs)',
        '9 experimental designs & 8 internal validity threats',
        'WCAG 2.1 AA & 2-page A4 PDF verified via CDP'
      ]
    },
    zenodo: {
      doi: '10.5281/zenodo.25116486',
      doiUrl: 'https://doi.org/10.5281/zenodo.25116486',
      recordId: '25116486',
      conceptDoi: '10.5281/zenodo.25116485',
      recordUrl: 'https://zenodo.org/doi/10.5281/zenodo.25116486',
      title: 'Simulator Interaktif Desain Riset & Validitas Internal',
      creatorFull: 'Marindal, Yakob Yenbiser',
      creatorApa: 'Marindal, Y. Y.',
      creatorGiven: 'Yakob Yenbiser',
      creatorFamily: 'Marindal',
      orcidId: '0009-0004-2394-2559',
      affiliation: 'Universitas Pendidikan Muhammadiyah (UNIMUDA) Sorong',
      publisher: 'Zenodo',
      publicationYear: 2026,
      issuedDate: '2026-12-12',
      version: 'v1.0.0',
      resourceType: 'Software',
      apaResourceDescriptor: 'Computer software',
      license: 'MIT License',
      licenseId: 'MIT',
      keywords: [
        'psychology',
        'research-methods',
        'experimental-design',
        'internal-validity',
        'zero-tracking',
        'open-science'
      ],
      supplementUrl:
        'https://github.com/yakobmarindal/simulator-desain-riset/tree/v1.0.0',
      verifiedVia: 'DataCite REST API & DOI Content Negotiation (2026-12-12)'
    }
  }
]);

export const ROADMAP_STAGES = deepFreeze([
  { id: 'stage-1', order: 1, key: 'doi-archival', status: 'completed' },
  { id: 'stage-2', order: 2, key: 'integrated-portfolio-hub', status: 'completed' },
  { id: 'stage-3', order: 3, key: 'empirical-evaluation', status: 'planned' },
  { id: 'stage-4', order: 4, key: 'psychometric-expansion', status: 'planned' }
]);

export const PORTFOLIO_CATALOG = deepFreeze({
  hub: HUB_IDENTITY,
  researcher: RESEARCHER_PROFILE,
  projects: PORTFOLIO_PROJECTS,
  roadmap: ROADMAP_STAGES
});

export function getProjectById(projectId, projects = PORTFOLIO_PROJECTS) {
  if (typeof projectId !== 'string' || !projectId) {
    return null;
  }
  return projects.find((project) => project.id === projectId) ?? null;
}

export function getAvailableDomains(projects = PORTFOLIO_PROJECTS) {
  const seen = new Set();
  const domains = [];
  for (const project of projects) {
    if (project && typeof project.domain === 'string' && !seen.has(project.domain)) {
      seen.add(project.domain);
      domains.push(project.domain);
    }
  }
  return Object.freeze(domains);
}

/**
 * Computes aggregate portfolio metrics directly from the catalog entries.
 * Never hardcodes aggregate totals; reflects catalog metadata only.
 */
export function computeEcosystemMetrics(projects = PORTFOLIO_PROJECTS) {
  const list = Array.isArray(projects) ? projects : [];

  let liveApps = 0;
  let zenodoDois = 0;
  let automatedTests = 0;
  let apa7References = 0;
  let activeDoiReferences = 0;
  let trackingServices = 0;
  let runtimeDependencies = 0;

  for (const project of list) {
    if (!project || typeof project !== 'object') {
      continue;
    }
    if (project.status === 'live') {
      liveApps += 1;
    }
    if (project.zenodo && typeof project.zenodo.doi === 'string' && project.zenodo.doi.length > 0) {
      zenodoDois += 1;
    }
    automatedTests += Number(project.metrics?.automatedTests ?? 0);
    apa7References += Number(project.metrics?.apa7References ?? 0);
    activeDoiReferences += Number(project.metrics?.activeDoiReferences ?? 0);
    trackingServices += Number(project.trackingServices ?? 0);
    runtimeDependencies += Number(project.runtimeDependencyCount ?? 0);
  }

  return deepFreeze({
    totalApps: list.length,
    liveApps,
    zenodoDois,
    automatedTests,
    apa7References,
    activeDoiReferences,
    trackingServices,
    runtimeDependencies
  });
}

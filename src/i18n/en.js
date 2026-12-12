import { deepFreeze } from '../logic/portfolioCatalog.js';

export const EN_DICTIONARY = deepFreeze({
  meta: {
    pageTitle: 'YAKOBMARINDAL-HUB — Open-Science Digital Psychology Lab & Portfolio Hub',
    pageDescription:
      'Single-entry open-science research portfolio hub uniting three zero-tracking psychology applications, three Zenodo v1.0.0 software DOIs, ORCID profile, and APA 7 / BibTeX citation studio.'
  },
  header: {
    studioLabel: 'OBSIDIAN EDITORIAL STUDIO',
    themeToLight: 'Light Theme',
    themeToDark: 'Dark Theme',
    languageLabel: 'Language',
    languageId: 'ID',
    languageEn: 'EN',
    shareButton: 'Share Hub',
    printButton: 'Print A4 PDF',
    orcidLink: 'ORCID',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu'
  },
  nav: {
    ariaLabel: 'Primary studio navigation',
    overview: 'Overview',
    architecture: 'Architecture',
    projects: 'Research Apps',
    citation: 'Citation Studio',
    ledger: 'Privacy & Roadmap'
  },
  hero: {
    eyebrow: 'OPEN-SCIENCE DIGITAL PSYCHOLOGY LAB & PORTFOLIO HUB',
    summary:
      'A unified open-science portfolio gateway bringing together three zero-tracking psychology web applications, three permanent Zenodo software DOI archives, an ORCID researcher identity, and a deterministic APA 7 & BibTeX citation studio.',
    archiveStatusBadge: 'Three Research Applications · v1.0.0 Archived on Zenodo',
    orcidBadgeLabel: 'ORCID iD',
    orcidMetaNote: 'Public ORCID record lists Bachelor of Psychology (S1 — In Progress) & 3 software works.',
    githubButton: 'GitHub Profile',
    emailButton: 'Public Email',
    exploreProjectsCta: 'Explore 3 Apps',
    openCitationCta: 'Open Citation Studio'
  },
  metrics: {
    sectionTitle: 'Aggregate Catalog Metrics',
    appsValueSuffix: 'Apps',
    appsLabel: 'Live Catalog Applications',
    appsNote: 'All archived at v1.0.0',
    doisValueSuffix: 'Zenodo DOIs',
    doisLabel: 'Permanent Software DOIs',
    doisNote: 'Distinct from literature reference DOIs',
    testsValueSuffix: 'Tests',
    testsLabel: 'Recorded Automated Tests',
    testsNote: 'Sum across 3 apps (119 + 97 + 57), not hub repo tests',
    trackersValueSuffix: 'Trackers',
    trackersLabel: 'Configured Tracking Services',
    trackersNote: 'Backed by backend-free architecture & privacy audit',
    secondaryStripTitle: 'Catalog Literature & Dependency Breakdown',
    apa7RefsLabel: 'APA 7 References Recorded',
    activeRefDoisLabel: 'References with Active DOIs',
    runtimeDepsLabel: 'Production Runtime Dependencies'
  },
  diagram: {
    eyebrow: 'CONCEPTUAL ECOSYSTEM',
    title: 'Portfolio Flow & Open-Science Archival Layer',
    subtitle:
      'This diagram illustrates the conceptual relationship from three independent client-side applications toward open-science archival and permanent Zenodo DOI / ORCID attribution—without runtime coupling or shared user data.',
    svgTitle: 'YAKOBMARINDAL-HUB Ecosystem Architecture Diagram',
    svgDesc:
      'Conceptual flow from App #1 Psychoeducation, App #2 Self-Regulation, and App #3 Research Design toward Open-Science Archival and permanent Zenodo DOI plus ORCID attribution.',
    node1Tag: '#1',
    node1Title: 'Psychoeducation',
    node1Sub: '119 tests · 6 refs',
    node2Tag: '#2',
    node2Title: 'Self-Regulation',
    node2Sub: '97 tests · 11 refs',
    node3Tag: '#3',
    node3Title: 'Research Design',
    node3Sub: '57 tests · 7 refs',
    archivalTitle: 'Open-Science Archival',
    archivalSub: 'MIT License · v1.0.0 · 2026-12-12',
    archivalSubLine1: 'MIT License · v1.0.0',
    archivalSubLine2: '2026-12-12',
    identityTitle: 'Zenodo DOI + ORCID',
    identitySub: '3 Software DOIs · 0009-0004-2394-2559',
    identitySubLine1: '3 Software DOIs',
    identitySubLine2: '0009-0004-2394-2559',
    interactiveHint: 'Activate app nodes #1–#3 via click or keyboard (Enter/Space) to load their citation in Citation Studio.'
  },
  projects: {
    eyebrow: 'RESEARCH SOFTWARE CATALOG',
    title: 'Three Zenodo-Archived Psychology Applications',
    subtitle:
      'Each application runs independently on the client side with zero tracking, MIT licensing, and a v1.0.0 Zenodo archive dated 2026-12-12.',
    filterLabel: 'Filter by psychology domain',
    statusLive: 'Live (Catalog)',
    versionLabel: 'Version',
    releaseDateLabel: 'Archive Date',
    licenseLabel: 'License',
    testsLabel: 'Automated Tests',
    apa7Label: 'APA 7 References',
    activeDoiLabel: 'Active Ref. DOIs',
    doiLabel: 'Zenodo DOI',
    liveUrlLabel: 'App URL',
    repoUrlLabel: 'Repository'
  },
  domains: {
    all: 'All Domains',
    psychoeducation: 'Psychoeducation & Academic Stress',
    'self-regulation': 'Pre-Performance Self-Regulation',
    'research-methodology': 'Research Design & Validity'
  },
  cta: {
    openLive: 'Open Live App',
    openRepo: 'GitHub Repository',
    openZenodo: 'Zenodo DOI Archive',
    citeApp: 'Cite (APA 7 / BibTeX)'
  },
  citation: {
    eyebrow: 'DETERMINISTIC CITATION ENGINE',
    title: 'Citation Studio — APA 7 & BibTeX',
    subtitle:
      'Generates software release citations from the three Zenodo records statically and locally (verified via DataCite REST API & DOI Content Negotiation during development). Keeps the 3 software DOIs strictly separate from the 24 internal APA 7 literature references.',
    projectSelectorLabel: 'Select Software Release Source',
    allProjectsOption: 'All 3 Projects (Complete Bundle)',
    formatTablistLabel: 'Citation output format',
    tabApa7: 'APA 7',
    tabBibtex: 'BibTeX',
    textareaLabel: 'Read-only citation preview',
    copyButton: 'Copy Citation',
    metadataSourceLabel: 'Metadata Source',
    metadataScopeNote: 'Scope: 3 Zenodo v1.0.0 software releases (not the 24 APA 7 literature references).'
  },
  clipboard: {
    idle: 'Activate copy to place the text on your clipboard.',
    copiedApi: 'Copied to clipboard via the Clipboard API.',
    copiedFallback: 'Copied to clipboard via the compatibility fallback.',
    failed: 'Automatic copy failed. Please select the text in the preview box and copy manually.'
  },
  share: {
    dialogTitle: 'Share YAKOBMARINDAL-HUB',
    dialogDescription:
      'Copy a public portfolio invitation message or trigger your browser share sheet. This message only contains public hub metadata—never citation drafts or session state.',
    previewLabel: 'Public invitation message preview',
    copyButton: 'Copy Invitation',
    nativeShareButton: 'Share via Browser',
    closeButton: 'Close Panel',
    sharedSuccess: 'System share dialog completed.',
    shareCancelled: 'Sharing cancelled by user.',
    shareUnavailable: 'Web Share API is unavailable in this browser. Use Copy Invitation instead.',
    shareFailed: 'Unable to invoke Web Share API. Please copy the invitation message manually.'
  },
  ledger: {
    eyebrow: 'OPEN-SCIENCE TRANSPARENCY & GOVERNANCE',
    title: 'Privacy Ledger, Ethical Boundaries & Roadmap',
    privacyTitle: 'Privacy & Zero-Tracking Ledger',
    privacySubtitle:
      'Zero-tracking claims are grounded in static architecture and automated source-code audits rather than UI labels alone.',
    privacyItems: [
      '100% client-side execution with zero backend or data-collection servers',
      '0 analytics services, 0 telemetry SDKs, 0 tracking pixels',
      '0 persistent storage (no localStorage, sessionStorage, IndexedDB, or cookies)',
      '0 automatic runtime network requests (no fetch, XHR, or WebSocket)',
      '0 third-party runtime assets (no CDNs, Google Fonts, external scripts, or remote images)',
      '0 production runtime dependencies (Vite is used strictly as a build devDependency)'
    ],
    ethicsTitle: 'Ethical Boundaries & Evidence Distinction',
    ethicsSubtitle:
      'Every application in this portfolio is an educational and methodological resource with explicit scientific boundaries.',
    ethicsBoundaries: [
      'Educational and conceptual exploration media; provides no psychological diagnosis',
      'Does not replace consultation with licensed psychologists or healthcare professionals',
      'Does not replace institutional ethics review boards or methodology supervisors',
      'Citing APA 7 literature does not by itself establish empirical or clinical efficacy'
    ],
    evidenceInformedTitle: 'Evidence-Informed (Literature-Grounded)',
    evidenceInformedDesc:
      'Psychoeducational content, self-regulation exercises, and research design taxonomies are informed by 24 APA 7 scholarly references (18 with active DOIs).',
    empiricallyValidatedTitle: 'Empirically Validated (Not Yet Conducted)',
    empiricallyValidatedDesc:
      'Empirical validation requires formal user studies (e.g., SUS usability evaluation and field trials). Neither the hub nor the ecosystem claims empirical validation yet.',
    roadmapTitle: 'Open-Science Roadmap (4 Stages)',
    roadmapSubtitle: 'Stage statuses reflect actual verified progress without overstatement.',
    statusLabels: {
      completed: 'Completed',
      'in-progress': 'In Progress',
      planned: 'Planned'
    },
    roadmapStages: [
      {
        stage: 'Stage 1',
        title: 'Permanent Software DOI Archival',
        status: 'completed',
        detail:
          'All three psychology applications hold Zenodo v1.0.0 archives (2026-12-12) under the MIT License with permanent DOIs.'
      },
      {
        stage: 'Stage 2',
        title: 'Integrated Portfolio Hub (This Project)',
        status: 'completed',
        detail:
          'Unifies researcher identity, three applications, Zenodo DOIs, APA 7/BibTeX citation engine, and privacy-ethics transparency inside the OBSIDIAN EDITORIAL STUDIO interface, now live at yakobmarindal.netlify.app.'
      },
      {
        stage: 'Stage 3',
        title: 'Empirical Evaluation & OSF Documentation',
        status: 'planned',
        detail:
          'Planned usability evaluation via the System Usability Scale (SUS) and optional Open Science Framework (OSF) study documentation; not yet executed.'
      },
      {
        stage: 'Stage 4',
        title: 'Open Psychometric Expansion',
        status: 'planned',
        detail:
          'Future research direction for open psychometric instruments and methodology modules following empirical evaluation; not yet built.'
      }
    ]
  },
  ethics: {
    footerStatement:
      'Ethics Notice: All applications are educational and non-diagnostic; they do not substitute for professional psychological care, ethics boards, or research supervisors.'
  },
  footer: {
    zeroTrackingNote:
      'Zero-Tracking Architecture: no trackers, no persistent browser storage, no automatic network requests.',
    archiveNote:
      'Software Archives: Three Research Applications · v1.0.0 Archived on Zenodo.',
    licensePrefix: 'License',
    hubRepoLabel: 'Hub Repository',
    hubUrlLabel: 'Canonical Hub URL',
    printCta: 'Print A4 PDF Summary'
  },
  print: {
    documentTitle: 'OPEN-SCIENCE RESEARCH PORTFOLIO EXECUTIVE SUMMARY — YAKOBMARINDAL-HUB',
    documentSubtitle: 'Open-Science Digital Psychology Lab & Portfolio Hub · A4 Print Summary',
    statusNote: 'Three Research Applications · v1.0.0 Archived on Zenodo · Catalog 2026-12-12',
    runtimeDepsShort: 'Runtime Deps',
    hubLabel: 'Hub',
    repoLabel: 'Repo',
    svgAriaLabel: 'Conceptual flow from three applications to Zenodo archival and ORCID',
    researcherSection: 'Researcher Identity',
    metricsSection: 'Aggregate Catalog Metrics',
    catalogSection: 'Three Research Software Applications & Zenodo Archives',
    citationSection: 'Software Release Citations (APA 7)',
    architectureSection: 'Conceptual Portfolio Architecture',
    architectureSummary:
      'App #1 (Psychoeducation, 119 tests) -> App #2 (Self-Regulation, 97 tests) -> App #3 (Research Design, 57 tests) -> Open-Science Archival (MIT, v1.0.0) -> Zenodo DOIs (3 archives) & ORCID (0009-0004-2394-2559). Applications remain independent client-side tools.',
    ethicsSection: 'Privacy, Ethical Boundaries & Evidence Status',
    ethicsBody:
      'Zero-tracking (0 trackers, 0 runtime dependencies, 0 persistent storage, no backend or automatic fetch). Evidence-informed across 24 APA 7 references (18 active DOIs); not a substitute for diagnosis, ethics review, or supervision. Empirical evaluation (SUS/OSF) remains planned.',
    tableHeaders: {
      project: 'Application',
      liveUrl: 'Live URL',
      zenodoDoi: 'Zenodo DOI',
      version: 'Version',
      tests: 'Tests',
      refs: 'APA 7 (DOI)'
    }
  },
  a11y: {
    skipToContent: 'Skip to main content',
    externalLinkNewTab: '(opens in new tab)',
    activeFilterStatus: 'Showing {count} of {total} applications in domain: {domain}.',
    themeAnnounceDark: 'Theme switched to Dark Obsidian.',
    themeAnnounceLight: 'Theme switched to Light Warm Alabaster.',
    languageAnnounce: 'Interface language set to English.',
    citationUpdated: 'Citation preview updated for {target} in {format} format.'
  },
  errors: {
    citationUnavailable: 'Citation could not be generated because metadata is incomplete or the project ID is unknown.'
  },
  empty: {
    noProjectsTitle: 'No applications match the selected domain filter',
    noProjectsDescription: 'Select "All Domains" to display all three applications in the catalog again.',
    resetFilterButton: 'Show All Applications'
  }
});

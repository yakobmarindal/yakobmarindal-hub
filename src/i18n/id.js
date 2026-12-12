import { deepFreeze } from '../logic/portfolioCatalog.js';

export const ID_DICTIONARY = deepFreeze({
  meta: {
    pageTitle: 'YAKOBMARINDAL-HUB — Open-Science Digital Psychology Lab & Portfolio Hub',
    pageDescription:
      'Gerbang portofolio riset terbuka satu pintu untuk tiga aplikasi psikologi tanpa pelacak, tiga DOI arsip Zenodo v1.0.0, profil ORCID, serta studio sitasi APA 7 & BibTeX.'
  },
  header: {
    studioLabel: 'OBSIDIAN EDITORIAL STUDIO',
    themeToLight: 'Tema Terang',
    themeToDark: 'Tema Gelap',
    languageLabel: 'Bahasa',
    languageId: 'ID',
    languageEn: 'EN',
    shareButton: 'Bagikan Hub',
    printButton: 'Cetak PDF A4',
    orcidLink: 'ORCID',
    menuOpen: 'Buka menu navigasi',
    menuClose: 'Tutup menu navigasi'
  },
  nav: {
    ariaLabel: 'Navigasi utama studio',
    overview: 'Ringkasan',
    architecture: 'Arsitektur',
    projects: 'Aplikasi Riset',
    citation: 'Studio Sitasi',
    ledger: 'Privasi & Peta Jalan'
  },
  hero: {
    eyebrow: 'OPEN-SCIENCE DIGITAL PSYCHOLOGY LAB & PORTFOLIO HUB',
    summary:
      'Gerbang portofolio riset terbuka satu pintu yang menghimpun tiga aplikasi web psikologi tanpa pelacak, tiga arsip perangkat lunak ber-DOI permanen di Zenodo, identitas akademik ORCID, serta mesin sitasi APA 7 dan BibTeX.',
    archiveStatusBadge: 'Tiga Aplikasi Riset · v1.0.0 Diarsipkan di Zenodo',
    orcidBadgeLabel: 'ORCID iD',
    orcidMetaNote: 'Profil publik ORCID tercatat dengan pendidikan S1 Psikologi (berjalan) & 3 karya perangkat lunak.',
    githubButton: 'GitHub Profil',
    emailButton: 'Email Publik',
    exploreProjectsCta: 'Jelajahi 3 Aplikasi',
    openCitationCta: 'Buka Studio Sitasi'
  },
  metrics: {
    sectionTitle: 'Metrik Agregat Katalog',
    appsValueSuffix: 'Aplikasi',
    appsLabel: 'Aplikasi Live di Katalog',
    appsNote: 'Seluruhnya berarsip v1.0.0',
    doisValueSuffix: 'DOI Zenodo',
    doisLabel: 'DOI Permanen Perangkat Lunak',
    doisNote: 'Berbeda dari DOI referensi literatur',
    testsValueSuffix: 'Pengujian',
    testsLabel: 'Catatan Pengujian Otomatis',
    testsNote: 'Agregasi 3 proyek (119 + 97 + 57), bukan tes repo hub',
    trackersValueSuffix: 'Pelacak',
    trackersLabel: 'Layanan Pelacakan Konfigurasi',
    trackersNote: 'Didukung desain tanpa backend & audit privasi',
    secondaryStripTitle: 'Rincian Literatur & Dependensi Katalog',
    apa7RefsLabel: 'Referensi APA 7 Tercatat',
    activeRefDoisLabel: 'Referensi dengan DOI Aktif',
    runtimeDepsLabel: 'Dependensi Runtime Produksi'
  },
  diagram: {
    eyebrow: 'KONSEPTUAL EKOSISTEM',
    title: 'Alur Portofolio & Pengarsipan Riset Terbuka',
    subtitle:
      'Diagram ini memvisualisasikan posisi konseptual ketiga aplikasi independen menuju lapisan arsip Zenodo dan profil ORCID—bukan integrasi runtime atau pertukaran data antar-aplikasi.',
    svgTitle: 'Diagram Arsitektur Ekosistem YAKOBMARINDAL-HUB',
    svgDesc:
      'Alur konseptual dari Aplikasi 1 Psikoedukasi, Aplikasi 2 Regulasi Diri, dan Aplikasi 3 Desain Riset menuju Lapisan Arsip Terbuka dan identitas permanen Zenodo DOI serta ORCID.',
    node1Tag: '#1',
    node1Title: 'Psychoeducation',
    node1Sub: '119 tes · 6 ref',
    node2Tag: '#2',
    node2Title: 'Self-Regulation',
    node2Sub: '97 tes · 11 ref',
    node3Tag: '#3',
    node3Title: 'Research Design',
    node3Sub: '57 tes · 7 ref',
    archivalTitle: 'Open-Science Archival',
    archivalSub: 'MIT License · v1.0.0 · 2026-12-12',
    archivalSubLine1: 'MIT License · v1.0.0',
    archivalSubLine2: '2026-12-12',
    identityTitle: 'Zenodo DOI + ORCID',
    identitySub: '3 DOI Perangkat Lunak · 0009-0004-2394-2559',
    identitySubLine1: '3 DOI Perangkat Lunak',
    identitySubLine2: '0009-0004-2394-2559',
    interactiveHint: 'Pilih node aplikasi #1–#3 dengan klik atau keyboard (Enter/Spasi) untuk memuat sitasinya di Studio Sitasi.'
  },
  projects: {
    eyebrow: 'KATALOG PERANGKAT LUNAK RISET',
    title: 'Tiga Aplikasi Psikologi Berarsip Zenodo',
    subtitle:
      'Setiap aplikasi dibangun secara terpisah di sisi klien tanpa pelacak, berlisensi MIT, serta memiliki rilis terarsip v1.0.0 pada 2026-12-12.',
    filterLabel: 'Saring berdasarkan domain psikologi',
    statusLive: 'Live (Katalog)',
    versionLabel: 'Versi',
    releaseDateLabel: 'Tanggal Arsip',
    licenseLabel: 'Lisensi',
    testsLabel: 'Automated Tests',
    apa7Label: 'Referensi APA 7',
    activeDoiLabel: 'Ref. DOI Aktif',
    doiLabel: 'DOI Zenodo',
    liveUrlLabel: 'URL Aplikasi',
    repoUrlLabel: 'Repositori'
  },
  domains: {
    all: 'Semua Domain',
    psychoeducation: 'Psikoedukasi & Stres Akademik',
    'self-regulation': 'Regulasi Diri Pra-Performa',
    'research-methodology': 'Desain Riset & Validitas'
  },
  cta: {
    openLive: 'Buka Aplikasi Live',
    openRepo: 'Repositori GitHub',
    openZenodo: 'Arsip DOI Zenodo',
    citeApp: 'Kutip (APA 7 / BibTeX)'
  },
  citation: {
    eyebrow: 'MESIN SITASI DETERMINISTIK',
    title: 'Citation Studio — APA 7 & BibTeX',
    subtitle:
      'Menghasilkan sitasi rilis perangkat lunak dari tiga arsip Zenodo secara statis dan lokal (terverifikasi melalui DataCite REST API & DOI Content Negotiation pada tahap pengembangan). Tidak mencampur 3 DOI perangkat lunak dengan 24 referensi APA 7 internal proyek.',
    projectSelectorLabel: 'Pilih Sumber Rilis Perangkat Lunak',
    allProjectsOption: 'Semua 3 Proyek (Bundel Lengkap)',
    formatTablistLabel: 'Format keluaran sitasi',
    tabApa7: 'APA 7',
    tabBibtex: 'BibTeX',
    textareaLabel: 'Pratinjau sitasi siap salin (read-only)',
    copyButton: 'Salin Sitasi',
    metadataSourceLabel: 'Sumber Metadata',
    metadataScopeNote: 'Cakupan: 3 arsip software release Zenodo v1.0.0 (bukan daftar 24 referensi APA 7).'
  },
  clipboard: {
    idle: 'Tekan tombol salin untuk menyalin teks ke papan klip.',
    copiedApi: 'Berhasil disalin ke papan klip melalui Clipboard API.',
    copiedFallback: 'Berhasil disalin ke papan klip melalui mode kompatibilitas.',
    failed: 'Gagal menyalin secara otomatis. Silakan pilih teks pada kotak pratinjau lalu salin secara manual.'
  },
  share: {
    dialogTitle: 'Bagikan YAKOBMARINDAL-HUB',
    dialogDescription:
      'Salin pesan undangan umum portofolio hub atau kirim melalui fitur berbagi bawaan peramban. Pesan ini hanya memuat identitas publik hub—tanpa draf sitasi atau status sesi.',
    previewLabel: 'Pratinjau pesan undangan publik',
    copyButton: 'Salin Pesan Undangan',
    nativeShareButton: 'Bagikan via Peramban',
    closeButton: 'Tutup Panel',
    sharedSuccess: 'Dialog berbagi sistem selesai dijalankan.',
    shareCancelled: 'Berbagi dibatalkan oleh pengguna.',
    shareUnavailable: 'Web Share API tidak tersedia pada peramban ini. Gunakan tombol Salin Pesan Undangan.',
    shareFailed: 'Gagal memicu Web Share API. Silakan salin pesan undangan secara manual.'
  },
  ledger: {
    eyebrow: 'TRANSPARANSI & TATA KELOLA RISET TERBUKA',
    title: 'Ledger Privasi, Batas Etika & Peta Jalan',
    privacyTitle: 'Ledger Privasi & Nol-Pelacakan',
    privacySubtitle:
      'Klaim nol-pelacakan didasarkan pada arsitektur statis dan audit kode sumber otomatis (bukan sekadar label antarmuka).',
    privacyItems: [
      '100% eksekusi sisi klien tanpa backend atau server pengumpul data',
      '0 layanan analitik, 0 SDK telemetri, 0 tracking pixel',
      '0 penyimpanan persisten (tanpa localStorage, sessionStorage, IndexedDB, atau cookie)',
      '0 permintaan jaringan otomatis (tanpa fetch/XHR/WebSocket saat runtime)',
      '0 aset pihak ketiga (tanpa CDN, Google Fonts, skrip/gambar eksternal)',
      '0 dependensi runtime produksi (Vite hanya sebagai devDependency build)'
    ],
    ethicsTitle: 'Batas Etika & Pemisahan Status Bukti',
    ethicsSubtitle:
      'Seluruh perangkat lunak dalam portofolio ini bersifat edukatif dan metodologis dengan batasan ilmiah yang jelas.',
    ethicsBoundaries: [
      'Media edukatif & eksplorasi konseptual; tidak menyediakan diagnosis psikologis',
      'Tidak menggantikan konsultasi psikolog profesional atau tenaga kesehatan',
      'Tidak menggantikan tinjauan komite etik penelitian maupun pembimbing metodologi',
      'Ketersediaan literatur APA 7 tidak otomatis membuktikan efektivitas klinis atau empiris'
    ],
    evidenceInformedTitle: 'Evidence-Informed (Berbasis Literatur)',
    evidenceInformedDesc:
      'Materi, struktur psikoedukasi, latihan regulasi, dan taksonomi desain riset disusun merujuk pada 24 referensi ilmiah APA 7 (18 di antaranya ber-DOI aktif).',
    empiricallyValidatedTitle: 'Empirically Validated (Belum Dilakukan)',
    empiricallyValidatedDesc:
      'Status validasi empiris menuntut pengujian sistematis terhadap pengguna (mis. uji kebergunaan SUS dan studi lapangan). Hub dan ekosistem ini belum mengklaim validasi empiris.',
    roadmapTitle: 'Peta Jalan Open-Science (4 Tahap)',
    roadmapSubtitle: 'Status tahapan dijaga secara jujur sesuai capaian aktual saat ini.',
    statusLabels: {
      completed: 'Selesai',
      'in-progress': 'Sedang Berjalan',
      planned: 'Direncanakan'
    },
    roadmapStages: [
      {
        stage: 'Tahap 1',
        title: 'Arsip DOI Permanen Perangkat Lunak',
        status: 'completed',
        detail:
          'Tiga aplikasi psikologi telah memiliki arsip Zenodo v1.0.0 (2026-12-12) dengan lisensi MIT dan DOI permanen masing-masing.'
      },
      {
        stage: 'Tahap 2',
        title: 'Integrated Portfolio Hub (Proyek Ini)',
        status: 'completed',
        detail:
          'Menyatukan profil peneliti, tiga aplikasi, DOI Zenodo, generator sitasi APA 7/BibTeX, dan transparansi privasi-etika dalam antarmuka OBSIDIAN EDITORIAL STUDIO yang telah live di yakobmarindal.netlify.app.'
      },
      {
        stage: 'Tahap 3',
        title: 'Evaluasi Empiris & Dokumentasi OSF',
        status: 'planned',
        detail:
          'Rencana evaluasi kebergunaan menggunakan System Usability Scale (SUS) serta dokumentasi di Open Science Framework (OSF) sesuai kebutuhan studi; belum dijalankan.'
      },
      {
        stage: 'Tahap 4',
        title: 'Ekspansi Psikometrik Terbuka',
        status: 'planned',
        detail:
          'Arah pengembangan jangka panjang untuk instrumen dan modul metodologi terbuka setelah tahap evaluasi empiris; belum tersedia.'
      }
    ]
  },
  ethics: {
    footerStatement:
      'Catatan Etika: Seluruh aplikasi bersifat edukatif dan non-diagnostik; tidak menggantikan layanan psikologis profesional, komite etik, atau pembimbing riset.'
  },
  footer: {
    zeroTrackingNote:
      'Arsitektur Zero-Tracking: tanpa pelacak, tanpa penyimpanan lokal persisten, tanpa permintaan jaringan otomatis.',
    archiveNote:
      'Arsip Perangkat Lunak: Tiga Aplikasi Riset · v1.0.0 Diarsipkan di Zenodo.',
    licensePrefix: 'Lisensi',
    hubRepoLabel: 'Repositori Hub',
    hubUrlLabel: 'URL Kanonis Hub',
    printCta: 'Cetak Ringkasan PDF A4'
  },
  print: {
    documentTitle: 'RINGKASAN EKSEKUTIF PORTOFOLIO RISET TERBUKA — YAKOBMARINDAL-HUB',
    documentSubtitle: 'Open-Science Digital Psychology Lab & Portfolio Hub · Ringkasan Cetak A4',
    statusNote: 'Tiga Aplikasi Riset · v1.0.0 Diarsipkan di Zenodo · Katalog 2026-12-12',
    runtimeDepsShort: 'Dep. Runtime',
    hubLabel: 'Hub',
    repoLabel: 'Repo',
    svgAriaLabel: 'Alur konseptual tiga aplikasi menuju arsip Zenodo dan ORCID',
    researcherSection: 'Identitas Peneliti',
    metricsSection: 'Ringkasan Metrik Katalog',
    catalogSection: 'Katalog Tiga Perangkat Lunak Riset & Arsip Zenodo',
    citationSection: 'Contoh Sitasi Perangkat Lunak (APA 7)',
    architectureSection: 'Alur Konseptual Portofolio',
    architectureSummary:
      'Aplikasi #1 (Psikoedukasi, 119 tes) -> Aplikasi #2 (Regulasi Diri, 97 tes) -> Aplikasi #3 (Desain Riset, 57 tes) -> Arsip Terbuka (MIT, v1.0.0) -> Zenodo DOI (3 arsip) & ORCID (0009-0004-2394-2559). Ketiga aplikasi bersifat independen di sisi klien.',
    ethicsSection: 'Privasi, Batas Etika & Status Ilmiah',
    ethicsBody:
      'Zero-tracking (0 pelacak, 0 dependensi runtime, 0 penyimpanan persisten, tanpa backend/fetch otomatis). Bersifat evidence-informed dari 24 referensi APA 7 (18 DOI aktif), bukan pengganti diagnosis, komite etik, atau pembimbing riset; validasi empiris (SUS/OSF) masih pada tahap rencana.',
    tableHeaders: {
      project: 'Aplikasi',
      liveUrl: 'URL Aplikasi',
      zenodoDoi: 'DOI Zenodo',
      version: 'Versi',
      tests: 'Tes',
      refs: 'APA 7 (DOI)'
    }
  },
  a11y: {
    skipToContent: 'Lewati ke konten utama',
    externalLinkNewTab: '(buka di tab baru)',
    activeFilterStatus: 'Menampilkan {count} dari {total} aplikasi pada domain: {domain}.',
    themeAnnounceDark: 'Tema beralih ke Dark Obsidian.',
    themeAnnounceLight: 'Tema beralih ke Light Warm Alabaster.',
    languageAnnounce: 'Bahasa antarmuka disetel ke Bahasa Indonesia.',
    citationUpdated: 'Pratinjau sitasi diperbarui untuk {target} dalam format {format}.'
  },
  errors: {
    citationUnavailable: 'Sitasi tidak dapat dibuat karena metadata belum lengkap atau ID proyek tidak dikenal.'
  },
  empty: {
    noProjectsTitle: 'Tidak ada aplikasi pada filter domain terpilih',
    noProjectsDescription: 'Pilih "Semua Domain" untuk menampilkan kembali ketiga aplikasi dalam katalog.',
    resetFilterButton: 'Tampilkan Semua Aplikasi'
  }
});

# STATUS.md — YAKOBMARINDAL-HUB

- **Proyek**: `yakobmarindal-hub` (`Open-Science Digital Psychology Lab & Portfolio Hub`)
- **Kreator**: Yakob Yenbiser Marindal (`YM`) — Dept. of Psychology, UNIMUDA Sorong, Southwest Papua, Indonesia
- **Status Hub**: BELUM DEPLOY (build lokal terverifikasi; target URL belum aktif)
- **Target URL**: https://yakobmarindal.netlify.app
- **Target Repository**: https://github.com/yakobmarindal/yakobmarindal-hub (belum di-push)
- **Lisensi**: MIT (`Copyright (c) 2026 Yakob Yenbiser Marindal`)
- **Stack**: HTML5, CSS3, Vanilla JS ES Modules, Vite `8.4.2` (1 devDependency), 0 runtime dependencies, `node:test`

## Status Modul & Data Kanonis
- **Katalog (`src/logic/portfolioCatalog.js`)**: Deep-frozen (`Object.freeze`), 3 aplikasi (`platform-psikoedukasi`, `toolkit-regulasi-diri`, `simulator-desain-riset`), rilis `v1.0.0` (`2026-12-12`).
- **Tiga DOI Zenodo**: `10.5281/zenodo.25116448`, `10.5281/zenodo.25116467`, `10.5281/zenodo.25116486` — terverifikasi via DataCite REST API & DOI Content Negotiation (`2026-12-12`); `zenodo.org/api/records` memberi HTTP 403 WAF.
- **ORCID (`0009-0004-2394-2559`)**: Terverifikasi via ORCID Public API v3.0 (`2026-12-12`), 3 karya perangkat lunak publik.
- **Metrik Agregat (`computeEcosystemMetrics()`)**: 3 aplikasi, 3 DOI Zenodo, 273 automated tests (119+97+57), 24 referensi APA 7 (6+11+7), 18 referensi ber-DOI aktif (5+9+4), 0 tracking services, 0 runtime dependencies.
- **Citation Engine (`src/logic/citationEngine.js`)**: APA 7, BibTeX (`@software`), dan bundel 3 proyek deterministik.
- **Share Hub (`src/logic/shareHub.js`)**: Payload beku ID/EN, Clipboard API + fallback textarea readonly, Web Share API (`AbortError` ditangani).
- **AppController (`src/logic/appController.js`)**: State in-memory penuh tanpa storage persisten.
- **i18n (`src/i18n/`)**: ID (default) & EN, paritas kunci 100%, 0 string kosong, 0 duplikasi.
- **UI (`OBSIDIAN EDITORIAL STUDIO`)**: Tema Dark Obsidian & Light Warm Alabaster, diagram SVG lokal 5-layer, Showcase + filter domain, Citation Studio, Privacy/Ethics Ledger, Roadmap 4 tahap (Tahap 3–4 berstatus `Planned`, belum validasi empiris), Motion FX (`reduced-motion`), Print Summary A4 1 halaman.

## Verifikasi & Git
- **Privacy Audit (`tests/privacy.test.js`)**: Lulus — 0 `innerHTML`, 0 storage persisten, 0 `fetch`/XHR runtime, 0 aset eksternal, 0 runtime deps.
- **Unit Test (`node --test`)**: 26/26 lulus (7 suite file, 0 gagal, 0 skipped).
- **Build (`npm run build`)**: Exit code 0, 25 modul ditransformasi, `dist/` terpasang bersih (`vite 8.4.2`, `node v26.15.0`).
- **Browser & PDF (Chrome CDP)**: 0 console error, 0 third-party request, 0 horizontal overflow (320/375/768/1280px), PDF A4 1 halaman (`114.483` bytes).
- **Commit #1**: Branch `main` — `feat: bangun open-science portfolio hub yakobmarindal, studio sitasi doi, dan pengujian otomatis`.

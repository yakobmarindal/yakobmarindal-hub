# YAKOBMARINDAL-HUB — Open-Science Digital Psychology Lab & Portfolio Hub

A single-entry, client-side, zero-tracking research portfolio gateway uniting three digital psychology web applications, three permanent Zenodo software DOI archives (`v1.0.0`), an ORCID researcher identity, and a deterministic APA 7 & BibTeX citation studio inside the **OBSIDIAN EDITORIAL STUDIO** interface.

- **Project Directory**: `yakobmarindal-hub`
- **Product Title**: Open-Science Digital Psychology Lab & Portfolio Hub
- **Creator**: Yakob Yenbiser Marindal (`YM`)
- **Academic Affiliation**: Department of Psychology, Universitas Pendidikan Muhammadiyah (UNIMUDA) Sorong, Southwest Papua, Indonesia
- **ORCID**: https://orcid.org/0009-0004-2394-2559
- **GitHub Repository (`origin`)**: https://github.com/yakobmarindal/yakobmarindal-hub
- **Public Live URL**: https://yakobmarindal.netlify.app *(Status: **LIVE / DEPLOYED**, verified on `2026-12-12`)*
- **License**: MIT (`Copyright (c) 2026 Yakob Yenbiser Marindal`)

---

## Researcher Identity

- **Full Name**: Yakob Yenbiser Marindal (`YM`)
- **Affiliation**: Department of Psychology, Universitas Pendidikan Muhammadiyah (UNIMUDA) Sorong, Southwest Papua, Indonesia
- **ORCID**: https://orcid.org/0009-0004-2394-2559
- **GitHub**: https://github.com/yakobmarindal
- **Public Contact**: `yymarindal@gmail.com`

---

## Portfolio Catalog (Three Zenodo-Archived Applications)

All catalog records are stored in `src/logic/portfolioCatalog.js` as deeply immutable objects (`v1.0.0`, release date `2026-12-12`, MIT License, `0` tracking services, `0` runtime dependencies):

| Application | Live URL | GitHub Repository | Zenodo DOI | Version | Automated Tests | APA 7 References | Active Reference DOIs |
|---|---|---|---|---|---:|---:|---:|
| Platform Asesmen Mandiri & Psikoedukasi Interaktif | https://platform-psikoedukasi.netlify.app | https://github.com/yakobmarindal/platform-psikoedukasi | https://doi.org/10.5281/zenodo.25116448 | v1.0.0 | 119 | 6 | 5 |
| Toolkit Interaktif Regulasi Diri & Ketenangan Pra-Performa | https://toolkit-regulasi-diri.netlify.app | https://github.com/yakobmarindal/toolkit-regulasi-diri | https://doi.org/10.5281/zenodo.25116467 | v1.0.0 | 97 | 11 | 9 |
| Simulator Interaktif Desain Riset & Validitas Internal | https://simulator-desain-riset.netlify.app | https://github.com/yakobmarindal/simulator-desain-riset | https://doi.org/10.5281/zenodo.25116486 | v1.0.0 | 57 | 7 | 4 |

> **Scope Note**: The `v1.0.0` Zenodo DOIs belong to the three individual research applications above. They do **not** mean the `yakobmarindal-hub` gateway itself has a `v1.0.0` Zenodo archive or software DOI.

---

## Metric Separation: Ecosystem Catalog vs. Hub Repository

- **Ecosystem-Level Catalog Metrics** (computed dynamically via `computeEcosystemMetrics()` from the three catalog entries):
  - **3** live catalog applications
  - **3** permanent Zenodo software DOIs (distinct from literature reference DOIs)
  - **273** recorded automated tests across the three archived application releases (`119 + 97 + 57`) — **not** tests executed by this hub repository
  - **24** APA 7 scholarly references recorded across the three applications (`6 + 11 + 7`)
  - **18** references with active DOIs (`5 + 9 + 4`)
  - **0** configured tracking services; **0** runtime dependencies
- **Hub Repository (`yakobmarindal-hub`) Verification Metrics**:
  - **29 / 29** automated tests passing via `npm test` (`node --test`: 7 test files, 0 failed, 0 skipped)
  - **1** direct `devDependency` (`vite ^8.4.2`) and **0** production runtime `dependencies`

---

## Evidence-Informed vs. Empirically Validated

- **Evidence-Informed**: Application content, psychoeducational guides, self-regulation exercises, and experimental design taxonomies are informed by 24 APA 7 scholarly references (18 with active DOIs).
- **Empirically Validated (Not Yet Conducted)**: Formal empirical validation requires systematic user studies (such as System Usability Scale [SUS] evaluation and field trials). Neither this hub nor the three applications claim empirical validation yet. Planned evaluation stages (SUS and optional OSF documentation) remain marked **Planned** in the in-app Open-Science Roadmap.

---

## Open-Science Roadmap (4 Stages)

| Stage | Milestone | Canonical Status | Notes |
|---|---|---|---|
| Stage 1 | DOI Archival | **Completed** | All three applications hold permanent Zenodo `v1.0.0` DOIs (`2026-12-12`, MIT License) |
| Stage 2 | Integrated Portfolio Hub | **Completed** | Public hub is live at https://yakobmarindal.netlify.app (verified `2026-12-12`) |
| Stage 3 | Empirical Evaluation | **Planned** | Planned SUS usability evaluation and optional OSF documentation; not yet executed |
| Stage 4 | Psychometric Expansion | **Planned** | Long-term open psychometric instrument expansion following empirical evaluation; not yet built |

---

## Privacy, Zero-Tracking & Ethical Boundaries

- **Architecture**: 100% client-side Vanilla ES Modules + HTML5 + CSS3 with zero backend servers.
- **Zero-Tracking**: 0 analytics SDKs, 0 telemetry scripts, 0 tracking pixels, 0 persistent storage (`localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`, `caches`), and 0 automatic runtime network calls (`fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`).
- **Zero DOM Injection & Zero External Assets**: All DOM and SVG nodes use `createElement` / `createElementNS` / `textContent` (0 `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`), local system font stacks, and an inline `data:image/svg+xml` favicon. External URLs open only via explicit user clicks (`rel="noopener noreferrer"`).
- **Ethical Scope**: All tools are educational and non-diagnostic; they do not substitute for licensed psychological consultation, ethics review boards, or methodology supervision.

---

## Chrome Headless CDP QA Summary (`dist/` Production Bundle)

Verified on `Chrome/158.0.8127.108` via Chrome DevTools Protocol against `vite preview` (`127.0.0.1:4173`):

| Audit Area | Scope & Conditions | Observed Result |
|---|---|---|
| Dark Obsidian Contrast | 196 HTML + SVG text elements; 46 UI/SVG non-text elements | **196/196 text pass** (min `5.81:1`); **46/46 non-text pass** (min `3.73:1`) |
| Light Warm Alabaster Contrast | 196 HTML + SVG text elements; 46 UI/SVG non-text elements | **196/196 text pass** (min `4.95:1`); **46/46 non-text pass** (min `4.41:1`) |
| Print Mode Contrast | 68 print HTML + SVG text elements; 34 print UI/SVG non-text elements | **68/68 text pass** (min `9.90:1`); **34/34 non-text pass** (min `4.76:1`) |
| SVG Diagram Geometry (`EcosystemDiagram` & Print SVG) | Nodes #4 & #5 (`Open-Science Archival`, `Zenodo DOI + ORCID`) across `320/375/768/1280px` × `dark`/`light` × `id`/`en` + `print` via `getBBox()`/`getScreenCTM()` & `getBoundingClientRect()` | **100% pass**: 0 overflow, 0 clipping, 0 overlap, full ORCID `0009-0004-2394-2559` via `<tspan>`; screen padding min `13.00px` (`>= 8px`), print padding min `8.70px` (`>= 8px`) |
| Footer & Netlify Badge Clearance | `320/375/768/1280px` vs measured live Netlify badge (`197 × 64` px) QA fixture + `media: 'print'` | **4/4 pass**: left-aligned print CTA, `4.5rem` (`72px`) screen `padding-bottom`, `0px²` overlap (`>= 66.55px` button clearance; `~8px` grid clearance); print `padding-bottom: 0px` |
| Bilingual A4 Print PDF (`ID`) | `Page.printToPDF` under `media: 'print'` | **1 page** A4 portrait (`594.96 × 841.92` pt, `114,890` bytes), text & visual layout verified intact |
| Bilingual A4 Print PDF (`EN`) | `Page.printToPDF` under `media: 'print'` | **1 page** A4 portrait (`594.96 × 841.92` pt, `115,887` bytes), text & visual layout verified intact |
| Reduced-Motion Verification | CDP `prefers-reduced-motion: reduce` + real `mouseMoved` events | Spotlight (`--spot-x`/`--spot-y`) & tilt active in `no-preference`, completely inactive (`""`, `computedTransform: "none"`) in `reduce` |
| Responsive Matrix | `320px`, `375px`, `768px`, `1280px` × `dark`/`light` × `id`/`en` | **16/16 pass** (`0` horizontal overflow, `0` element overlap, `0` out-of-viewport nodes) |
| Runtime Network & Storage | Reload + interactive inspection in Chrome preview | `3` local requests, `0` external requests, `0` HTTP errors, `0` console exceptions, `0` storage items |

> **Audit Scope Disclaimer**: The computed-style contrast audit measures visible HTML and SVG elements under WCAG 2.1 contrast thresholds (`4.5:1` normal text, `3.0:1` large text and essential non-text objects); it is not a full WCAG 2.1 AA certification across every assistive technology.

---

## Deployment & Synchronization Status

- **Public Website Status**: **LIVE / DEPLOYED** at https://yakobmarindal.netlify.app (HTTP `200`, verified on `2026-12-12` via Chrome Headless CDP; served from the previous Netlify deployment of Commit #2 `f131755`).
- **Local Commit #3 Status**: Completed locally on branch `main` (SVG Node #4/#5 `<tspan>` boundary fix, left-aligned footer print CTA with `4.5rem` Netlify badge clearance, Stage 2 roadmap `completed` transition, and documentation synchronization).
- **GitHub Push & Latest Deployment Status**: Commit #3 has **not been pushed** to `origin` and **has not been deployed** to Netlify yet. Consequently, Commit #3 source updates (including the updated SVG layout, footer button placement, and Stage 2 `Completed` roadmap badge) are not yet visible on the live website until the next `git push` and Netlify deployment run.

---

## Local Development Guide

```bash
npm install
npm test
npm run build
npm run dev
npm run preview
```

---

## Ringkasan Konteks Bahasa Indonesia

`yakobmarindal-hub` adalah gerbang portofolio riset terbuka satu pintu (*Open-Science Digital Psychology Lab & Portfolio Hub*) milik **Yakob Yenbiser Marindal** (Departemen Psikologi, UNIMUDA Sorong, Papua Barat Daya). Hub ini menyatukan tiga aplikasi psikologi tanpa pelacak (*Platform Asesmen Mandiri & Psikoedukasi Interaktif*, *Toolkit Interaktif Regulasi Diri & Ketenangan Pra-Performa*, dan *Simulator Interaktif Desain Riset & Validitas Internal*), tiga DOI arsip Zenodo (`v1.0.0`), profil ORCID, serta studio sitasi APA 7 dan BibTeX dalam antarmuka **OBSIDIAN EDITORIAL STUDIO** dengan arsitektur sisi klien *zero-tracking* (`0` dependensi runtime, `0` penyimpanan persisten, `0` permintaan jaringan otomatis). Situs publiknya telah berstatus **LIVE / DEPLOYED** di https://yakobmarindal.netlify.app (terverifikasi pada `2026-12-12` dari deployment sebelumnya), sehingga Peta Jalan Tahap 1 (*DOI Archival*) dan Tahap 2 (*Integrated Portfolio Hub*) berstatus **Selesai**, sementara Tahap 3 (*Evaluasi Empiris*) dan Tahap 4 (*Ekspansi Psikometrik*) tetap **Direncanakan**. Perubahan Commit #3 lokal (perbaikan overflow teks SVG Node #4/#5 dengan `<tspan>` dan ORCID utuh, perataan kiri tombol cetak footer dengan `padding-bottom: 4.5rem`, serta sinkronisasi Tahap 2 & dokumentasi) telah lulus audit unit test (`29/29`), build produksi (`vite 8.4.2`), dan verifikasi Chrome Headless CDP (geometri SVG `>= 8 CSS px`, bebas kolisi footer, PDF A4 ID & EN masing-masing 1 halaman, `prefers-reduced-motion`, dan 16 kombinasi responsif), namun **belum di-push** ke GitHub dan **belum dideploy** ke Netlify.

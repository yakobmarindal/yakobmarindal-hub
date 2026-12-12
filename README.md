# YAKOBMARINDAL-HUB — Open-Science Digital Psychology Lab & Portfolio Hub

A single-entry, client-side, zero-tracking research portfolio gateway uniting three digital psychology web applications, three permanent Zenodo software DOI archives (`v1.0.0`), an ORCID researcher identity, and a deterministic APA 7 & BibTeX citation studio inside the **OBSIDIAN EDITORIAL STUDIO** interface.

- **Project Directory**: `yakobmarindal-hub`
- **Product Title**: Open-Science Digital Psychology Lab & Portfolio Hub
- **Creator**: Yakob Yenbiser Marindal (`YM`)
- **Academic Affiliation**: Department of Psychology, Universitas Pendidikan Muhammadiyah (UNIMUDA) Sorong, Southwest Papua, Indonesia
- **ORCID**: https://orcid.org/0009-0004-2394-2559
- **GitHub Repository (`origin`)**: https://github.com/yakobmarindal/yakobmarindal-hub
- **Target Deployment URL**: https://yakobmarindal.netlify.app *(not yet deployed)*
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

> **Scope Note**: The `v1.0.0` Zenodo DOIs belong to the three individual research applications above. They do **not** mean the `yakobmarindal-hub` gateway itself has a `v1.0.0` Zenodo archive, DOI, or live deployment.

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
  - **28 / 28** automated tests passing via `npm test` (`node --test`: 7 test suites, 0 failed, 0 skipped)
  - **1** direct `devDependency` (`vite ^8.4.2`) and **0** production runtime `dependencies`

---

## Evidence-Informed vs. Empirically Validated

- **Evidence-Informed**: Application content, psychoeducational guides, self-regulation exercises, and experimental design taxonomies are informed by 24 APA 7 scholarly references (18 with active DOIs).
- **Empirically Validated (Not Yet Conducted)**: Formal empirical validation requires systematic user studies (such as System Usability Scale [SUS] evaluation and field trials). Neither this hub nor the three applications claim empirical validation yet. Planned evaluation stages (SUS and optional OSF documentation) remain marked **Planned** in the in-app Open-Science Roadmap.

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
| SVG Diagram Audit | 15 `<text>` + 14 graphic nodes (`EcosystemDiagram`); 10 `<text>` + 9 graphic nodes (Print SVG) | **100% pass** (Dark min `7.59:1` text / `3.75:1` graphic; Light min `5.74:1` / `4.74:1`; Print min `9.90:1` / `10.35:1`) |
| Bilingual A4 Print PDF (`ID`) | `Page.printToPDF` under `media: 'print'` | **1 page** A4 portrait (`594.96 × 841.92` pt, `113,137` bytes), visually verified intact |
| Bilingual A4 Print PDF (`EN`) | `Page.printToPDF` under `media: 'print'` | **1 page** A4 portrait (`594.96 × 841.92` pt, `114,398` bytes), visually verified intact |
| Reduced-Motion Verification | CDP `prefers-reduced-motion: reduce` + real `mouseMoved` events | Spotlight (`--spot-x`/`--spot-y`) & tilt active in `no-preference`, completely inactive (`""`, `computedTransform: "none"`) in `reduce` |
| Responsive Matrix | `320px`, `375px`, `768px`, `1280px` × `dark`/`light` × `id`/`en` | **16/16 pass** (`0` horizontal overflow, `0` element overlap, `0` out-of-viewport nodes) |
| Runtime Network & Storage | Reload + interactive inspection in Chrome preview | `3` local requests, `0` external requests, `0` HTTP errors, `0` console exceptions, `0` storage items |

> **Audit Scope Disclaimer**: The computed-style contrast audit measures visible HTML and SVG elements under WCAG 2.1 contrast thresholds (`4.5:1` normal text, `3.0:1` large text and essential non-text objects); it is not a full WCAG 2.1 AA certification across every assistive technology.

---

## Deployment Status

**Status**: **Ready for deployment after GitHub synchronization and deployment configuration.**

This repository is prepared locally at Commit #2 on branch `main`. No `git push` to GitHub and no deployment to `https://yakobmarindal.netlify.app` have been executed yet.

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

`yakobmarindal-hub` adalah gerbang portofolio riset terbuka satu pintu (*Open-Science Digital Psychology Lab & Portfolio Hub*) milik **Yakob Yenbiser Marindal** (Departemen Psikologi, UNIMUDA Sorong, Papua Barat Daya). Hub ini menyatukan tiga aplikasi psikologi tanpa pelacak (*Platform Asesmen Mandiri & Psikoedukasi Interaktif*, *Toolkit Interaktif Regulasi Diri & Ketenangan Pra-Performa*, dan *Simulator Interaktif Desain Riset & Validitas Internal*), tiga DOI arsip Zenodo (`v1.0.0`), profil ORCID, serta studio sitasi APA 7 dan BibTeX dalam antarmuka **OBSIDIAN EDITORIAL STUDIO** dengan arsitektur sisi klien *zero-tracking* (`0` dependensi runtime, `0` penyimpanan persisten, `0` permintaan jaringan otomatis). Seluruh hasil audit unit test (`28/28`), build produksi (`vite 8.4.2`), dan verifikasi Chrome Headless CDP (kontras Dark/Light/Print, PDF A4 ID & EN masing-masing 1 halaman, `prefers-reduced-motion`, dan 16 kombinasi responsif) telah terpenuhi di tingkat lokal, sementara status hub tetap **belum dideploy** dan **belum di-push** ke GitHub.

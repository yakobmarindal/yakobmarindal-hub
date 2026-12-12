# STATUS.md — YAKOBMARINDAL-HUB

- **Proyek**: `yakobmarindal-hub` (`Open-Science Digital Psychology Lab & Portfolio Hub`)
- **Kreator**: Yakob Yenbiser Marindal (`YM`) — Dept. of Psychology, UNIMUDA Sorong, Southwest Papua, Indonesia
- **URL Publik Netlify**: https://yakobmarindal.netlify.app
- **Status Situs Publik**: **LIVE / DEPLOYED** (terverifikasi HTTP `200` pada `2026-12-12` via CDP; berjalan dari deployment sebelumnya / Commit #2 `f131755`)
- **Remote (`origin`)**: https://github.com/yakobmarindal/yakobmarindal-hub · **Branch**: `main`
- **Baseline Commit #2**: `f131755` · **Status Commit #3**: Selesai lokal di `main` (**belum di-push**, **belum dideploy** ke Netlify)
- **Lisensi**: MIT (`Copyright (c) 2026 Yakob Yenbiser Marindal`)

## Ringkasan Perbaikan Commit #3 (Lokal, Belum Tayang di Live)
- **Perbaikan #1 — SVG Node #4 & #5**: Subjudul `EcosystemDiagram` & `PrintSummary` dipecah 2 baris dengan `<tspan>` (`MIT License · v1.0.0` / `2026-12-12` dan `3 DOI Perangkat Lunak` / `3 Software DOIs` / `0009-0004-2394-2559` utuh tanpa pemotongan); kotak `EcosystemDiagram` dipertinggi (`112` unit, `viewBox 0 0 1130 196`, `min-width: 1130px` dalam kontainer gulir horisontal).
- **Perbaikan #2 — Kolisi Footer & Lencana Netlify**: Tombol `Cetak Ringkasan PDF A4` dipindah ke kolom kiri (`.footer-col-identity .footer-actions`, rata kiri); `.studio-footer` diberi `padding-bottom: 4.5rem` (`72px`) di layar dan `padding-bottom: 0` di `@media print` untuk clearance terhadap lencana produksi terukur (`iframe#nl-badge-frame`, `197×64px`).
- **Perbaikan #3 — Roadmap & Dokumentasi**: `portfolioCatalog.js` (`HUB_IDENTITY.deploymentStatus: 'live'`, `ROADMAP_STAGES`), `OpenScienceLedger.js`, `id.js`, `en.js`, `README.md`, dan `STATUS.md` disinkronkan:
  - Tahap 1 (*DOI Archival*): `completed` · Tahap 2 (*Integrated Portfolio Hub*): `completed`
  - Tahap 3 (*Empirical Evaluation*): `planned` · Tahap 4 (*Psychometric Expansion*): `planned`

## Hasil Verifikasi Akhir Lokal (`dist/` & Chrome Headless CDP `158.0.8127.108`)
- **Unit Test (`npm test`)**: `29/29` lulus (`0` gagal, `0` skipped, 7 file uji, `node --test`).
- **Build (`npm run build`)**: Exit code `0`, `25 modules transformed`, `0` warning, `0` error (`vite 8.4.2`, Node `v26.15.0`).
- **Geometri SVG CDP (`getBBox`/`getScreenCTM` & `getBoundingClientRect`)**: Node #4 & #5 lulus 100% di `320/375/768/1280px` × Dark/Light × ID/EN (min padding `13.00px`, target `>= 8px`) dan Print mode ID/EN (min padding `8.70px`), `0` overflow, `0` overlap.
- **Audit Footer CDP**: Rata kiri pada 4 viewport, `0px²` overlap terhadap fixture QA lencana `197×64px` (jarak vertikal tombol `>= 66.55px`, grid `~8px`), `padding-bottom: 0px` di Print mode.
- **Regresi PDF A4 (`Page.printToPDF`)**: `ID` = `1` halaman (`594.96×841.92` pt, `114.890 B`); `EN` = `1` halaman (`594.96×841.92` pt, `115.887 B`); teks & visual terverifikasi utuh.
- **Reduced-Motion, Responsivitas & Privasi**: `prefers-reduced-motion: reduce` menonaktifkan spotlight/tilt (`computedTransform: "none"`); `16/16` viewport/tema/bahasa `0` horizontal overflow; `0` `innerHTML`, `0` storage, `0` request eksternal, `0` console error, `100%` paritas i18n ID/EN.
- **Batas Sinkronisasi**: Perubahan lokal Commit #3 baru akan tampil di https://yakobmarindal.netlify.app setelah proses `git push` dan deployment Netlify berikutnya dijalankan secara terpisah.

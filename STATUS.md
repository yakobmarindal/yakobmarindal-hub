# STATUS.md — YAKOBMARINDAL-HUB

- **Proyek**: `yakobmarindal-hub` (`Open-Science Digital Psychology Lab & Portfolio Hub`)
- **Kreator**: Yakob Yenbiser Marindal (`YM`) — Dept. of Psychology, UNIMUDA Sorong, Southwest Papua, Indonesia
- **URL Publik Netlify**: https://yakobmarindal.netlify.app
- **Status Situs Publik**: Berjalan dari deployment publikasi sebelumnya (acuan terakhir: Commit #3 `93ef688`); Commit #4 **belum di-push** dan **belum dideploy** ke produksi.
- **Remote (`origin`)**: https://github.com/yakobmarindal/yakobmarindal-hub · **Branch**: `main`
- **Baseline Commit #3**: `93ef688` · **Status Commit #4**: Selesai dan terverifikasi lokal di `main` (tanpa `git push` / deployment)
- **Lisensi**: MIT (`Copyright (c) 2026 Yakob Yenbiser Marindal`)

## Ringkasan Perbaikan Commit #4 (Lokal, Belum Tayang di Produksi)
- **Perbaikan #1 — Keterbacaan Strip Metrik Sekunder Hero** (`src/components/HeroSection.js`, `src/styles/main.css`, `src/i18n/en.js`):
  - `.secondary-metrics-strip` direkonstruksi menjadi 3 sel metrik mandiri (`.strip-item`) ber-border `1px solid var(--border-strong)` dengan permukaan `var(--bg-elevated)` dan jarak antarsel (`--space-4` desktop, `--space-3` tablet/mobile).
  - Urutan DOM dan visual diubah menjadi angka sebelum label (`gap: 0.5rem`), tetap memakai agregasi `computeEcosystemMetrics()` (`24`, `18`, `0`) serta sistem i18n ID/EN (`Referensi APA 7 Tercatat` / `APA 7 References Recorded`, `Referensi dengan DOI Aktif` / `References with Active DOIs`, `Dependensi Runtime Produksi` / `Production Runtime Dependencies`).
  - Responsif: 3 kolom proporsional pada `1280px` dan `768px`, tumpuk vertikal 1 kolom pada `<= 640px` (`375px` dan `320px`) dengan `min-width: 0` dan `overflow-wrap: break-word`.
- **Perbaikan #2 — Proteksi Margin Cetak PDF A4** (`src/styles/main.css`):
  - `@page` diubah menjadi `size: A4 portrait; margin: 0;` untuk meniadakan ruang tampilan header/footer otomatis Chromium.
  - Ruang aman dokumen (`padding: 9mm 10mm; box-sizing: border-box;`) dipindahkan ke `.print-summary`, dan `min-height: auto` ditambahkan pada `html, body` di `@media print` tanpa fixed height maupun scaling.
- **Riwayat Acuan Commit #3 (`93ef688`)**: Perbaikan overflow teks SVG Node #4/#5, kolisi tombol cetak footer terhadap lencana Netlify, dan sinkronisasi status Tahap 2 selesai / Tahap 3–4 direncanakan tetap dipertahankan.

## Hasil Verifikasi Lokal Commit #4 (`dist/` via `vite preview` & Chrome Headless CDP `158.0.8127.108`)
- **Unit Test (`npm test`)**: `29/29` lulus (`0` gagal, `0` skipped, 7 file uji, `node --test`), mencakup asersi urutan DOM dan label ID/EN strip metrik Hero.
- **Build Produksi (`npm run build`)**: Exit code `0`, `25 modules transformed`, `0` warning, `0` error (`vite 8.4.2`, Node `v26.15.0`).
- **Responsif CDP (16 kombinasi)**: `16/16` lulus (`320/375/768/1280px` × `ID/EN` × `Dark/Light`); `0` horizontal overflow (`scrollWidth === clientWidth`), `0` overlap antar-sel maupun angka-label, jarak angka-label `8px`, 3 kolom di `768/1280px` & 1 kolom di `320/375px`.
- **Kontras Metrik CDP (4 kombinasi, computed style aktual)**: `4/4` lulus (`ID/EN` × `Dark/Light`):
  - **Dark** (`#172033` di atas `#0B101B`): angka `7.59:1` (`21.6px` bold), label `10.96:1` (`14px`), border `3.42:1` (vs sel) & `4.00:1` (vs kanvas).
  - **Light** (`#F1EDE4` di atas `#F8F6F1`): angka `5.74:1` (`21.6px` bold), label `8.86:1` (`14px`), border `4.07:1` (vs sel) & `4.41:1` (vs kanvas).
- **Cetak PDF A4 CDP (`displayHeaderFooter: true`, `preferCSSPageSize: true`, `printBackground: true`)**:
  - **ID**: `1` halaman, `594.96×841.92` pt (`209.89×297.01` mm, `114.851 B`), padding internal `9mm×10mm`, `0` overflow, `0` teks terpotong, `0` artefak URL/tanggal/judul/halaman browser (metadata, ekstraksi teks, dan inspeksi visual halaman penuh).
  - **EN**: `1` halaman, `594.96×841.92` pt (`209.89×297.01` mm, `115.845 B`), padding internal `9mm×10mm`, `0` overflow, `0` teks terpotong, `0` artefak URL/tanggal/judul/halaman browser (metadata, ekstraksi teks, dan inspeksi visual halaman penuh).
- **Regresi Fitur & Privasi CDP**: Hero, bahasa ID/EN, Dark/Light, SVG 5 node, Project Showcase + filter, Citation Studio APA 7/BibTeX, Ledger/Roadmap, Share dialog, Footer, Print Summary berfungsi normal; `0` console error, `0` exception, `0` request eksternal.
- **Batas Sinkronisasi**: Seluruh hasil di atas merupakan verifikasi lokal. Perubahan Commit #4 belum tayang di https://yakobmarindal.netlify.app hingga `git push` dan deployment Netlify dijalankan terpisah.

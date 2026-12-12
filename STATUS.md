# STATUS.md — YAKOBMARINDAL-HUB

- **Proyek**: `yakobmarindal-hub` (`Open-Science Digital Psychology Lab & Portfolio Hub`)
- **Kreator**: Yakob Yenbiser Marindal (`YM`) — Dept. of Psychology, UNIMUDA Sorong, Southwest Papua, Indonesia
- **Commit Baseline**: `e00051d` (Commit #1, branch `main`) · **Commit #2**: Siap commit lokal
- **Status Hub**: BELUM DEPLOY (persiapan pra-deployment lokal; belum di-push ke GitHub)
- **Target URL**: https://yakobmarindal.netlify.app
- **Remote (`origin`)**: https://github.com/yakobmarindal/yakobmarindal-hub
- **Lisensi**: MIT (`Copyright (c) 2026 Yakob Yenbiser Marindal`)

## Pembersihan UI & Label Arsip
- Label sementara pra-deployment dihapus dari UI publik (`HeroSection`, `StudioFooter`, `PrintSummary`, `id.js`, `en.js`).
- Label pengganti akurat: `Tiga Aplikasi Riset · v1.0.0 Diarsipkan di Zenodo` / `Three Research Applications · v1.0.0 Archived on Zenodo` (merujuk pada 3 aplikasi, bukan rilis hub).
- `README.md` tersedia dalam Bahasa Inggris dengan ringkasan Bahasa Indonesia; memisahkan metrik ekosistem (`273` tes dari 3 app) vs metrik repo hub (`28` tes) serta `Evidence-Informed` vs `Empirically Validated`.

## Hasil Verifikasi Produksi (`npm test`, `npm run build`, Chrome Headless CDP `158.0.8127.108`)
- **Unit Test (`npm test`)**: `28/28` lulus (`0` gagal, `0` skipped) across 7 suite (`node --test`).
- **Build (`npm run build`)**: Exit code `0`, `25 modules transformed`, `0` warning, `0` error (`vite 8.4.2`, Node `v26.15.0`).
- **PDF A4 Print ID & EN**: Masing-masing tepat `1` halaman A4 portrait (`ID: 113.137 B`, `EN: 114.398 B`), inspeksi visual bersih tanpa tabel/teks terpotong.
- **Kontras Computed Style (HTML + SVG)**:
  - Dark Obsidian: `196/196` teks lulus (min `5.81:1`), `46/46` nonteks lulus (min `3.73:1`).
  - Light Warm Alabaster: `196/196` teks lulus (min `4.95:1`), `46/46` nonteks lulus (min `4.41:1`).
  - Print Mode: `68/68` teks lulus (min `9.90:1`), `34/34` nonteks lulus (min `4.76:1`).
  - SVG (`EcosystemDiagram` & Print SVG): 100% `<text>` & objek grafis lulus di Dark, Light, dan Print.
- **Reduced-Motion (`prefers-reduced-motion: reduce`)**: Spotlight (`--spot-x`/`--spot-y`) & tilt berhenti penuh (`""`, `computedTransform: "none"`).
- **Responsivitas CDP**: `16/16` kombinasi (`320/375/768/1280px` × `dark/light` × `id/en`) lulus, `0` horizontal overflow, `0` overlap.
- **Audit Privasi & Runtime**: `0` `innerHTML`, `0` storage persisten, `0` request eksternal, `0` error console, `0` runtime dependencies.

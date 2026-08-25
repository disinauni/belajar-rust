# Changelog

Semua perubahan penting pada proyek belajar-rust dicatat di file ini. Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added
- Scaffold awal platform (Astro + React + Tailwind v4), mengikuti arsitektur `belajar-golang` — anggota kelima keluarga situs belajar-cpp/python/sql/golang.
- Kurikulum 11 unit (`unit-0` s.d. `unit-10`, 64 lesson) terdaftar lengkap di `src/lib/curriculum.ts`, termasuk tiga unit khas Rust tanpa padanan di keluarga cpp/python/sql/golang: **Ownership & Borrowing** (`unit-5`) dan **Error Handling — Option & Result** (`unit-8`), ditambah **Concurrency** (`unit-9`, sepadan dengan unit Concurrency Go tapi dengan model `thread`/`Arc`/`Mutex`/`channel` yang berbeda dari goroutine) dan **Practical Rust** (`unit-10`).
- Konten lesson MDX (`src/content/lessons-id`, `lessons-en`) **belum ditulis** — semua unit sengaja diset `isAvailable: false` supaya routing/build tidak mencoba merender lesson yang belum ada. Penulisan 64×2 lesson akan dikerjakan bertahap per unit di sesi-sesi berikutnya, dimulai dari unit-0 & unit-1.
- Eksekusi kode Rust via Judge0 (`language_id: 108`, Rust 1.85.0 — dipilih dari dua entri Rust yang tersedia di Judge0 CE agar mendukung edition 2021+) dan CodeMirror `@codemirror/lang-rust`.
- `.github/workflows/ci.yml` — typecheck, unit test, build, dan Playwright E2E otomatis di setiap push/PR ke `main`.
- Unit test `i18n.test.ts` & `progress.test.ts` (65 test, semua passing), E2E `smoke.test.ts` untuk halaman non-lesson (home, curriculum, glossary, playground, progress, 404, SEO) — assertion yang butuh konten lesson di-skip dengan jelas sampai unit-0/unit-1 ditulis.
- Asset publik rust-branded dari awal (favicon, og-image, manifest, hero illustration) — bukan copy mentah dari golang.

### Design Notes
- **Judge0 mengompilasi `rustc` satu file, bukan `cargo`** — tidak ada crate eksternal (`rand`, dll). Berdampak ke desain project "Tebak Angka" (unit-2) yang harus generate angka rahasia dari `std` saja, dan lesson "Testing dengan `#[test]`" (unit-10) yang tidak bisa dieksekusi live sebagai test harness sungguhan — akan didesain sebagai bacaan/kode statis atau pola assert-manual-print-PASS/FAIL saat kontennya ditulis.
- Contoh kode ownership yang sengaja gagal compile (unit-5) aman ditampilkan — jalur `code-runner.ts` sudah menangani status Judge0 "Compilation Error" via `compile_output` tanpa perubahan tambahan.

### Fixed
- Beberapa file layout/komponen umum (`BaseLayout.astro`, `SEOHead.astro`, `Header.astro`, `Footer.astro`, `ThemeToggle.astro`, `LanguageToggle.astro`, `Sidebar.astro`) sempat masih membawa branding "Golang"/"Go" dan storage key `belajar-golang-*` dari proses scaffolding awal (copy dari `belajar-golang`) — termasuk `<title>` tag, `og:title`, JSON-LD, dan link footer yang mengarah ke repo Go — semuanya sudah diaudit ulang dan diganti ke branding & storage key Rust.
- Homepage (`src/pages/[lang]/index.astro`) menggunakan `firstLessonSlug` yang benar (`apa-itu-rust`) sejak awal — tidak meniru bug laten golang di mana `firstLessonSlug` sempat salah ketik (`apa-itu-programming`, tidak match slug asli `apa-itu-go`).
- Catatan footer Glosarium yang sebelumnya menyebut cakupan "Unit 0–6" (sisa teks dari template) digeneralisasi supaya tidak menyesatkan terlepas dari unit mana yang sudah punya konten.

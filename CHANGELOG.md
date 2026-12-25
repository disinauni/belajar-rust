# Changelog

Semua perubahan penting pada proyek belajar-rust dicatat di file ini. Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Changed
- Migrasi organisasi GitHub dari akun personal `zedfar` ke org [`disinauni`](https://github.com/disinauni) (`github.com/disinauni/belajar-rust`), termasuk migrasi domain production dari `varnimyr.my.id` ke `disinauni.my.id`.
- README diseragamkan strukturnya dengan keluarga situs belajar-* lainnya: badge Deploy & E2E ditambahkan, paragraf keanggotaan [ekosistem disinauni](https://disinauni.my.id) (wording "anggota terbaru" yang sudah basi dihapus).
- README: [Belajar Matematika](https://github.com/disinauni/belajar-matematika) ditambahkan ke daftar situs saudara di paragraf ekosistem disinauni.
- README: [Belajar Fisika](https://github.com/disinauni/belajar-fisika) ditambahkan ke daftar situs saudara di paragraf ekosistem disinauni.
- README: [Belajar Logika](https://github.com/disinauni/belajar-logika) ditambahkan ke daftar situs saudara di paragraf ekosistem disinauni.
- README: [Belajar Algoritma](https://github.com/disinauni/belajar-algoritma) ditambahkan ke daftar situs saudara di paragraf ekosistem disinauni.

### Fixed
- Badge kecil di og-image cuma menampilkan huruf "R" polos, padahal favicon.svg punya gear ring di belakangnya — og-image dan favicon jadi tidak konsisten. Sekarang badge memakai persis elemen gear yang sama.
- CI E2E test berisiko gagal random ("strict mode violation: locator('h1') resolved to 5 elements") — Astro Dev Toolbar (aktif karena CI menjalankan `astro dev`, bukan build production; adapter Vercel tidak mendukung `astro preview`) menyuntik elemen `<h1>` tambahan dari panel Islands/Audit/Settings. Diperbaiki dengan `devToolbar.enabled: !process.env.CI` di `astro.config.mjs` — toolbar tetap aktif untuk dev lokal biasa.
- Judul tab beranda versi Indonesia tergandakan ("Belajar Rust | Belajar Rust") karena layout selalu menambahkan nama situs di belakang judul halaman, padahal judul beranda sudah berupa nama situs itu sendiri. Nama situs sekarang hanya ditambahkan bila belum ada di judul.
- Saat layanan eksekusi kode (Judge0) gangguan, playground hanya menampilkan error umum: endpoint `/api/run-code` membalas 502, dan Cloudflare di depan domain mengganti pesannya dengan teks polos `error code: 502`. Sekarang endpoint membalas 503 dengan kode `SERVICE_UNAVAILABLE`, dan playground lesson maupun halaman playground menampilkan pesan dwibahasa bahwa layanannya sedang gangguan dan itu bukan kesalahan kode pelajar. Pesan error playground lesson juga tidak lagi selalu berbahasa Indonesia di halaman `/en/`.

### Added
- Scaffold awal platform (Astro + React + Tailwind v4), mengikuti arsitektur `belajar-golang` — anggota kelima keluarga situs belajar-cpp/python/sql/golang.
- Kurikulum 11 unit (`unit-0` s.d. `unit-10`, 64 lesson) terdaftar lengkap di `src/lib/curriculum.ts`, termasuk tiga unit khas Rust tanpa padanan di keluarga cpp/python/sql/golang: **Ownership & Borrowing** (`unit-5`) dan **Error Handling — Option & Result** (`unit-8`), ditambah **Concurrency** (`unit-9`, sepadan dengan unit Concurrency Go tapi dengan model `thread`/`Arc`/`Mutex`/`channel` yang berbeda dari goroutine) dan **Practical Rust** (`unit-10`).
- Konten lengkap 64 lesson (128 file MDX, Bahasa Indonesia + Inggris) ditulis dan diaktifkan (`isAvailable: true` di semua 11 unit) — dikerjakan bertahap per unit-pair, ditutup oleh final project capstone (Sistem Inventaris Toko) di `unit-10`. Setiap snippet kode dan `expectedOutput` Exercise diverifikasi run aktual ke Judge0, termasuk pesan `compile_output` asli untuk contoh kode ownership yang sengaja gagal compile di `unit-5`.
- Eksekusi kode Rust via Judge0 (`language_id: 108`, Rust 1.85.0 — dipilih dari dua entri Rust yang tersedia di Judge0 CE agar mendukung edition 2021+) dan CodeMirror `@codemirror/lang-rust`.
- `.github/workflows/ci.yml` — typecheck, unit test, build, dan Playwright E2E otomatis di setiap push/PR ke `main`.
- Unit test `i18n.test.ts` & `progress.test.ts` (65 test, semua passing), E2E `smoke.test.ts` untuk halaman non-lesson (home, curriculum, glossary, playground, progress, 404, SEO) — assertion yang butuh konten lesson di-skip dengan jelas sampai unit-0/unit-1 ditulis.
- Asset publik rust-branded dari awal (favicon, og-image, manifest, hero illustration) — bukan copy mentah dari golang.

### Design Notes
- **Judge0 mengompilasi `rustc` satu file, bukan `cargo`** — tidak ada crate eksternal (`rand`, dll). Project "Tebak Angka" (unit-2) dan "Batu Gunting Kertas" (unit-4) memakai angka/pilihan rahasia yang di-hardcode di kode starter (dijelaskan jujur ke pembaca), bukan randomness sungguhan. Lesson "Testing dengan `#[test]`" (unit-10) menjelaskan `#[test]`/`assert_eq!`/`cargo test` sebagai bacaan konsep (kode statis, tidak bisa dieksekusi live sebagai test harness di playground ini), sementara Exercise interaktifnya memakai pola `assert!` manual di dalam `main()` yang tetap valid dijalankan via Judge0.
- Contoh kode ownership yang sengaja gagal compile (unit-5) aman ditampilkan — jalur `code-runner.ts` sudah menangani status Judge0 "Compilation Error" via `compile_output` tanpa perubahan tambahan.

### Fixed
- Beberapa file layout/komponen umum (`BaseLayout.astro`, `SEOHead.astro`, `Header.astro`, `Footer.astro`, `ThemeToggle.astro`, `LanguageToggle.astro`, `Sidebar.astro`) sempat masih membawa branding "Golang"/"Go" dan storage key `belajar-golang-*` dari proses scaffolding awal (copy dari `belajar-golang`) — termasuk `<title>` tag, `og:title`, JSON-LD, dan link footer yang mengarah ke repo Go — semuanya sudah diaudit ulang dan diganti ke branding & storage key Rust.
- Homepage (`src/pages/[lang]/index.astro`) menggunakan `firstLessonSlug` yang benar (`apa-itu-rust`) sejak awal — tidak meniru bug laten golang di mana `firstLessonSlug` sempat salah ketik (`apa-itu-programming`, tidak match slug asli `apa-itu-go`).
- Catatan footer Glosarium yang sebelumnya menyebut cakupan "Unit 0–6" (sisa teks dari template) digeneralisasi supaya tidak menyesatkan terlepas dari unit mana yang sudah punya konten.

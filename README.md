<div align="center">

  <img src="public/favicon.svg" width="64" height="64" alt="Belajar Rust Logo" />

  <h1>Belajar Rust</h1>

  <p>Platform pembelajaran Rust gratis, interaktif, dan bilingual untuk siswa SMP & SMA Indonesia.</p>

  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
  [![Version](https://img.shields.io/badge/version-v0.1.0--beta.1-orange)](./CHANGELOG.md)
  [![CI](https://github.com/disinauni/belajar-rust/actions/workflows/ci.yml/badge.svg)](https://github.com/disinauni/belajar-rust/actions/workflows/ci.yml)
  [![Deploy](https://img.shields.io/badge/Live-belajar--rust.disinauni.my.id-black?logo=vercel)](https://belajar-rust.disinauni.my.id)
  [![Astro](https://img.shields.io/badge/Astro-v7-FF5D01?logo=astro&logoColor=white)](https://astro.build)
  [![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
  [![Tests](https://img.shields.io/badge/unit%20tests-69%20passing-brightgreen?logo=vitest)](./src/__tests__)
  [![E2E](https://img.shields.io/badge/e2e-18%20passing-brightgreen?logo=playwright)](./src/__tests__/e2e)

</div>

---

## Tentang Project

**Belajar Rust** mengajarkan **Rust** dari nol dalam Bahasa Indonesia, langsung bisa dicoba di browser tanpa install apapun.

Kurikulumnya tidak sekadar menyalin urutan bahasa lain: dua unit ekstra — **Ownership & Borrowing** dan **Error Handling (Option & Result)** — dirancang khusus untuk fitur paling khas Rust yang tidak punya padanan sama sekali di keluarga situs C++/Python/SQL/Go: model kepemilikan memori tanpa garbage collector, dan penanganan error tanpa exception. Ditambah unit **Concurrency** ala "fearless concurrency" Rust (thread, `Arc`, `Mutex`, channel) yang sepadan dengan unit Concurrency di Belajar Golang, tapi dengan pendekatan compile-time safety yang sangat berbeda dari goroutine.

Bagian dari [ekosistem disinauni](https://disinauni.my.id) bersama [Belajar C++](https://github.com/disinauni/belajar-cpp), [Belajar Python](https://github.com/disinauni/belajar-python), [Belajar SQL](https://github.com/disinauni/belajar-sql), [Belajar Golang](https://github.com/disinauni/belajar-golang), [Belajar Matematika](https://github.com/disinauni/belajar-matematika), [Belajar Fisika](https://github.com/disinauni/belajar-fisika), [Belajar Logika](https://github.com/disinauni/belajar-logika), dan [Belajar Algoritma](https://github.com/disinauni/belajar-algoritma).

**Ditujukan untuk:**
- Siswa SMP & SMA yang belajar Rust untuk pertama kali
- Siapapun yang ingin memahami ownership, borrowing, dan keamanan memori tanpa garbage collector
- Siapapun yang ingin belajar Rust dalam Bahasa Indonesia

---

## Fitur

- **Interaktif** — Editor kode langsung di browser (CodeMirror + `@codemirror/lang-rust`), jalankan Rust tanpa install compiler
- **Exercise per lesson** — Setiap lesson punya latihan interaktif (fill-blank, multiple-choice, code-output) dengan hint dan penjelasan
- **Bilingual** — Konten tersedia dalam Bahasa Indonesia dan English
- **Progresif** — Kurikulum 11 unit dari pemula hingga ownership, trait, dan concurrency, 1 proyek mini per unit
- **Gratis** — Selamanya, tanpa akun, tanpa iklan
- **Progress tracking** — Pantau kemajuan belajar, streak harian, dan badge pencapaian secara lokal
- **Glosarium** — Kamus istilah Rust bilingual (ownership, borrowing, lifetime, trait, crate, dst.) dengan definisi, contoh kode, dan tautan antar istilah
- **Aksesibel** — Skip link, ARIA roles, keyboard navigable

---

## Kurikulum

| Unit | Topik | Lessons | Status |
|------|-------|:-------:|--------|
| 0 | Persiapan | 3 | ✅ Tersedia |
| 1 | Dasar-Dasar | 9 | ✅ Tersedia |
| 2 | Percabangan | 4 | ✅ Tersedia |
| 3 | Perulangan | 6 | ✅ Tersedia |
| 4 | Fungsi | 6 | ✅ Tersedia |
| 5 | **Ownership & Borrowing** | 7 | ✅ Tersedia |
| 6 | Struktur Data (Vector, String, HashMap) | 6 | ✅ Tersedia |
| 7 | Struct, Enum & Trait | 8 | ✅ Tersedia |
| 8 | **Error Handling (Option & Result)** | 6 | ✅ Tersedia |
| 9 | Concurrency (Thread, Arc, Mutex, Channel) | 5 | ✅ Tersedia |
| 10 | Practical Rust (Modules, Testing, Iterator) | 4 | ✅ Tersedia |

**64 lesson tersedia**, lengkap dalam Bahasa Indonesia dan Inggris (kode & string di setiap contoh juga dilokalisasi penuh untuk versi Inggris) · 1 proyek mini per unit · total estimasi ~101 jam belajar. Setiap snippet kode dan `expectedOutput` di seluruh lesson diverifikasi run aktual ke Judge0 (bukan ditebak).

Unit 5 (Ownership & Borrowing) dan Unit 8 (Error Handling) tidak ada di kurikulum keluarga situs C++/Python/SQL/Go — ditambahkan khusus karena model kepemilikan memori dan `Result`/`Option` adalah identitas inti Rust yang tidak punya padanan langsung di bahasa lain dalam keluarga ini.

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | [Astro v7](https://astro.build) + React islands |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Code Editor | CodeMirror 6 (`@codemirror/lang-rust`) |
| Syntax Highlight | Shiki (one-dark-pro theme) |
| MDX Directives | remark-directive |
| Rust Execution | [Judge0 API](https://judge0.com) (server-side proxy, `language_id: 108` — Rust 1.85.0) |
| Unit Testing | Vitest + jsdom |
| E2E Testing | Playwright |
| Deployment | Vercel |

> **Catatan Judge0:** eksekusi kode berjalan lewat `rustc` satu file (bukan `cargo`), jadi tidak ada crate eksternal (`rand`, dll). Contoh kode & exercise dirancang untuk hanya memakai `std`.

---

## Memulai Development

### Prerequisites

- Node.js 22+
- Judge0 API key ([RapidAPI](https://rapidapi.com/judge0-official/api/judge0-ce) atau self-hosted) — opsional, public instance tersedia tanpa key

### Instalasi

```bash
# Clone repository
git clone https://github.com/disinauni/belajar-rust.git
cd belajar-rust

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env jika memakai Judge0 API key sendiri

# Jalankan development server
npm run dev
```

Buka **http://localhost:4321** di browser.

### Environment Variables

| Variable | Keterangan | Contoh |
|----------|------------|--------|
| `JUDGE0_API_URL` | Judge0 endpoint | `https://ce.judge0.com` |
| `JUDGE0_API_KEY` | API key / auth token (opsional untuk public instance) | `your-key-here` |
| `PUBLIC_SITE_URL` | URL production | `https://belajar-rust.disinauni.my.id` |

### Scripts

```bash
npm run dev        # Development server (localhost:4321)
npm run build      # Production build
npm run preview    # Preview production build
npm run typecheck  # TypeScript type checking
npm test           # Unit tests (vitest)
npm run test:e2e   # E2E tests (playwright) — butuh dev server aktif
```

---

## Struktur Project

```
belajar-rust/
├── public/
│   ├── images/              # SVG diagrams (hero code editor, dst.)
│   ├── robots.txt           # SEO — allow all, referensi sitemap
│   └── og-default.svg       # Default Open Graph image
├── src/
│   ├── __tests__/
│   │   ├── lib/             # Unit tests — progress.test.ts, i18n.test.ts
│   │   └── e2e/             # E2E smoke tests — smoke.test.ts (Playwright)
│   ├── components/
│   │   ├── ui/              # Button, Card, Tabs
│   │   ├── layout/          # Header, Sidebar, Footer, MobileNav
│   │   ├── learn/           # CodePlayground, CodeBlock, Exercise, QuizCard, InfoBox, ErrorBoundary
│   │   └── common/          # ThemeToggle, LanguageToggle, TableOfContents, SEOHead
│   ├── content/
│   │   ├── lessons-id/      # Lesson Bahasa Indonesia (MDX) — belum ditulis
│   │   └── lessons-en/      # Lesson English (MDX) — belum ditulis
│   ├── data/
│   │   └── glossary.ts      # Istilah Rust bilingual untuk halaman Glosarium
│   ├── layouts/              # BaseLayout, PageLayout, LessonLayout
│   ├── lib/                   # i18n, progress, code-runner, curriculum
│   ├── pages/                  # File-based routing Astro
│   │   └── [lang]/            # /id/* dan /en/* — curriculum, glossary, lesson, playground, progress
│   ├── plugins/                 # Custom remark plugins (infobox directives)
│   ├── styles/                   # global.css
│   └── types/                     # TypeScript type definitions
├── vitest.config.ts               # Konfigurasi Vitest (jsdom + path alias)
├── playwright.config.ts            # Konfigurasi Playwright E2E
├── CHANGELOG.md                     # Riwayat perubahan
└── tailwind.config.ts                # Tailwind design tokens
```

---

## Berkontribusi

Kontribusi sangat welcome! Beberapa cara untuk berkontribusi:

- 🐛 **Laporkan bug** — [Buka issue](https://github.com/disinauni/belajar-rust/issues)
- ✍️ **Tulis lesson** — Kurikulum (`src/lib/curriculum.ts`) sudah lengkap 64 lesson, tapi kontennya (MDX) belum ditulis sama sekali — ini area kontribusi paling dibutuhkan saat ini
- 💡 **Saran fitur** — Diskusikan di [Issues](https://github.com/disinauni/belajar-rust/issues)

### Menulis Lesson Baru

Lesson ditulis dalam format MDX di `src/content/lessons-id/unit-X/`, dengan pola tetap: hook pembuka → snippet kode + output → bedah baris → callout `:::note`/`:::tip`/`:::warning` → `## Kesalahan Umum` → `## Latihan` (2-3 `<Exercise>`) → `## Ringkasan` (tabel) → kalimat penghubung ke lesson berikutnya.

```markdown
---
title: "Judul Lesson"
unit: 5
lesson: 1
description: "Deskripsi singkat"
objectives:
  - "Tujuan pembelajaran 1"
estimatedTime: 35
prerequisites: ["unit-4/06-project-batu-gunting-kertas"]
difficulty: "intermediate"
tags: ["ownership", "memory-safety"]
---

# Judul Lesson

Konten lesson...

:::tip
Gunakan directive ini untuk callout penting.
:::
```

> ⚠️ Operator `<`, `>`, `<=`, `>=` di teks prosa (bukan di code block) harus dibungkus backtick: `` `<=` ``
>
> ⚠️ Setiap `expectedOutput` pada `<Exercise type="code-output">` wajib diverifikasi dengan menjalankan kodenya langsung ke Judge0 (`language_id: 108`), bukan ditebak.

Setiap lesson sebaiknya menyertakan minimal 2 **Exercise interaktif** di bagian akhir:

```mdx
import { Exercise } from '@/components/learn/Exercise'

<Exercise client:load
  id="u5l1-ex1"
  title="Judul Exercise"
  description="Pertanyaan atau instruksi"
  type="multiple-choice"
  options={["Opsi A", "Opsi B", "Opsi C", "Opsi D"]}
  correctIndex={0}
  hints={["Petunjuk 1", "Petunjuk 2"]}
  explanation="Penjelasan jawaban yang benar"
  lang="id"
/>
```

Tipe exercise yang tersedia: `multiple-choice`, `fill-blank`, `code-output`, `free-code`.

---

## Deployment

Live di **[belajar-rust.disinauni.my.id](https://belajar-rust.disinauni.my.id)**. Setiap push ke `main` akan trigger deployment otomatis via Vercel.

```bash
# Build production
npm run build

# Preview sebelum deploy
npm run preview
```

Set environment variables di **Vercel Dashboard → Settings → Environment Variables**.

---

## Lisensi

Dirilis di bawah [MIT License](./LICENSE). Bebas digunakan, dimodifikasi, dan didistribusikan.

---

<div align="center">
  <sub>Dibuat dengan ❤️ untuk pelajar Indonesia &middot; <a href="https://belajar-rust.disinauni.my.id">belajar-rust.disinauni.my.id</a> &middot; bagian dari <a href="https://disinauni.my.id">disinauni</a></sub>
</div>

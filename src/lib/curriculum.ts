import type { Language } from '@/types/lesson'
import type { UnitMetadata } from '@/types/lesson'

export const CURRICULUM_ID: UnitMetadata[] = [
  {
    id: 0,
    slug: 'unit-0',
    title: { id: 'Persiapan', en: 'Getting Started' },
    description: {
      id: 'Kenali apa itu Rust dan siapkan lingkungan belajarmu.',
      en: 'Learn what Rust is and set up your learning environment.',
    },
    estimatedHours: '1-2',
    projectTitle: { id: 'Tour Playground', en: 'Playground Tour' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-0/01-apa-itu-rust', title: { id: 'Apa itu Rust?', en: 'What is Rust?' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-0/02-setup-lingkungan', title: { id: 'Setup Lingkungan', en: 'Environment Setup' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-0/03-tour-playground', title: { id: 'Tour Playground', en: 'Playground Tour' }, estimatedTime: 15, isProject: true },
    ],
  },
  {
    id: 1,
    slug: 'unit-1',
    title: { id: 'Dasar-Dasar', en: 'Fundamentals' },
    description: {
      id: 'Pelajari konsep dasar Rust: variabel, mutabilitas, tipe data statis, dan input/output.',
      en: 'Learn Rust fundamentals: variables, mutability, static types, and I/O.',
    },
    estimatedHours: '8-10',
    projectTitle: { id: 'Kalkulator Sederhana', en: 'Simple Calculator' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-1/01-hello-world', title: { id: 'Hello, World!', en: 'Hello, World!' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/02-komentar-variabel', title: { id: 'Komentar & Variabel', en: 'Comments & Variables' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-1/03-tipe-data', title: { id: 'Tipe Data', en: 'Data Types' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-1/04-konstanta', title: { id: 'Konstanta', en: 'Constants' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/05-input-output', title: { id: 'Input & Output', en: 'Input & Output' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-1/06-operasi-aritmatika', title: { id: 'Operasi Aritmatika', en: 'Arithmetic Operations' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-1/07-string-dasar', title: { id: 'String Dasar', en: 'Basic Strings' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-1/08-konversi-tipe', title: { id: 'Konversi Tipe', en: 'Type Conversion' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/09-project-kalkulator', title: { id: 'Project: Kalkulator Sederhana', en: 'Project: Simple Calculator' }, estimatedTime: 60, isProject: true },
    ],
  },
  {
    id: 2,
    slug: 'unit-2',
    title: { id: 'Percabangan', en: 'Decision Making' },
    description: {
      id: 'Buat program yang bisa mengambil keputusan dengan if-else sebagai ekspresi dan match.',
      en: 'Create programs that make decisions using if-else as an expression and match.',
    },
    estimatedHours: '5-7',
    projectTitle: { id: 'Game Tebak Angka', en: 'Number Guessing Game' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-2/01-operator-perbandingan-logika', title: { id: 'Operator Perbandingan & Logika', en: 'Comparison & Logical Operators' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/02-if-else-ekspresi', title: { id: 'If-Else sebagai Ekspresi', en: 'If-Else as an Expression' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-2/03-match-dasar', title: { id: 'Match Dasar', en: 'Basic Match' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-2/04-project-tebak-angka', title: { id: 'Project: Game Tebak Angka', en: 'Project: Number Guessing Game' }, estimatedTime: 60, isProject: true },
    ],
  },
  {
    id: 3,
    slug: 'unit-3',
    title: { id: 'Perulangan', en: 'Loops' },
    description: {
      id: 'Otomasi tugas berulang dengan loop, while, dan for — tiga konstruk perulangan Rust.',
      en: 'Automate repetitive tasks with loop, while, and for — Rust\'s three loop constructs.',
    },
    estimatedHours: '7-9',
    projectTitle: { id: 'Pola Bintang Generator', en: 'Star Pattern Generator' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-3/01-loop', title: { id: 'loop', en: 'loop' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/02-while', title: { id: 'while', en: 'while' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-3/03-for-dan-range', title: { id: 'for & Range', en: 'for & Range' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-3/04-break-continue-label', title: { id: 'Break, Continue & Label', en: 'Break, Continue & Labels' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-3/05-nested-loops', title: { id: 'Nested Loops', en: 'Nested Loops' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-3/06-project-pola-bintang', title: { id: 'Project: Pola Bintang', en: 'Project: Star Patterns' }, estimatedTime: 60, isProject: true },
    ],
  },
  {
    id: 4,
    slug: 'unit-4',
    title: { id: 'Fungsi', en: 'Functions' },
    description: {
      id: 'Pecah program menjadi fungsi reusable dengan tuple return dan closures.',
      en: 'Break programs into reusable functions with tuple returns and closures.',
    },
    estimatedHours: '7-9',
    projectTitle: { id: 'Batu Gunting Kertas', en: 'Rock Paper Scissors' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-4/01-apa-itu-fungsi', title: { id: 'Apa itu Fungsi?', en: 'What is a Function?' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/02-parameter-dan-tipe', title: { id: 'Parameter & Tipe', en: 'Parameters & Types' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-4/03-return-value-ekspresi', title: { id: 'Return Value & Ekspresi', en: 'Return Values & Expressions' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-4/04-tuple-return', title: { id: 'Tuple & Multiple Return Values', en: 'Tuples & Multiple Return Values' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/05-closures', title: { id: 'Closures', en: 'Closures' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-4/06-project-batu-gunting-kertas', title: { id: 'Project: Batu Gunting Kertas', en: 'Project: Rock Paper Scissors' }, estimatedTime: 75, isProject: true },
    ],
  },
  {
    id: 5,
    slug: 'unit-5',
    title: { id: 'Ownership & Borrowing', en: 'Ownership & Borrowing' },
    description: {
      id: 'Pahami fitur paling khas Rust: ownership, move, borrowing, dan lifetimes — fondasi keamanan memori tanpa garbage collector.',
      en: 'Understand Rust\'s signature feature: ownership, moves, borrowing, and lifetimes — the foundation of memory safety without a garbage collector.',
    },
    estimatedHours: '10-12',
    projectTitle: { id: 'Validator String', en: 'String Validator' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-5/01-apa-itu-ownership', title: { id: 'Apa itu Ownership?', en: 'What is Ownership?' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-5/02-ownership-dan-fungsi', title: { id: 'Ownership & Fungsi', en: 'Ownership & Functions' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-5/03-referensi-dan-borrowing', title: { id: 'Referensi & Borrowing', en: 'References & Borrowing' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-5/04-mutable-references', title: { id: 'Mutable References', en: 'Mutable References' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-5/05-slice', title: { id: 'Slice', en: 'Slices' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-5/06-lifetimes-dasar', title: { id: 'Lifetimes Dasar', en: 'Basic Lifetimes' }, estimatedTime: 40, isProject: false },
      { slug: 'unit-5/07-project-validator-string', title: { id: 'Project: Validator String', en: 'Project: String Validator' }, estimatedTime: 75, isProject: true },
    ],
  },
  {
    id: 6,
    slug: 'unit-6',
    title: { id: 'Struktur Data', en: 'Data Structures' },
    description: {
      id: 'Simpan dan proses kumpulan data dengan Vector, String, HashMap, dan iterator dasar.',
      en: 'Store and process collections of data with Vectors, Strings, HashMaps, and basic iterators.',
    },
    estimatedHours: '8-10',
    projectTitle: { id: 'Buku Nilai Siswa', en: 'Student Grade Book' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-6/01-vector', title: { id: 'Vector', en: 'Vectors' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-6/02-string-lengkap', title: { id: 'String Lengkap', en: 'Strings in Depth' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-6/03-hashmap', title: { id: 'HashMap', en: 'HashMaps' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-6/04-array-dan-tuple', title: { id: 'Array & Tuple', en: 'Arrays & Tuples' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-6/05-iterator-dasar', title: { id: 'Iterator Dasar', en: 'Basic Iterators' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-6/06-project-buku-nilai', title: { id: 'Project: Buku Nilai Siswa', en: 'Project: Grade Book' }, estimatedTime: 90, isProject: true },
    ],
  },
  {
    id: 7,
    slug: 'unit-7',
    title: { id: 'Struct, Enum & Trait', en: 'Structs, Enums & Traits' },
    description: {
      id: 'Organisir data dengan struct dan method, model varian dengan enum, dan bagikan perilaku dengan trait & generik.',
      en: 'Organize data with structs and methods, model variants with enums, and share behavior with traits & generics.',
    },
    estimatedHours: '10-12',
    projectTitle: { id: 'Bank Account Sederhana', en: 'Simple Bank Account' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-7/01-struct-dasar', title: { id: 'Struct Dasar', en: 'Basic Structs' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-7/02-method-dan-impl', title: { id: 'Method & impl', en: 'Methods & impl' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-7/03-enum-dasar', title: { id: 'Enum Dasar', en: 'Basic Enums' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-7/04-pattern-matching-lanjut', title: { id: 'Pattern Matching Lanjut', en: 'Advanced Pattern Matching' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-7/05-generik-dasar', title: { id: 'Generik Dasar', en: 'Basic Generics' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-7/06-trait-dasar', title: { id: 'Trait Dasar', en: 'Basic Traits' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-7/07-trait-sebagai-parameter', title: { id: 'Trait sebagai Parameter', en: 'Traits as Parameters' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-7/08-project-bank-account', title: { id: 'Project: Bank Account', en: 'Project: Bank Account' }, estimatedTime: 90, isProject: true },
    ],
  },
  {
    id: 8,
    slug: 'unit-8',
    title: { id: 'Error Handling', en: 'Error Handling' },
    description: {
      id: 'Tangani ketiadaan nilai dan kegagalan dengan Option, Result, dan operator ? — Rust tidak punya exception.',
      en: 'Handle absence and failure with Option, Result, and the ? operator — Rust has no exceptions.',
    },
    estimatedHours: '8-10',
    projectTitle: { id: 'Kalkulator Aman', en: 'Safe Calculator' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-8/01-option-dasar', title: { id: 'Option Dasar', en: 'Basic Option' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-8/02-result-dasar', title: { id: 'Result Dasar', en: 'Basic Result' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-8/03-penanganan-error-match', title: { id: 'Penanganan Error dengan match', en: 'Handling Errors with match' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-8/04-operator-tanda-tanya', title: { id: 'Operator ?', en: 'The ? Operator' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-8/05-panic-vs-result', title: { id: 'panic! vs Result', en: 'panic! vs Result' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-8/06-project-kalkulator-aman', title: { id: 'Project: Kalkulator Aman', en: 'Project: Safe Calculator' }, estimatedTime: 75, isProject: true },
    ],
  },
  {
    id: 9,
    slug: 'unit-9',
    title: { id: 'Concurrency', en: 'Concurrency' },
    description: {
      id: 'Jalankan banyak proses sekaligus dengan thread, Arc, Mutex, dan channel — "fearless concurrency" ala Rust.',
      en: 'Run many processes at once with threads, Arc, Mutex, and channels — Rust\'s "fearless concurrency".',
    },
    estimatedHours: '8-10',
    projectTitle: { id: 'Worker Pool Sederhana', en: 'Simple Worker Pool' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-9/01-thread-dasar', title: { id: 'Thread Dasar', en: 'Basic Threads' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-9/02-move-closure-thread', title: { id: 'Move Closure dalam Thread', en: 'Move Closures in Threads' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-9/03-shared-state-arc-mutex', title: { id: 'Shared State (Arc & Mutex)', en: 'Shared State (Arc & Mutex)' }, estimatedTime: 40, isProject: false },
      { slug: 'unit-9/04-message-passing-channel', title: { id: 'Message Passing (Channel)', en: 'Message Passing (Channels)' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-9/05-project-worker-pool', title: { id: 'Project: Worker Pool', en: 'Project: Worker Pool' }, estimatedTime: 90, isProject: true },
    ],
  },
  {
    id: 10,
    slug: 'unit-10',
    title: { id: 'Practical Rust', en: 'Practical Rust' },
    description: {
      id: 'Modules, testing, dan iterator lanjut — bekal siap pakai untuk project Rust nyata.',
      en: 'Modules, testing, and advanced iterators — the toolkit for real-world Rust projects.',
    },
    estimatedHours: '8-10',
    projectTitle: { id: 'Final Project', en: 'Final Project' },
    isAvailable: false,
    lessons: [
      { slug: 'unit-10/01-modules-dan-crates', title: { id: 'Modules & Crates', en: 'Modules & Crates' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-10/02-testing-cargo-test', title: { id: 'Testing dengan #[test]', en: 'Testing with #[test]' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-10/03-iterator-lanjut', title: { id: 'Iterator Lanjut', en: 'Advanced Iterators' }, estimatedTime: 35, isProject: false },
      { slug: 'unit-10/04-final-project', title: { id: 'Final Project', en: 'Final Project' }, estimatedTime: 120, isProject: true },
    ],
  },
]

export function getCurriculum(_lang: Language): UnitMetadata[] {
  return CURRICULUM_ID
}

export function getUnit(slug: string): UnitMetadata | undefined {
  return CURRICULUM_ID.find(u => u.slug === slug)
}

export function getTotalLessons(): number {
  return CURRICULUM_ID.reduce((sum, unit) => sum + unit.lessons.length, 0)
}

export function getNextLesson(currentSlug: string): { slug: string; unitSlug: string } | null {
  // Only navigate within units that actually have published content.
  const allLessons = CURRICULUM_ID.filter(u => u.isAvailable).flatMap(unit =>
    unit.lessons.map(l => ({ ...l, unitSlug: unit.slug }))
  )
  const idx = allLessons.findIndex(l => l.slug === currentSlug)
  if (idx === -1 || idx >= allLessons.length - 1) return null
  const next = allLessons[idx + 1]
  if (!next) return null
  return { slug: next.slug, unitSlug: next.unitSlug }
}

export function getPrevLesson(currentSlug: string): { slug: string; unitSlug: string } | null {
  // Only navigate within units that actually have published content.
  const allLessons = CURRICULUM_ID.filter(u => u.isAvailable).flatMap(unit =>
    unit.lessons.map(l => ({ ...l, unitSlug: unit.slug }))
  )
  const idx = allLessons.findIndex(l => l.slug === currentSlug)
  if (idx <= 0) return null
  const prev = allLessons[idx - 1]
  if (!prev) return null
  return { slug: prev.slug, unitSlug: prev.unitSlug }
}

export function getLessonUrl(lang: Language, lessonSlug: string): string {
  const parts = lessonSlug.split('/')
  if (parts.length !== 2) return `/${lang}/curriculum`
  const [unitSlug, lessonId] = parts
  return `/${lang}/learn/${unitSlug}/${lessonId}`
}

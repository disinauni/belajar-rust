export interface GlossaryTerm {
  term: string
  termEn?: string       // English name if different
  category: 'dasar' | 'tipe-data' | 'kontrol' | 'fungsi' | 'ownership' | 'struct-koleksi' | 'concurrency' | 'error-handling' | 'io' | 'kompilasi'
  definition: {
    id: string
    en: string
  }
  example?: string      // Short code snippet
  seeAlso?: string[]    // Other term keys
}

export const GLOSSARY: GlossaryTerm[] = [
  // ── COMPILER & RUNTIME ────────────────────────────────────
  {
    term: 'Compiler (rustc)',
    category: 'kompilasi',
    definition: {
      id: 'Program yang menerjemahkan kode Rust menjadi file executable biner sebelum dijalankan. Rust dikenal karena compiler-nya yang sangat ketat memeriksa ownership dan tipe sebelum mengizinkan kode dikompilasi.',
      en: 'A program that translates Rust source code into a binary executable before it runs. Rust is known for a compiler that strictly checks ownership and types before allowing code to compile.',
    },
    example: 'rustc main.rs',
  },
  {
    term: 'Cargo',
    category: 'kompilasi',
    definition: {
      id: 'Build tool dan package manager resmi Rust. Mengurus kompilasi, dependency (crate), testing, dan publishing dalam satu perintah.',
      en: 'Rust\'s official build tool and package manager. Handles compilation, dependencies (crates), testing, and publishing in one tool.',
    },
    example: 'cargo run',
  },
  {
    term: 'Crate',
    category: 'kompilasi',
    definition: {
      id: 'Unit kompilasi dan distribusi kode di Rust — bisa berupa binary (program) atau library. Mirip package di bahasa lain.',
      en: 'Rust\'s unit of compilation and code distribution — either a binary (program) or a library. Similar to a package in other languages.',
    },
  },

  // ── DASAR ────────────────────────────────────
  {
    term: 'fn main()',
    category: 'dasar',
    definition: {
      id: 'Fungsi pintu masuk (entry point) program Rust. Setiap program executable harus punya persis satu fungsi `main()` — di sinilah eksekusi dimulai.',
      en: 'The entry-point function of a Rust program. Every executable must have exactly one `main()` function — this is where execution begins.',
    },
    example: 'fn main() {\n    println!("Halo, Rust!");\n}',
  },
  {
    term: 'Variabel',
    termEn: 'Variable',
    category: 'dasar',
    definition: {
      id: 'Tempat penyimpanan data yang diberi nama. Berbeda dari kebanyakan bahasa lain, variabel di Rust bersifat immutable (tidak bisa diubah) secara default — harus ditandai `mut` untuk bisa diubah.',
      en: 'A named storage location for data. Unlike most languages, Rust variables are immutable by default — they must be marked `mut` to be changeable.',
    },
    example: 'let umur = 17;\nlet mut nama = String::from("Budi");',
    seeAlso: ['Mutability'],
  },
  {
    term: 'Mutability',
    category: 'dasar',
    definition: {
      id: 'Sifat apakah sebuah nilai boleh diubah setelah dibuat. Rust menjadikan immutability sebagai default untuk membantu mencegah bug — programmer harus secara sadar menandai `mut` saat memang perlu mengubah nilai.',
      en: 'Whether a value can be changed after creation. Rust makes immutability the default to help prevent bugs — programmers must consciously mark `mut` when a value actually needs to change.',
    },
    example: 'let mut skor = 0;\nskor += 10;',
    seeAlso: ['Variabel'],
  },
  {
    term: 'Macro (println!)',
    category: 'dasar',
    definition: {
      id: 'Kode yang menghasilkan kode lain saat kompilasi, ditandai tanda seru `!` di akhir nama. `println!` adalah macro bawaan untuk mencetak teks ke layar dengan baris baru di akhir.',
      en: 'Code that generates other code at compile time, marked by a trailing `!` in its name. `println!` is a built-in macro for printing text to the screen with a trailing newline.',
    },
    example: 'println!("Nilai: {}", 42);',
  },
  {
    term: 'Komentar',
    termEn: 'Comment',
    category: 'dasar',
    definition: {
      id: 'Teks yang diabaikan compiler, dipakai untuk menjelaskan kode. Rust pakai `//` untuk komentar satu baris dan `/* ... */` untuk komentar banyak baris.',
      en: 'Text ignored by the compiler, used to explain code. Rust uses `//` for single-line comments and `/* ... */` for multi-line comments.',
    },
    example: '// ini komentar satu baris',
  },

  // ── TIPE DATA ────────────────────────────────────
  {
    term: 'i32',
    category: 'tipe-data',
    definition: {
      id: 'Tipe data untuk bilangan bulat bertanda 32-bit — tipe integer default di Rust jika tidak dianotasi. Ada varian lain seperti i8, i64, u32 (tak bertanda), dst.',
      en: 'Data type for a signed 32-bit whole number — Rust\'s default integer type when unannotated. Other variants exist like i8, i64, u32 (unsigned), etc.',
    },
    example: 'let umur: i32 = 17;',
    seeAlso: ['f64'],
  },
  {
    term: 'f64',
    category: 'tipe-data',
    definition: {
      id: 'Tipe data untuk bilangan desimal dengan presisi 64-bit — tipe float default di Rust.',
      en: 'Data type for a 64-bit precision decimal number — Rust\'s default floating-point type.',
    },
    example: 'let tinggi: f64 = 165.5;',
    seeAlso: ['i32'],
  },
  {
    term: 'bool',
    category: 'tipe-data',
    definition: {
      id: 'Tipe data untuk nilai benar/salah: `true` atau `false`. Hanya bool asli yang valid untuk kondisi di Rust — tidak ada "truthy"/"falsy" seperti di Python atau JavaScript.',
      en: 'Data type for true/false values: `true` or `false`. Only an actual bool is valid in a condition in Rust — no "truthy"/"falsy" coercion like in Python or JavaScript.',
    },
    example: 'let lulus: bool = true;',
  },
  {
    term: 'char',
    category: 'tipe-data',
    definition: {
      id: 'Tipe data untuk satu karakter Unicode (4 byte). Ditulis dengan tanda kutip tunggal, beda dari string yang pakai kutip ganda.',
      en: 'Data type for a single Unicode character (4 bytes). Written with single quotes, unlike strings which use double quotes.',
    },
    example: "let huruf: char = 'A';",
  },
  {
    term: 'Type Inference',
    category: 'tipe-data',
    definition: {
      id: 'Kemampuan compiler Rust untuk menyimpulkan tipe variabel dari nilainya tanpa perlu dianotasi eksplisit — meski Rust tetap bahasa statically-typed sepenuhnya.',
      en: 'The Rust compiler\'s ability to infer a variable\'s type from its value without explicit annotation — while Rust remains a fully statically-typed language.',
    },
    example: 'let umur = 17; // disimpulkan sebagai i32',
  },

  // ── KONTROL ALUR ────────────────────────────────────
  {
    term: 'if sebagai ekspresi',
    category: 'kontrol',
    definition: {
      id: 'Di Rust, `if` adalah ekspresi yang menghasilkan nilai, bukan cuma statement — bisa langsung dipakai untuk memberi nilai ke variabel tanpa ternary operator terpisah.',
      en: 'In Rust, `if` is an expression that produces a value, not just a statement — it can directly assign a value to a variable without a separate ternary operator.',
    },
    example: 'let status = if nilai >= 60 { "Lulus" } else { "Gagal" };',
  },
  {
    term: 'match',
    category: 'kontrol',
    definition: {
      id: 'Konstruk pattern matching Rust yang wajib exhaustive — compiler memaksa semua kemungkinan kasus ditangani, biasanya dengan `_` sebagai catch-all. Lebih kuat dari switch di bahasa lain.',
      en: 'Rust\'s pattern-matching construct, which must be exhaustive — the compiler forces every possible case to be handled, usually with `_` as a catch-all. More powerful than a switch in other languages.',
    },
    example: 'match grade {\n    "A" => println!("Istimewa"),\n    _ => println!("Lainnya"),\n}',
  },

  // ── OWNERSHIP ────────────────────────────────────
  {
    term: 'Ownership',
    category: 'ownership',
    definition: {
      id: 'Sistem aturan Rust untuk mengelola memori: setiap nilai punya tepat satu "owner" (variabel), dan saat owner keluar dari scope, memorinya otomatis dibebaskan. Ini pengganti garbage collector dan manual memory management.',
      en: 'Rust\'s system of rules for managing memory: every value has exactly one "owner" (variable), and when the owner goes out of scope, its memory is automatically freed. This replaces both garbage collection and manual memory management.',
    },
    seeAlso: ['Move', 'Borrowing'],
  },
  {
    term: 'Move',
    category: 'ownership',
    definition: {
      id: 'Perpindahan kepemilikan nilai dari satu variabel ke variabel lain. Setelah move, variabel asal tidak bisa dipakai lagi — compiler akan error jika mencoba mengaksesnya.',
      en: 'The transfer of a value\'s ownership from one variable to another. After a move, the original variable can no longer be used — the compiler errors if you try to access it.',
    },
    example: 'let s1 = String::from("hi");\nlet s2 = s1; // s1 sudah tidak valid',
    seeAlso: ['Ownership', 'Copy'],
  },
  {
    term: 'Copy',
    category: 'ownership',
    definition: {
      id: 'Trait untuk tipe sederhana (seperti i32, bool, char) yang disalin, bukan di-move, saat di-assign ke variabel lain — karena menyalinnya semurah menyalin sebuah nilai di stack.',
      en: 'A trait for simple types (like i32, bool, char) that are copied rather than moved when assigned to another variable — because copying them is as cheap as copying a stack value.',
    },
    seeAlso: ['Move'],
  },
  {
    term: 'Borrowing',
    category: 'ownership',
    definition: {
      id: 'Meminjam akses ke nilai lewat referensi (`&`) tanpa mengambil alih kepemilikan. Rust mengizinkan banyak referensi baca (`&T`) sekaligus, tapi hanya satu referensi tulis (`&mut T`) dalam satu waktu.',
      en: 'Borrowing access to a value via a reference (`&`) without taking ownership. Rust allows many read references (`&T`) at once, but only one write reference (`&mut T`) at a time.',
    },
    example: 'fn panjang(s: &String) -> usize {\n    s.len()\n}',
    seeAlso: ['Ownership', 'Mutable References'],
  },
  {
    term: 'Mutable References',
    category: 'ownership',
    definition: {
      id: 'Referensi yang mengizinkan pengubahan nilai yang dipinjam (`&mut T`). Aturan borrow checker: hanya boleh ada satu mutable reference aktif ke sebuah nilai dalam satu waktu, untuk mencegah data race.',
      en: 'A reference that allows mutating the borrowed value (`&mut T`). Borrow checker rule: only one mutable reference to a value may be active at a time, to prevent data races.',
    },
    example: 'fn tambah(s: &mut String) {\n    s.push_str("!");\n}',
    seeAlso: ['Borrowing'],
  },
  {
    term: 'Lifetime',
    category: 'ownership',
    definition: {
      id: 'Anotasi (`\'a`) yang memberi tahu compiler seberapa lama sebuah referensi valid, memastikan referensi tidak pernah menunjuk ke data yang sudah dibebaskan (dangling reference).',
      en: 'An annotation (`\'a`) that tells the compiler how long a reference is valid, ensuring a reference never points to data that has already been freed (a dangling reference).',
    },
    example: "fn terpanjang<'a>(x: &'a str, y: &'a str) -> &'a str {\n    if x.len() > y.len() { x } else { y }\n}",
    seeAlso: ['Borrowing'],
  },
  {
    term: 'Borrow Checker',
    category: 'ownership',
    definition: {
      id: 'Bagian dari compiler Rust yang memeriksa aturan ownership dan borrowing saat kompilasi. Kode yang melanggar aturan ini gagal dikompilasi — bukan crash saat runtime seperti di bahasa lain.',
      en: 'The part of the Rust compiler that enforces ownership and borrowing rules at compile time. Code violating these rules fails to compile — it doesn\'t crash at runtime like in other languages.',
    },
  },

  // ── FUNGSI ────────────────────────────────────
  {
    term: 'Fungsi',
    termEn: 'Function',
    category: 'fungsi',
    definition: {
      id: 'Blok kode bernama, dideklarasikan dengan keyword `fn`, yang bisa dipanggil berkali-kali. Tipe setiap parameter harus dideklarasikan eksplisit; tipe return dituliskan setelah `->`.',
      en: 'A named block of code, declared with the `fn` keyword, that can be called repeatedly. Every parameter\'s type must be declared explicitly; the return type is written after `->`.',
    },
    example: 'fn tambah(a: i32, b: i32) -> i32 {\n    a + b\n}',
  },
  {
    term: 'Closure',
    category: 'fungsi',
    definition: {
      id: 'Fungsi anonim yang bisa "menangkap" variabel dari scope sekitarnya, ditulis dengan sintaks `|param| ekspresi`. Bisa menangkap variabel dengan cara borrow atau move (`move |...|`).',
      en: 'An anonymous function that can "capture" variables from its surrounding scope, written with `|param| expression` syntax. Can capture by borrowing or by move (`move |...|`).',
    },
    example: 'let tambah_satu = |x: i32| x + 1;',
  },

  // ── STRUCT & KOLEKSI ────────────────────────────────────
  {
    term: 'Struct',
    category: 'struct-koleksi',
    definition: {
      id: 'Tipe data kustom yang mengelompokkan beberapa field bernama menjadi satu unit. Rust tidak punya class — struct plus `impl` block adalah cara Rust merepresentasikan objek.',
      en: 'A custom data type that groups several named fields into one unit. Rust has no class — struct plus an `impl` block is how Rust represents objects.',
    },
    example: 'struct Siswa {\n    nama: String,\n    umur: u32,\n}',
    seeAlso: ['impl'],
  },
  {
    term: 'impl',
    category: 'struct-koleksi',
    definition: {
      id: 'Blok yang mendefinisikan method dan fungsi asosiasi untuk sebuah struct atau enum. Method pertama biasanya menerima `&self` atau `&mut self` sebagai parameter pertama.',
      en: 'A block that defines methods and associated functions for a struct or enum. Methods typically take `&self` or `&mut self` as their first parameter.',
    },
    example: 'impl Siswa {\n    fn sapa(&self) -> String {\n        format!("Halo, {}", self.nama)\n    }\n}',
    seeAlso: ['Struct'],
  },
  {
    term: 'Enum',
    category: 'struct-koleksi',
    definition: {
      id: 'Tipe data yang merepresentasikan satu nilai dari beberapa varian yang mungkin. Enum Rust jauh lebih kuat dari enum bahasa lain — tiap varian bisa membawa data berbeda.',
      en: 'A data type representing one value out of several possible variants. Rust enums are far more powerful than enums in other languages — each variant can carry different data.',
    },
    example: 'enum Bentuk {\n    Lingkaran(f64),\n    Persegi(f64),\n}',
  },
  {
    term: 'Vec',
    category: 'struct-koleksi',
    definition: {
      id: 'Vector — koleksi data bertipe sama yang bisa tumbuh secara dinamis, disimpan di heap. Struktur data koleksi paling umum dipakai di Rust.',
      en: 'A vector — a growable collection of same-typed data, stored on the heap. The most commonly used collection type in Rust.',
    },
    example: 'let mut nilai: Vec<i32> = vec![85, 92, 78];\nnilai.push(95);',
  },
  {
    term: 'HashMap',
    category: 'struct-koleksi',
    definition: {
      id: 'Struktur data key-value dari standard library Rust, mirip dictionary di Python. Perlu di-import eksplisit dengan `use std::collections::HashMap;`.',
      en: 'A key-value data structure from Rust\'s standard library, similar to a Python dictionary. Must be explicitly imported with `use std::collections::HashMap;`.',
    },
    example: 'let mut siswa: HashMap<String, i32> = HashMap::new();\nsiswa.insert(String::from("Budi"), 88);',
  },
  {
    term: 'Trait',
    category: 'struct-koleksi',
    definition: {
      id: 'Kumpulan method yang mendefinisikan perilaku bersama yang bisa diimplementasikan berbagai tipe — mirip interface di bahasa lain, tapi bisa punya method default.',
      en: 'A set of methods defining shared behavior that different types can implement — similar to an interface in other languages, but can include default methods.',
    },
    example: 'trait Bentuk {\n    fn luas(&self) -> f64;\n}',
  },

  // ── ERROR HANDLING ────────────────────────────────────
  {
    term: 'Option',
    category: 'error-handling',
    definition: {
      id: 'Enum bawaan Rust untuk merepresentasikan nilai yang mungkin ada (`Some(T)`) atau tidak ada (`None`) — pengganti aman untuk null/nil yang tidak dimiliki Rust.',
      en: 'Rust\'s built-in enum for representing a value that may or may not exist: `Some(T)` or `None` — a safe replacement for null/nil, which Rust doesn\'t have.',
    },
    example: 'let hasil: Option<i32> = Some(42);',
    seeAlso: ['Result'],
  },
  {
    term: 'Result',
    category: 'error-handling',
    definition: {
      id: 'Enum bawaan Rust untuk merepresentasikan operasi yang bisa berhasil (`Ok(T)`) atau gagal (`Err(E)`) — cara Rust menangani error sebagai nilai biasa, bukan exception.',
      en: 'Rust\'s built-in enum for representing an operation that can succeed (`Ok(T)`) or fail (`Err(E)`) — Rust\'s way of handling errors as ordinary values, not exceptions.',
    },
    example: 'fn bagi(a: i32, b: i32) -> Result<i32, String> {\n    if b == 0 {\n        Err(String::from("dibagi nol"))\n    } else {\n        Ok(a / b)\n    }\n}',
    seeAlso: ['Option'],
  },
  {
    term: '? (operator)',
    category: 'error-handling',
    definition: {
      id: 'Operator yang otomatis mengembalikan `Err`/`None` lebih awal dari fungsi jika ekspresi sebelumnya gagal, atau membuka nilai `Ok`/`Some` jika berhasil — memendekkan penanganan error berantai.',
      en: 'An operator that automatically returns `Err`/`None` early from a function if the preceding expression fails, or unwraps the `Ok`/`Some` value if it succeeds — shortens chained error handling.',
    },
    example: 'let angka: i32 = teks.parse()?;',
    seeAlso: ['Result', 'Option'],
  },
  {
    term: 'panic!',
    category: 'error-handling',
    definition: {
      id: 'Macro yang menghentikan program secara paksa untuk error fatal yang tak dapat dipulihkan. Berbeda dari `Result`, `panic!` dipakai hanya saat program benar-benar tidak bisa melanjutkan.',
      en: 'A macro that forcibly stops the program for unrecoverable, fatal errors. Unlike `Result`, `panic!` is used only when the program truly cannot continue.',
    },
    example: 'panic!("Terjadi kesalahan fatal!");',
    seeAlso: ['Result'],
  },

  // ── CONCURRENCY ────────────────────────────────────
  {
    term: 'Thread',
    category: 'concurrency',
    definition: {
      id: 'Unit eksekusi paralel yang dikelola OS, dijalankan di Rust lewat `std::thread::spawn`. Berbeda dari goroutine Go, Rust thread adalah OS thread asli, bukan thread ringan.',
      en: 'An OS-managed unit of parallel execution, launched in Rust via `std::thread::spawn`. Unlike Go\'s goroutines, Rust threads are real OS threads, not lightweight green threads.',
    },
    example: 'let handle = std::thread::spawn(|| {\n    println!("dari thread lain");\n});\nhandle.join().unwrap();',
  },
  {
    term: 'Arc',
    category: 'concurrency',
    definition: {
      id: 'Atomic Reference Counted — smart pointer yang mengizinkan banyak owner atas satu nilai secara thread-safe, dipakai untuk berbagi data antar thread.',
      en: 'Atomic Reference Counted — a smart pointer allowing multiple owners of a value in a thread-safe way, used for sharing data across threads.',
    },
    example: 'let data = std::sync::Arc::new(5);',
    seeAlso: ['Mutex'],
  },
  {
    term: 'Mutex',
    category: 'concurrency',
    definition: {
      id: 'Mutual exclusion lock — memastikan hanya satu thread yang bisa mengakses data di dalamnya pada satu waktu, mencegah data race. Biasa dipakai bersama `Arc` (`Arc<Mutex<T>>`).',
      en: 'A mutual exclusion lock — ensures only one thread can access the data inside it at a time, preventing data races. Commonly paired with `Arc` (`Arc<Mutex<T>>`).',
    },
    example: 'let counter = std::sync::Mutex::new(0);',
    seeAlso: ['Arc'],
  },
  {
    term: 'Channel (mpsc)',
    category: 'concurrency',
    definition: {
      id: 'Jalur komunikasi antar thread dari modul `std::sync::mpsc` (multiple producer, single consumer). Satu thread mengirim nilai, thread lain menerimanya — alternatif Rust untuk shared-memory locking manual.',
      en: 'A communication pipe between threads from the `std::sync::mpsc` module (multiple producer, single consumer). One thread sends a value, another receives it — Rust\'s alternative to manual shared-memory locking.',
    },
    example: 'let (tx, rx) = std::sync::mpsc::channel();\ntx.send(42).unwrap();\nlet hasil = rx.recv().unwrap();',
  },

  // ── INPUT/OUTPUT ────────────────────────────────────
  {
    term: 'println!',
    category: 'io',
    definition: {
      id: 'Macro untuk mencetak nilai ke layar (stdout) dengan baris baru di akhir. Memakai `{}` sebagai placeholder untuk nilai yang disisipkan.',
      en: 'A macro that prints values to the screen (stdout) with a trailing newline. Uses `{}` as a placeholder for interpolated values.',
    },
    example: 'println!("Halo, {}", nama);',
  },
  {
    term: 'io::stdin',
    category: 'io',
    definition: {
      id: 'Fungsi dari module `std::io` untuk membaca input keyboard. Biasa dipasangkan dengan `.read_line()` untuk membaca satu baris teks dari pengguna.',
      en: 'A function from the `std::io` module for reading keyboard input. Commonly paired with `.read_line()` to read one line of text from the user.',
    },
    example: 'let mut input = String::new();\nstd::io::stdin().read_line(&mut input).unwrap();',
  },
]

export type GlossaryCategory = GlossaryTerm['category']

export const CATEGORY_LABELS: Record<GlossaryCategory, { id: string; en: string }> = {
  'dasar': { id: 'Dasar', en: 'Basics' },
  'tipe-data': { id: 'Tipe Data', en: 'Data Types' },
  'kontrol': { id: 'Kontrol Alur', en: 'Flow Control' },
  'fungsi': { id: 'Fungsi', en: 'Functions' },
  'ownership': { id: 'Ownership & Borrowing', en: 'Ownership & Borrowing' },
  'struct-koleksi': { id: 'Struct & Koleksi', en: 'Structs & Collections' },
  'concurrency': { id: 'Concurrency', en: 'Concurrency' },
  'error-handling': { id: 'Error Handling', en: 'Error Handling' },
  'io': { id: 'Input/Output', en: 'Input/Output' },
  'kompilasi': { id: 'Compiler & Runtime', en: 'Compiler & Runtime' },
}

export const CATEGORY_ORDER: GlossaryCategory[] = [
  'kompilasi', 'dasar', 'tipe-data', 'kontrol', 'fungsi', 'ownership', 'struct-koleksi', 'error-handling', 'concurrency', 'io',
]

# TugasKu — Proyek IMK (UI Design Process Step 1–14)

Next.js 16 (App Router), React 19 + TypeScript. Tanpa library UI/state tambahan.

## Menjalankan
Butuh Node.js ≥ 20.9.
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Struktur (Clean Architecture ringan)
```
src/domain/       aturan bisnis murni (Task, Factory, validasi, Specification, ports, usability: hitung hasil uji)
src/application/  Command, Strategy, EventBus (Observer), TaskService (Facade+Memento), container (DI), usabilityReport
src/infra/        Repository (LocalStorage / Memory) untuk tugas dan sesi uji
src/data/         konten statis Step 14 (heuristik, skenario uji, temuan)
src/components/   UI (Shell, TaskBoard, TaskForm, Modal, Icon, Providers)
src/app/          halaman: / , /statistik, /uji, /pengaturan, /panduan
```
Penelusuran Step 1–14 dan peta SOLID/pattern ada di halaman **/panduan**.

## Step 13 – Organisasi & tata letak
Kontrol terkait dikelompokkan dengan `fieldset` + `legend` (form tugas, Pengaturan), jarak antar kelompok lebih besar dari jarak antar kolom, grid dua kolom yang sama di semua halaman, tagline pada merek, dan Daftar isi di halaman Panduan. Rincian pedoman → penerapan ada di `/panduan#step13`.

## Step 12 – Tema warna
Selain Otomatis, Terang, Gelap, dan Kontras tinggi, tersedia empat tema warna: **Laut** dan **Lavender** (terang), **Laut dalam** dan **Malam ungu** (gelap). Palet ada di `globals.css` (blok `:root[data-theme=...]`), pratinjaunya di `lib/themes.ts`, dan pasangan warnanya otomatis ikut diaudit di `/panduan#kontras` lewat `lib/contrast.ts`. Menambah tema = tambah satu blok CSS, satu entri `THEMES`, satu entri `PALETTES`, dan nama di kamus i18n.

## Step 14 – Usability testing (`/uji`)
Tiga tab: **Evaluasi heuristik** (Nielsen, Kalbach, WCAG + temuan Scope × Severity), **Sesi uji** (stopwatch, kesalahan, keberhasilan, kuesioner sikap) dan **Hasil & laporan** (statistik + laporan yang dapat disalin). Data sesi disimpan di localStorage (`tugasku:usability`). Skenario dan target waktu dapat diubah di `src/data/usability.ts`.

## Mengganti penyimpanan
Buat kelas baru yang `implements TaskRepository` (mis. memanggil API Route/DB), lalu berikan ke `createContainer(repo)` — tidak ada kode lain yang berubah (OCP/DIP).

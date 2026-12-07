import { Finding, RatingKey, TaskDef } from '@/domain/usability';

/** Konten statis Step 14. Evaluasi heuristik dilakukan terhadap TugasKu itu sendiri (Nielsen 1994; Kalbach 2007; WCAG). */

export const HEURISTICS: { no: number; name: string; evidence: string }[] = [
  { no: 1, name: 'Visibilitas status sistem', evidence: 'Status bar (role="status"), toast setelah setiap aksi, cincin progres, label “Terlambat”, menu aktif bertanda aria-current.' },
  { no: 2, name: 'Kecocokan sistem dengan dunia nyata', evidence: 'Istilah sehari-hari (Tugas, Tenggat, Belum/Dikerjakan/Selesai); ikon benda: kalender, bendera, tempat sampah.' },
  { no: 3, name: 'Kontrol dan kebebasan pengguna', evidence: 'Urungkan (maks. 50 langkah) lewat toast, tombol, dan Ctrl+Z; tombol Batal; Esc menutup dialog; konfirmasi sebelum hapus.' },
  { no: 4, name: 'Konsistensi dan standar', evidence: 'Semua label dari satu kamus; satu gaya ikon; satu komponen Modal; pola tombol, kartu, dan kelompok kontrol seragam.' },
  { no: 5, name: 'Pencegahan kesalahan', evidence: 'Tombol Simpan nonaktif sampai valid; radio untuk pilihan terbatas; input tanggal native; konfirmasi hapus dan setel ulang.' },
  { no: 6, name: 'Mengenali, bukan mengingat', evidence: 'Filter, urutan, dan status selalu terlihat; ikon selalu berlabel teks; hint pintasan tampil di Mode Ahli.' },
  { no: 7, name: 'Fleksibilitas dan efisiensi', evidence: 'Pintasan N, /, ?, 1–5, Ctrl+Z; Mode Pemula/Ahli; cari, filter, dan urutkan.' },
  { no: 8, name: 'Desain estetis dan minimalis', evidence: 'Satu aksi utama per layar; kartu tugas hanya memuat judul, tenggat, prioritas, status; menu satu level.' },
  { no: 9, name: 'Membantu mengenali, mendiagnosis, dan memulihkan dari error', evidence: 'Pesan galat spesifik (“Ketik minimal 3 huruf”), aria-invalid, dan Urungkan sebagai jalur pemulihan.' },
  { no: 10, name: 'Bantuan dan dokumentasi', evidence: 'Tombol Bantuan (dialog), daftar pintasan, halaman Panduan Proyek, dan petunjuk singkat pada form.' },
];

export const KALBACH: { name: string; evidence: string }[] = [
  { name: 'Keseimbangan', evidence: 'Banner ringkasan di atas, alat bantu di tengah, daftar sebagai fokus; margin konsisten.' },
  { name: 'Kemudahan belajar', evidence: 'Mode Pemula, dialog Bantuan, dan Panduan Proyek.' },
  { name: 'Efisiensi', evidence: 'Mencatat tugas cukup Tambah → isi → Simpan; pintasan keyboard.' },
  { name: 'Konsistensi', evidence: 'Kamus label tunggal, komponen dan gaya yang dipakai ulang di semua halaman.' },
  { name: 'Label yang jelas', evidence: 'Setiap kolom punya caption; tombol ikon punya aria-label.' },
  { name: 'Orientasi', evidence: 'Breadcrumb, judul halaman, dan menu aktif yang ditandai.' },
  { name: 'Eksplorasi', evidence: 'Menu satu level yang selalu terlihat (sidebar/tab bar).' },
  { name: 'Diferensiasi', evidence: 'Status dibedakan oleh warna + bentuk ikon + teks; prioritas tinggi dan terlambat diberi label khusus.' },
  { name: 'Penggunaan informasi', evidence: 'Statistik dengan padanan teks; tenggat diformat sesuai bahasa (Intl).' },
  { name: 'Mode pencarian', evidence: 'Kolom cari, filter status, dan pengurutan di satu toolbar.' },
];

export const WCAG: { name: string; evidence: string }[] = [
  { name: 'Perceivable (dapat dipersepsi)', evidence: 'Audit kontras WCAG di Panduan; ikon selalu disertai teks; ringkasan teks untuk grafik; tema kontras tinggi.' },
  { name: 'Operable (dapat dioperasikan)', evidence: 'Seluruh fitur dapat dipakai dengan keyboard; skip link; target sentuh ≥ 44 px; dialog native mengunci fokus.' },
  { name: 'Understandable (dapat dipahami)', evidence: 'Atribut lang mengikuti pilihan bahasa; label dan pesan galat spesifik; perilaku konsisten.' },
  { name: 'Robust (kokoh)', evidence: 'HTML semantik (nav, main, dialog, fieldset), atribut ARIA seperlunya, tanpa library UI pihak ketiga.' },
];

/** Skenario berasal dari HTA Step 2 dan memakai data awal (seed) TugasKu. Target waktu bisa disesuaikan. */
export const TASKS: TaskDef[] = [
  { id: 't1', title: 'Mencatat tugas baru', scenario: 'Tambahkan tugas “Kerjakan laporan IMK” dengan tenggat 3 hari lagi dan prioritas Tinggi.', targetSec: 45 },
  { id: 't2', title: 'Mencari tugas', scenario: 'Temukan tugas yang berkaitan dengan “Basis Data” memakai kolom pencarian.', targetSec: 20 },
  { id: 't3', title: 'Memperbarui status', scenario: 'Ubah status tugas “Kuis Pemrograman Web” menjadi Dikerjakan.', targetSec: 15 },
  { id: 't4', title: 'Menghapus lalu mengurungkan', scenario: 'Hapus tugas “Rangkum bab Jaringan”, lalu batalkan penghapusan itu.', targetSec: 30 },
];

export const RATING_LABEL: Record<RatingKey, { name: string; question: string }> = {
  learn: { name: 'Learnability', question: 'Aplikasi ini mudah dipelajari.' },
  ease: { name: 'Throughput', question: 'Saya dapat menyelesaikan tugas dengan mudah dan cepat.' },
  flex: { name: 'Fleksibilitas', question: 'Mudah menyesuaikan aplikasi (tema, ukuran teks, mode).' },
  attitude: { name: 'Sikap', question: 'Saya merasa nyaman dan tidak frustrasi saat memakainya.' },
};

export const SCOPE_LABEL = { 1: 'Lokal', 2: 'Beberapa layar/kondisi', 3: 'Menyeluruh' } as const;
export const SEVERITY_LABEL = { 1: 'Kosmetik', 2: 'Minor', 3: 'Mayor', 4: 'Katastrofik' } as const;

/** Temuan evaluasi heuristik terhadap TugasKu (status: belum diperbaiki). */
export const FINDINGS: Finding[] = [
  { id: 'F1', ref: 'H3 Kontrol & kebebasan', title: 'Urungkan di toast selalu membatalkan aksi terakhir', detail: 'Tombol Urungkan pada toast lama tidak membatalkan aksi miliknya, melainkan aksi paling akhir.', scope: 2, severity: 2, fix: 'Kaitkan tiap toast dengan langkah riwayatnya, atau tutup toast lama saat ada aksi baru.', file: 'taskService.ts, Shell.tsx' },
  { id: 'F2', ref: 'H5 Pencegahan kesalahan', title: 'Ctrl+Z aktif saat dialog terbuka', detail: 'Jika fokus bukan di kolom isian, Ctrl+Z membatalkan aksi di belakang dialog tanpa disadari pengguna.', scope: 1, severity: 2, fix: 'Abaikan pintasan Urungkan ketika dialog[open].', file: 'Shell.tsx' },
  { id: 'F3', ref: 'H7 Fleksibilitas & efisiensi', title: 'Pintasan N dan / bergantung pada jeda 80 ms', detail: 'Setelah pindah halaman, aksi dijalankan lewat setTimeout; pada perangkat lambat halaman bisa belum siap sehingga pintasan tidak bereaksi.', scope: 1, severity: 2, fix: 'Kirim aksi setelah halaman tujuan ter-mount (mis. lewat parameter URL atau state).', file: 'Shell.tsx' },
  { id: 'F4', ref: 'H4 Konsistensi & standar', title: 'Panduan Proyek dan Uji Kegunaan tidak mengikuti pilihan bahasa', detail: 'Isi kedua halaman hanya Bahasa Indonesia, sementara bagian lain bisa beralih ID/EN.', scope: 2, severity: 1, fix: 'Pindahkan teks ke kamus i18n atau tandai halaman sebagai dokumentasi berbahasa Indonesia.', file: 'panduan/page.tsx, uji/page.tsx' },
  { id: 'F5', ref: 'H5 Pencegahan kesalahan', title: 'Validasi tugas masih longgar', detail: 'Tidak ada batas panjang judul, dan tenggat yang sudah lewat diterima tanpa peringatan.', scope: 1, severity: 1, fix: 'Tambahkan batas panjang dan peringatan ringan untuk tenggat lampau.', file: 'domain/task.ts' },
  { id: 'F6', ref: 'H3 Kontrol & kebebasan', title: 'Setel ulang data juga mengembalikan pengaturan dan tidak bisa diurungkan', detail: 'Teks konfirmasi hanya menyebut “semua data”, padahal tema, bahasa, dan ukuran teks ikut kembali ke bawaan.', scope: 1, severity: 2, fix: 'Perjelas teks konfirmasi atau pisahkan reset tugas dan reset pengaturan.', file: 'pengaturan/page.tsx' },
  { id: 'F7', ref: 'H1 Visibilitas status', title: 'Tema tersimpan sempat berkedip ke tampilan bawaan', detail: 'Pengaturan dibaca setelah komponen tampil, sehingga pada pemuatan awal tema bawaan terlihat sesaat.', scope: 3, severity: 1, fix: 'Terapkan tema lewat skrip inline kecil di <head>.', file: 'layout.tsx, Providers.tsx' },
  { id: 'F8', ref: 'WCAG 1.4.11 Kontras non-teks', title: 'Garis tepi status “Dikerjakan” (kuning) berkontras rendah di tema terang', detail: 'Rasio sekitar 2,3 : 1 terhadap latar putih (< 3 : 1). Status tetap terbaca lewat badge ikon dan teks.', scope: 1, severity: 1, fix: 'Gelapkan warna garis atau tambahkan pasangan ini ke audit kontras.', file: 'globals.css (--st2)' },
];

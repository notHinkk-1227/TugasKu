import Link from 'next/link';
import { Table } from '@/components/DataTable';
import { PAIRS, ratio } from '@/lib/contrast';

const steps = [
  ['1', 'Know your user', 'Persona “Rina”; Mode Pemula/Ahli', 'app/panduan, Settings.mode'],
  ['2', 'Business function & task analysis', 'HTA kelola tugas; domain terpisah', 'src/domain/*'],
  ['3', 'Prinsip desain (consistency, simplicity, context)', 'Label seragam lewat dictionary; semua aksi dapat diurungkan (Memento)', 'application/taskService.ts'],
  ['4', 'Menu & navigasi', 'Sidebar 4 menu satu level, aria-current, breadcrumb, pintasan keyboard', 'components/Shell.tsx'],
  ['5–6', 'Window & perangkat interaksi', 'Primary window, modal dialog, status bar; mouse/keyboard/sentuh ≥44px', 'components/Modal.tsx'],
  ['7', 'Kontrol layar', 'Caption, radio, tombol Simpan nonaktif sampai valid', 'components/TaskForm.tsx'],
  ['8', 'Teks & pesan jelas', 'Pesan galat spesifik; kotak konfirmasi berikon', 'i18n/dictionary.ts'],
  ['9', 'Umpan balik & bantuan', 'Status bar, toast + Undo, bunyi 700 Hz opsional, bantuan', 'lib/sound.ts, Providers.tsx'],
  ['10', 'Internasionalisasi & aksesibilitas', 'ID/EN, Intl date, kontras tinggi, ukuran teks, ringkasan teks', 'i18n/, pengaturan/'],
  ['11', 'Grafik & ikon', 'Ikon SVG satu gaya, ukuran minimal 16px, selalu dengan teks; ikon info/bantuan dibedakan dari ikon status; cincin & bar punya padanan teks', 'components/Icon.tsx'],
  ['12', 'Warna', 'Warna dipakai untuk status, prioritas, aksi utama; selalu disertai ikon+teks; audit kontras; simulasi buta warna; uji hitam-putih; tema gelap, kontras tinggi, dan 4 tema warna (Laut, Lavender, Laut dalam, Malam ungu) yang semuanya diaudit', 'globals.css, lib/contrast.ts'],
  ['13', 'Organisasi & tata letak window/halaman', 'Pengelompokan dengan fieldset + legend, white space, grid dua kolom yang sama di semua halaman, alur atas→bawah, daftar isi untuk halaman panjang', 'TaskForm.tsx, pengaturan/page.tsx, globals.css'],
  ['14', 'Usability testing', 'Evaluasi heuristik (Nielsen, Kalbach, WCAG) + temuan Scope × Severity; sesi uji dengan stopwatch, kesalahan, keberhasilan, kuesioner sikap; laporan otomatis', 'app/uji, domain/usability.ts, data/usability.ts'],
];
const step13 = [
  ['Jumlah informasi & white space', 'Kartu tugas hanya memuat judul, tenggat, prioritas, dan status; jarak antar kelompok dibuat lebih besar daripada jarak antar kolom isian', 'globals.css (.grp, .card)'],
  ['Judul kelompok', 'Setiap kelompok kontrol punya legend yang ringkas: “Rincian tugas”, “Prioritas”, “Tampilan”, “Notifikasi”, “Uji aksesibilitas”', 'TaskForm.tsx, pengaturan/page.tsx'],
  ['Border', 'Kelompok kontrol terkait diberi satu garis tepi (fieldset); kolom tunggal dan tombol perintah tidak dibungkus kotak tambahan', 'TaskForm.tsx, pengaturan/page.tsx'],
  ['Alur & penekanan elemen', 'Atas→bawah, kiri→kanan: banner ringkasan + tombol Tambah (kritis) → cari/urut → filter → daftar (utama) → status bar (periferal)', 'TaskBoard.tsx'],
  ['Navigasi (hitung klik)', 'Navigasi lokal di sisi kiri (tab bar bawah di layar kecil), breadcrumb, skip link, pintasan; mencatat tugas = Tambah → isi → Simpan', 'Shell.tsx'],
  ['Layout grid standar', 'Sidebar 15,5 rem + konten maksimal 960 px dipakai di semua halaman; breadcrumb, judul, dan konten sejajar pada kolom yang sama', 'globals.css (.app, .crumb, main)'],
  ['Ukuran halaman', 'Tidak ada scroll horizontal (tabel menggulir di wadahnya sendiri, daftar memakai container query); halaman Uji Kegunaan dibagi tiga tab; halaman panjang diberi Daftar isi', 'globals.css, DataTable.tsx, uji/page.tsx'],
  ['Elemen beranda', 'Nama + tagline, ringkasan progres, pencarian, dan menu utama sudah terlihat di layar pertama', 'Shell.tsx, TaskBoard.tsx'],
  ['Platform & audiens', 'Satu tata letak responsif (≤ 820 px menjadi tab bar, memperhitungkan safe-area); Mode Pemula/Ahli menyajikan detail bertingkat (hint pintasan hanya di Mode Ahli)', 'globals.css, Providers.tsx'],
];
const step14 = [
  ['Metode inspeksi (evaluasi heuristik)', 'Nielsen 10 heuristik, Kalbach 10 heuristik web, dan 4 prinsip WCAG ditelusuri terhadap TugasKu', 'UsabilityEval.tsx, data/usability.ts'],
  ['Scope × Severity', 'Setiap temuan diberi cakupan (1–3) dan keparahan (1–4); prioritas = hasil kali, tabel diurutkan menurut prioritas', 'domain/usability.ts (priorityOf)'],
  ['Pengujian lab / pilot test', 'Pengamat menjalankan 4 skenario dari HTA Step 2 dengan stopwatch, mencatat kesalahan dan keberhasilan', 'UsabilitySession.tsx'],
  ['Survei sikap', 'Empat pertanyaan kunci: learnability, throughput, fleksibilitas, sikap (skala 1–5)', 'UsabilitySession.tsx, data/usability.ts'],
  ['Ukuran (Shackel)', 'Efektivitas = waktu rata-rata vs target + persentase keberhasilan (≥ 80%); learnability, fleksibilitas, dan sikap dari kuesioner', 'domain/usability.ts (taskStats, ratingAverages)'],
  ['Laporan akhir', 'Prosedur, profil evaluator, observasi, kutipan, kesimpulan, rekomendasi; dapat disalin', 'application/usabilityReport.ts'],
  ['Penyimpanan data uji', 'SessionRepository (LocalStorage / Memory) terpisah dari TaskRepository', 'infra/sessionRepositories.ts, domain/ports.ts'],
];
const toc = [['persona', 'Step 1 – Persona'], ['hta', 'Step 2 – Analisis tugas'], ['jejak', 'Penelusuran Step 1–14'], ['ikon', 'Step 11 – Ikon'], ['kontras', 'Step 12 – Audit kontras'], ['step13', 'Step 13 – Tata letak'], ['step14', 'Step 14 – Uji kegunaan'], ['arsitektur', 'Arsitektur SOLID & pola']];
const arch = [
  ['S – Single Responsibility', 'Domain, service, repository, UI dipisah; Shell hanya layout', 'domain/, application/, infra/'],
  ['O – Open/Closed', 'Aksi baru = kelas Command baru; urutan baru = Strategy baru', 'commands.ts, strategies.ts'],
  ['L – Liskov', 'LocalStorage & Memory repository dapat saling menggantikan', 'infra/repositories.ts'],
  ['I – Interface Segregation', 'TaskReader dan TaskWriter terpisah', 'domain/ports.ts'],
  ['D – Dependency Inversion', 'TaskService bergantung pada TaskRepository, dirakit di container', 'application/container.ts'],
  ['Repository · Factory · Command', 'Akses data · pembuatan Task · aksi sebagai objek', 'infra, domain/task.ts, commands.ts'],
  ['Strategy · Specification', 'Pengurutan · penyaringan yang dapat digabung', 'strategies.ts, specification.ts'],
  ['Observer · Memento · Facade · Singleton', 'EventBus · riwayat Undo · TaskService · getContainer', 'eventBus.ts, taskService.ts, container.ts'],
];
const sw = (c: string) => <span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 4, background: c, border: '1px solid #8790A6', verticalAlign: '-2px', marginRight: 6 }} />;

export default function Panduan() {
  const groups = [...new Set(PAIRS.map((p) => p.theme))].map((theme) => {
    const rows = PAIRS.filter((p) => p.theme === theme).map((p) => {
      const r = ratio(p.fg, p.bg);
      return { cells: [p.name, <>{sw(p.fg)}{p.fg} / {sw(p.bg)}{p.bg}</>, r.toFixed(2) + ' : 1', `≥ ${p.min}`, r >= p.min ? '✓ Lulus' : '✗ Gagal'], ok: r >= p.min };
    });
    return { theme, rows, fails: rows.filter((r) => !r.ok).length };
  });
  const fails = groups.reduce((a, g) => a + g.fails, 0);
  const total = groups.reduce((a, g) => a + g.rows.length, 0);
  return (
    <>
      <h1>Panduan Proyek</h1>
      <nav className="card toc" aria-label="Daftar isi"><h2>Daftar isi</h2><ul>{toc.map(([id, l]) => <li key={id}><a href={`#${id}`}>{l}</a></li>)}</ul></nav>
      <div className="card" id="persona"><h2>Step 1 – Persona</h2>
        <p><b>Rina, 20 tahun</b>, mahasiswi Informatika semester 5, mengelola 6–8 mata kuliah. Tujuan: tidak melewatkan tenggat. Keluhan: catatan tersebar, aplikasi lain terlalu rumit. Kebutuhan: pencatatan cepat (&lt;3 klik), jelas, dapat diurungkan.</p></div>
      <div className="card" id="hta"><h2>Step 2 – Analisis tugas (HTA)</h2>
        <ul className="tree"><li><b>0. Kelola tugas kuliah</b><ul>
          <li>1. Catat tugas: tekan Tambah → isi nama → pilih tenggat → pilih prioritas → Simpan</li>
          <li>2. Pantau: lihat daftar → cari / filter / urutkan → cek yang terlambat</li>
          <li>3. Perbarui status: tombol status berikutnya</li>
          <li>4. Rapikan: ubah / hapus → Urungkan bila keliru</li></ul></li></ul></div>
      <div className="card" id="jejak"><h2>Penelusuran Step 1–14</h2><Table head={['Step', 'Topik', 'Penerapan', 'Berkas']} rows={steps} /></div>

      <div className="card" id="ikon"><h2>Step 11 – Catatan ikon</h2>
        <ul className="tree"><li>Ikon berbentuk garis sederhana, satu ketebalan, ukuran minimal 16px.</li>
          <li>Ikon benda (kalender, tempat sampah, bendera segitiga) lebih diutamakan; ikon aksi (tambah, berikutnya, urungkan) selalu diberi label teks.</li>
          <li>Status dibedakan oleh bentuk isi (kosong, jam, centang); ikon Info (kotak) dan Bantuan (balon) sengaja tidak berbentuk lingkaran agar berbeda dari ikon status.</li>
          <li>Grafik (cincin progres, bar) punya padanan teks: angka persentase, <code>aria-label</code>, dan ringkasan teks di halaman Statistik.</li></ul></div>

      <div className="card" id="kontras"><h2>Step 12 – Audit kontras warna</h2>
        <p className="hint">Dihitung dengan rumus WCAG 2.x. Teks: minimal 4,5 : 1. Komponen non-teks (garis kolom isian): minimal 3 : 1. {fails === 0 ? `Semua ${total} pasangan warna di ${groups.length} tema lulus.` : `${fails} dari ${total} pasangan gagal; perbaiki warnanya.`} Tema Laut, Lavender, Laut dalam, dan Malam ungu memakai warna status serta label terlambat yang sama dengan tema Terang (untuk yang terang) atau Gelap (untuk yang gelap), yang sudah diaudit di sana.</p>
        {groups.map((g) => (
          <details className="sub" key={g.theme} open={g.fails > 0}>
            <summary>{g.theme} · {g.rows.length - g.fails} / {g.rows.length} lulus</summary>
            <Table head={['Pasangan', 'Warna (depan / belakang)', 'Rasio', 'Minimal', 'Hasil']} rows={g.rows.map((r) => r.cells)} />
          </details>
        ))}
        <p className="hint">Uji buta warna: Pengaturan → “Simulasi buta warna” (protanopia, deuteranopia, tritanopia). Simulasi bersifat perkiraan; uji dengan pengguna nyata tetap diperlukan.</p></div>

      <div className="card" id="step13"><h2>Step 13 – Organisasi &amp; tata letak window/halaman</h2>
        <p className="hint">Pedoman umum dan pedoman halaman web, dipetakan ke penerapannya di TugasKu.</p>
        <Table head={['Pedoman', 'Penerapan', 'Berkas']} rows={step13} /></div>

      <div className="card" id="step14"><h2>Step 14 – Usability testing</h2>
        <p>Halaman <Link href="/uji">Uji Kegunaan</Link> berisi tiga tab: evaluasi heuristik, sesi uji, serta hasil dan laporan.</p>
        <Table head={['Konsep', 'Penerapan', 'Berkas']} rows={step14} /></div>

      <div className="card" id="arsitektur"><h2>Arsitektur: SOLID &amp; Design Pattern</h2><Table head={['Prinsip / Pola', 'Penerapan', 'Berkas']} rows={arch} /></div>
    </>
  );
}

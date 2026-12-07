/** Rasio kontras WCAG 2.x. Dipakai untuk audit warna di halaman Panduan (Step 12). */
const lin = (c: number) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = (h: string) => { const n = parseInt(h.slice(1), 16); return 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255); };
export const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

export interface Pair { theme: string; name: string; fg: string; bg: string; min: 3 | 4.5 }
/** Nilai disalin dari globals.css; perbarui keduanya bersamaan. */
const BASE: Pair[] = [
  { theme: 'Terang', name: 'Teks utama / kartu', fg: '#16192B', bg: '#FFFFFF', min: 4.5 },
  { theme: 'Terang', name: 'Teks sekunder / kartu', fg: '#566074', bg: '#FFFFFF', min: 4.5 },
  { theme: 'Terang', name: 'Tombol utama (teks putih / biru)', fg: '#FFFFFF', bg: '#2F5FD0', min: 4.5 },
  { theme: 'Terang', name: 'Tombol utama (teks putih / indigo)', fg: '#FFFFFF', bg: '#3D4FC7', min: 4.5 },
  { theme: 'Terang', name: 'Lencana Belum', fg: '#3A4254', bg: '#ECEFF5', min: 4.5 },
  { theme: 'Terang', name: 'Lencana Dikerjakan', fg: '#7A4E00', bg: '#FFF1CF', min: 4.5 },
  { theme: 'Terang', name: 'Lencana Selesai', fg: '#14612F', bg: '#DEF4E6', min: 4.5 },
  { theme: 'Terang', name: 'Label terlambat / prioritas tinggi', fg: '#B42334', bg: '#FDE7EA', min: 4.5 },
  { theme: 'Terang', name: 'Teks banner / biru tua', fg: '#FFFFFF', bg: '#2447A0', min: 4.5 },
  { theme: 'Terang', name: 'Teks banner / biru terang', fg: '#FFFFFF', bg: '#3560C9', min: 4.5 },
  { theme: 'Terang', name: 'Chip ringkasan banner (putih / biru tergelapkan)', fg: '#FFFFFF', bg: '#294B9D', min: 4.5 },
  { theme: 'Terang', name: 'Garis kolom isian / kartu', fg: '#8790A6', bg: '#FFFFFF', min: 3 },
  { theme: 'Gelap', name: 'Teks utama / kartu', fg: '#EEF1F8', bg: '#161B2C', min: 4.5 },
  { theme: 'Gelap', name: 'Teks sekunder / kartu', fg: '#AEB7CC', bg: '#161B2C', min: 4.5 },
  { theme: 'Gelap', name: 'Tombol utama', fg: '#0E1624', bg: '#8DB4FF', min: 4.5 },
  { theme: 'Gelap', name: 'Lencana Dikerjakan', fg: '#FFD98A', bg: '#43350F', min: 4.5 },
  { theme: 'Gelap', name: 'Lencana Selesai', fg: '#8FE0AC', bg: '#16372A', min: 4.5 },
  { theme: 'Gelap', name: 'Label terlambat / prioritas tinggi', fg: '#FF9AA5', bg: '#3F1B22', min: 4.5 },
  { theme: 'Gelap', name: 'Garis kolom isian / kartu', fg: '#6E7899', bg: '#161B2C', min: 3 },
  { theme: 'Kontras tinggi', name: 'Teks / latar', fg: '#FFFFFF', bg: '#000000', min: 4.5 },
  { theme: 'Kontras tinggi', name: 'Aksen kuning / latar', fg: '#FFEB3B', bg: '#000000', min: 4.5 },
  { theme: 'Kontras tinggi', name: 'Status Selesai / latar', fg: '#7CFC9A', bg: '#000000', min: 4.5 },
];

/** Tema warna tambahan (Step 12). Nilai disalin dari globals.css; perbarui keduanya bersamaan. */
const shade = (h: string, k = 0.78) => { // setara lapisan rgba(0,0,0,.22) pada chip banner
  const n = parseInt(h.slice(1), 16);
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k).toString(16).padStart(2, '0')).join('').toUpperCase();
};
interface Palette { bg: string; sf: string; tx: string; mu: string; inn: string; pr: string; pr2: string; on: string; c1: string; t1: string; st1: string; st2: string; st3: string; h1: string; h2: string; hb: string }
const PALETTES: Record<string, Palette> = {
  'Laut': { bg: '#EEF7F7', sf: '#FFFFFF', tx: '#10262B', mu: '#4A6168', inn: '#5E7C84', pr: '#0F766E', pr2: '#0E7490', on: '#FFFFFF', c1: '#E6F0F1', t1: '#2F4349', st1: '#6E8A91', st2: '#A66F00', st3: '#2E9E5B', h1: '#0B5F59', h2: '#0E7490', hb: '#0B5F59' },
  'Lavender': { bg: '#F5F2FC', sf: '#FFFFFF', tx: '#1E1633', mu: '#5B5275', inn: '#7A6F99', pr: '#6D28D9', pr2: '#5B21B6', on: '#FFFFFF', c1: '#EEE9F8', t1: '#3B3350', st1: '#7F7699', st2: '#A66F00', st3: '#2E9E5B', h1: '#4C1D95', h2: '#6D28D9', hb: '#4C1D95' },
  'Laut dalam': { bg: '#08171B', sf: '#0F2A30', tx: '#E6F5F4', mu: '#A3C4C6', inn: '#5F8A90', pr: '#5EEAD4', pr2: '#67E8F9', on: '#062A2A', c1: '#17383F', t1: '#CFE6E7', st1: '#8AA9AE', st2: '#E3A008', st3: '#2E9E5B', h1: '#0B4A4F', h2: '#0E6B73', hb: '#0B4A4F' },
  'Malam ungu': { bg: '#140E24', sf: '#1E1635', tx: '#F0EBFF', mu: '#BDB2DB', inn: '#7C6CA8', pr: '#C4B5FD', pr2: '#F0ABFC', on: '#1A0F33', c1: '#2A1F45', t1: '#DDD5F3', st1: '#9A8FC0', st2: '#E3A008', st3: '#2E9E5B', h1: '#4C1D95', h2: '#7C3AED', hb: '#4C1D95' },
};
/** Warna status/terlambat tema tambahan sama dengan tema Terang (untuk tema terang) atau Gelap (untuk tema gelap) dan sudah diaudit di sana. */
const themed = (theme: string, p: Palette): Pair[] => [
  { theme, name: 'Teks utama / kartu', fg: p.tx, bg: p.sf, min: 4.5 },
  { theme, name: 'Teks sekunder / kartu', fg: p.mu, bg: p.sf, min: 4.5 },
  { theme, name: 'Teks sekunder / latar halaman', fg: p.mu, bg: p.bg, min: 4.5 },
  { theme, name: 'Tombol utama (teks / aksen)', fg: p.on, bg: p.pr, min: 4.5 },
  { theme, name: 'Tombol utama (teks / aksen kedua)', fg: p.on, bg: p.pr2, min: 4.5 },
  { theme, name: 'Lencana Belum', fg: p.t1, bg: p.c1, min: 4.5 },
  { theme, name: 'Teks banner / gradasi awal', fg: '#FFFFFF', bg: p.h1, min: 4.5 },
  { theme, name: 'Teks banner / gradasi akhir', fg: '#FFFFFF', bg: p.h2, min: 4.5 },
  { theme, name: 'Chip ringkasan banner', fg: '#FFFFFF', bg: shade(p.h2), min: 4.5 },
  { theme, name: 'Tombol Tambah di banner', fg: p.hb, bg: '#FFFFFF', min: 4.5 },
  { theme, name: 'Tautan / aksen / kartu', fg: p.pr, bg: p.sf, min: 4.5 },
  { theme, name: 'Fokus: aksen / latar halaman', fg: p.pr, bg: p.bg, min: 3 },
  { theme, name: 'Garis kolom isian / kartu', fg: p.inn, bg: p.sf, min: 3 },
  { theme, name: 'Garis status Belum / kartu', fg: p.st1, bg: p.sf, min: 3 },
  { theme, name: 'Garis status Dikerjakan / kartu', fg: p.st2, bg: p.sf, min: 3 },
  { theme, name: 'Garis status Selesai / kartu', fg: p.st3, bg: p.sf, min: 3 },
];
export const PAIRS: Pair[] = [...BASE, ...Object.entries(PALETTES).flatMap(([t, p]) => themed(t, p))];

/** Tanggal lokal (YYYY-MM-DD). Jangan pakai toISOString(): itu UTC, sehingga di WIB (UTC+7)
 *  pukul 00.00–06.59 hasilnya masih tanggal kemarin dan status "Terlambat" jadi salah. */
const p2 = (n: number) => String(n).padStart(2, '0');
export const toISODate = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const todayISO = (now: Date = new Date()) => toISODate(now);
export const addDays = (n: number, from: Date = new Date()) => {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + n);
  return toISODate(d);
};

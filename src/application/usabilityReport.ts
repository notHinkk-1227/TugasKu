import { FINDINGS, RATING_LABEL } from '@/data/usability';
import { Finding, RATING_KEYS, Session, TaskDef, priorityOf, ratingAverages, taskStats } from '@/domain/usability';

export interface ReportSection { title: string; lines: string[] }

/** Laporan akhir uji kegunaan (Dumas & Redish): Prosedur, Profil evaluator, Observasi, Kutipan, Kesimpulan, Rekomendasi. */
export function buildReport(tasks: TaskDef[], sessions: Session[], findings: Finding[] = FINDINGS): ReportSection[] {
  const n = sessions.length;
  const none = ['Belum ada sesi uji tersimpan.'];
  const stats = taskStats(tasks, sessions);
  const avg = ratingAverages(sessions);
  const lowest = [...RATING_KEYS].sort((a, b) => avg[a] - avg[b])[0];
  const passed = stats.filter((s) => s.pass).length;
  const failed = stats.filter((s) => s.n > 0 && !s.pass);
  const top = [...findings].sort((a, b) => priorityOf(b) - priorityOf(a)).slice(0, 3);

  return [
    { title: 'Prosedur', lines: [
      `Pilot test aplikasi TugasKu dengan ${n} peserta.`,
      `Tiap peserta mengerjakan ${tasks.length} skenario yang diturunkan dari analisis tugas (HTA); pengamat mencatat waktu, jumlah kesalahan, dan keberhasilan.`,
      'Setelah itu peserta mengisi empat pertanyaan sikap (skala 1–5) dan memberi komentar bebas.',
    ] },
    { title: 'Profil evaluator', lines: n ? sessions.map((s) => `${s.alias} — pengalaman: ${s.experience}`) : none },
    { title: 'Observasi', lines: n ? stats.map((s) =>
      `${s.task.title}: rata-rata ${s.avgSec.toFixed(1)} dtk (target ${s.task.targetSec} dtk), berhasil ${s.successPct}%, ${s.errors} kesalahan.`) : none },
    { title: 'Kutipan evaluator', lines: sessions.filter((s) => s.note.trim()).map((s) => `“${s.note.trim()}” — ${s.alias}`).concat(
      sessions.some((s) => s.note.trim()) ? [] : ['Tidak ada kutipan tercatat.']) },
    { title: 'Kesimpulan', lines: n ? [
      `${passed} dari ${tasks.length} skenario memenuhi target (waktu rata-rata dan keberhasilan ≥ 80%).`,
      `Aspek sikap dengan skor terendah: ${RATING_LABEL[lowest].name} (${avg[lowest].toFixed(1)} / 5).`,
    ] : none },
    { title: 'Rekomendasi', lines: [
      ...failed.map((s) => `Tinjau ulang alur “${s.task.title}”: belum memenuhi target.`),
      ...top.map((f) => `${f.id} (prioritas ${priorityOf(f)}): ${f.fix}`),
    ] },
  ];
}

export const reportText = (sections: ReportSection[]) =>
  sections.map((s) => `${s.title}\n${s.lines.map((l) => `- ${l}`).join('\n')}`).join('\n\n');

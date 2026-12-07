import { FINDINGS, HEURISTICS, KALBACH, SCOPE_LABEL, SEVERITY_LABEL, WCAG } from '@/data/usability';
import { priorityOf } from '@/domain/usability';
import { Table } from './DataTable';

/** Metode inspeksi (tanpa peserta): evaluasi heuristik. Langkah Kalbach: persiapkan → jalankan → konsolidasi. */
export function UsabilityEval() {
  const rows = [...FINDINGS].sort((a, b) => priorityOf(b) - priorityOf(a) || a.id.localeCompare(b.id)).map((f) => [
    f.id, f.ref, <><b>{f.title}</b><br />{f.detail}</>,
    `${f.scope} · ${SCOPE_LABEL[f.scope]}`, `${f.severity} · ${SEVERITY_LABEL[f.severity]}`, <b key={f.id}>{priorityOf(f)}</b>, f.fix,
  ]);
  return (
    <>
      <div className="card">
        <h2>Cara evaluasi</h2>
        <p>Metode inspeksi tidak melibatkan pengguna. Tiga langkah (Kalbach, 2007): <b>persiapkan</b> (siapa yang me-review), <b>jalankan</b> (telusuri satu prinsip pada satu waktu), <b>konsolidasi</b> (gabungkan temuan). Di sini pengembang menelusuri TugasKu terhadap tiga set acuan di bawah, lalu mencatat temuan pada tabel Scope × Severity.</p>
      </div>
      <div className="card"><h2>Heuristik Nielsen (10)</h2>
        <Table head={['#', 'Heuristik', 'Bukti pada TugasKu']} rows={HEURISTICS.map((h) => [h.no, h.name, h.evidence])} /></div>
      <details className="card"><summary>Heuristik web Kalbach (10)</summary>
        <Table head={['Heuristik', 'Bukti pada TugasKu']} rows={KALBACH.map((h) => [h.name, h.evidence])} /></details>
      <details className="card"><summary>WCAG: empat prinsip aksesibilitas</summary>
        <Table head={['Prinsip', 'Bukti pada TugasKu']} rows={WCAG.map((h) => [h.name, h.evidence])} /></details>
      <div className="card"><h2>Temuan (urut prioritas)</h2>
        <p className="hint">Scope: 1 = satu elemen, 2 = beberapa layar atau kondisi tertentu, 3 = menyeluruh. Severity: 1 = kosmetik, 2 = minor, 3 = mayor, 4 = katastrofik. Prioritas = Scope × Severity.</p>
        <Table head={['ID', 'Acuan', 'Temuan', 'Scope', 'Severity', 'Prioritas', 'Rekomendasi']} rows={rows} /></div>
    </>
  );
}

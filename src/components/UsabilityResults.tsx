'use client';
import { useState } from 'react';
import { getContainer } from '@/application/container';
import { reportText, buildReport } from '@/application/usabilityReport';
import { RATING_LABEL, TASKS } from '@/data/usability';
import { RATING_KEYS, Session, overallSuccessPct, ratingAverages, taskStats } from '@/domain/usability';
import { Table } from './DataTable';
import { Icon } from './Icon';
import { Modal } from './Modal';

const fmtDate = (iso: string) => new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));

export function UsabilityResults({ sessions, onClear }: { sessions: Session[]; onClear: () => void }) {
  const [ask, setAsk] = useState(false);
  const stats = taskStats(TASKS, sessions);
  const avg = ratingAverages(sessions);
  const sections = buildReport(TASKS, sessions);
  const mean = RATING_KEYS.reduce((a, k) => a + avg[k], 0) / RATING_KEYS.length;
  const bus = getContainer().bus;

  const copy = async () => {
    try { await navigator.clipboard.writeText(reportText(sections)); bus.publish({ key: 'copied', undoable: false }); }
    catch { bus.publish({ key: 'copyFail', undoable: false }); }
  };

  return (
    <>
      {sessions.length === 0 ? (
        <div className="empty"><span className="logo"><Icon n="flask" size={26} /></span><p>Belum ada sesi uji. Buka tab “Sesi uji” untuk menambah data. Rekomendasi di bawah sementara berasal dari evaluasi heuristik.</p></div>
      ) : (
        <>
          <div className="grid">
            <div className="card"><p className="hint">Peserta</p><p className="big-n">{sessions.length}</p></div>
            <div className="card"><p className="hint">Keberhasilan tugas</p><p className="big-n">{overallSuccessPct(stats)}%</p></div>
            <div className="card"><p className="hint">Tugas memenuhi target</p><p className="big-n">{stats.filter((s) => s.pass).length} / {TASKS.length}</p></div>
            <div className="card"><p className="hint">Rata-rata sikap (1–5)</p><p className="big-n">{mean.toFixed(1)}</p></div>
          </div>
          <div className="card"><h2>Efektivitas per tugas</h2>
            <Table head={['Tugas', 'Target (dtk)', 'Rata-rata (dtk)', 'Berhasil', 'Kesalahan', 'Hasil']}
              rows={stats.map((s) => [s.task.title, s.task.targetSec, s.avgSec.toFixed(1), `${s.successPct}%`, s.errors, s.pass ? '✓ Memenuhi' : '✗ Belum'])} /></div>
          <div className="card"><h2>Sikap pengguna</h2>
            {RATING_KEYS.map((k) => (
              <div key={k}>
                <div className="hint">{RATING_LABEL[k].name}: {avg[k].toFixed(1)} / 5</div>
                <div className="bar-o" role="img" aria-label={`${RATING_LABEL[k].name} ${avg[k].toFixed(1)} dari 5`}><div className="bar-i" style={{ width: `${(avg[k] / 5) * 100}%` }} /></div>
              </div>
            ))}</div>
          <div className="card"><h2>Peserta</h2>
            <Table head={['Peserta', 'Pengalaman', 'Total waktu (dtk)', 'Kesalahan', 'Waktu sesi']}
              rows={sessions.map((s) => [s.alias, s.experience, s.results.reduce((a, r) => a + r.sec, 0).toFixed(1), s.results.reduce((a, r) => a + r.errors, 0), fmtDate(s.at)])} /></div>
        </>
      )}

      <div className="card rep"><h2>Laporan uji kegunaan</h2>
        {sections.map((s) => (
          <section key={s.title}><h3>{s.title}</h3><ul>{s.lines.map((l, i) => <li key={i}>{l}</li>)}</ul></section>
        ))}
        <div className="dact">
          {sessions.length > 0 && <button onClick={() => setAsk(true)}><Icon n="trash" size={16} />Hapus data uji</button>}
          <button className="pri" onClick={copy}><Icon n="doc" size={16} />Salin laporan</button>
        </div>
      </div>

      <Modal open={ask} onClose={() => setAsk(false)} title="Hapus semua data uji?" icon="warn">
        <p>Seluruh sesi uji yang tersimpan di perangkat ini akan dihapus dan tidak dapat diurungkan.</p>
        <div className="dact"><button autoFocus onClick={() => setAsk(false)}>{'Batal'}</button>
          <button className="pri" onClick={() => { onClear(); setAsk(false); }}>Hapus</button></div>
      </Modal>
    </>
  );
}

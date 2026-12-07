'use client';
import { useEffect, useRef, useState } from 'react';
import { getContainer } from '@/application/container';
import { RATING_LABEL, TASKS } from '@/data/usability';
import { newId } from '@/domain/task';
import { EXPERIENCES, Experience, RATING_KEYS, RatingKey, Session } from '@/domain/usability';
import { Icon } from './Icon';

interface Row { sec: string; success: boolean | null; errors: number }
const blank = (): Record<string, Row> => Object.fromEntries(TASKS.map((t) => [t.id, { sec: '', success: null, errors: 0 }]));
const blankRatings = (): Record<RatingKey, number> => ({ learn: 0, ease: 0, flex: 0, attitude: 0 });

/** Pengujian lab ringan: pengamat mencatat waktu (stopwatch), kesalahan, keberhasilan, lalu peserta mengisi kuesioner sikap. */
export function UsabilitySession({ onSave }: { onSave: (s: Session) => void }) {
  const [alias, setAlias] = useState('');
  const [exp, setExp] = useState<Experience>('baru');
  const [rows, setRows] = useState(blank);
  const [ratings, setRatings] = useState(blankRatings);
  const [note, setNote] = useState('');
  const [running, setRunning] = useState<string | null>(null);
  const [now, setNow] = useState(0);
  const t0 = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(performance.now()), 100);
    return () => clearInterval(id);
  }, [running]);

  const patch = (id: string, p: Partial<Row>) => setRows((r) => ({ ...r, [id]: { ...r[id], ...p } }));
  const start = (id: string) => { t0.current = performance.now(); setNow(t0.current); setRunning(id); };
  const stop = (id: string) => { patch(id, { sec: ((performance.now() - t0.current) / 1000).toFixed(1) }); setRunning(null); };

  const complete = TASKS.every((t) => Number(rows[t.id].sec) > 0 && rows[t.id].success !== null)
    && RATING_KEYS.every((k) => ratings[k] > 0);
  const valid = alias.trim().length >= 2 && complete && running === null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    onSave({
      id: newId(), alias: alias.trim(), experience: exp, note: note.trim(), at: new Date().toISOString(), ratings,
      results: TASKS.map((t) => ({ taskId: t.id, sec: Number(rows[t.id].sec), success: rows[t.id].success === true, errors: rows[t.id].errors })),
    });
    getContainer().bus.publish({ key: 'sessSaved', undoable: false });
    setAlias(''); setExp('baru'); setRows(blank()); setRatings(blankRatings()); setNote('');
  };

  return (
    <form noValidate onSubmit={submit}>
      <p className="hint">Untuk hasil yang sebanding, buka Pengaturan → Setel ulang data sebelum tiap sesi agar data awal sama. Pengamat menekan Mulai saat peserta memegang tugas, lalu Selesai saat peserta menyatakan selesai.</p>

      <fieldset className="grp"><legend>Profil peserta</legend>
        <label htmlFor="ua">Nama atau inisial peserta</label>
        <input id="ua" autoComplete="off" value={alias} onChange={(e) => setAlias(e.target.value)} />
        <div className="cap" id="ue">Pengalaman dengan aplikasi to-do</div>
        <div className="rg" role="radiogroup" aria-labelledby="ue">
          {EXPERIENCES.map((x) => (
            <label key={x}><input type="radio" name="exp" checked={exp === x} onChange={() => setExp(x)} />{x[0].toUpperCase() + x.slice(1)}</label>
          ))}
        </div>
      </fieldset>

      {TASKS.map((t, i) => {
        const r = rows[t.id]; const live = running === t.id;
        return (
          <fieldset className="grp" key={t.id}><legend>Tugas {i + 1}: {t.title}</legend>
            <div className="tgrid">
              <div>
                <p>{t.scenario}</p>
                <p className="hint">Target: ≤ {t.targetSec} detik</p>
                <div className="timer" aria-live="off">{live ? ((now - t0.current) / 1000).toFixed(1) : r.sec || '0.0'} dtk</div>
                {live
                  ? <button type="button" className="pri" onClick={() => stop(t.id)}><Icon n="done" size={16} />Selesai</button>
                  : <button type="button" disabled={running !== null} onClick={() => start(t.id)}><Icon n="prog" size={16} />{r.sec ? 'Ulangi' : 'Mulai'}</button>}
              </div>
              <div>
                <label htmlFor={`s${t.id}`}>Waktu (detik, dapat diubah)</label>
                <input id={`s${t.id}`} type="number" min={0} step={0.1} value={r.sec} onChange={(e) => patch(t.id, { sec: e.target.value })} />
                <div className="cap" id={`k${t.id}`}>Hasil</div>
                <div className="rg" role="radiogroup" aria-labelledby={`k${t.id}`}>
                  <label><input type="radio" name={`r${t.id}`} checked={r.success === true} onChange={() => patch(t.id, { success: true })} />Berhasil</label>
                  <label><input type="radio" name={`r${t.id}`} checked={r.success === false} onChange={() => patch(t.id, { success: false })} />Gagal</label>
                </div>
                <label htmlFor={`e${t.id}`}>Jumlah kesalahan</label>
                <input id={`e${t.id}`} type="number" min={0} step={1} value={r.errors} onChange={(e) => patch(t.id, { errors: Math.max(0, Math.floor(Number(e.target.value) || 0)) })} />
              </div>
            </div>
          </fieldset>
        );
      })}

      <fieldset className="grp"><legend>Kuesioner sikap (1 = sangat tidak setuju, 5 = sangat setuju)</legend>
        {RATING_KEYS.map((k) => (
          <div key={k}>
            <div className="cap" id={`q${k}`}>{RATING_LABEL[k].question}</div>
            <div className="rg" role="radiogroup" aria-labelledby={`q${k}`}>
              {[1, 2, 3, 4, 5].map((v) => (
                <label key={v}><input type="radio" name={`q${k}`} checked={ratings[k] === v} onChange={() => setRatings((o) => ({ ...o, [k]: v }))} />{v}</label>
              ))}
            </div>
          </div>
        ))}
      </fieldset>

      <label htmlFor="un">Kutipan atau catatan pengamat (opsional)</label>
      <textarea id="un" value={note} onChange={(e) => setNote(e.target.value)} />
      {!valid && <p className="hint">Tombol Simpan aktif setelah nama diisi (min. 2 huruf), semua tugas punya waktu dan hasil, dan semua pertanyaan sikap dijawab.</p>}
      <div className="dact"><button className="pri" disabled={!valid}><Icon n="plus" size={16} />Simpan sesi</button></div>
    </form>
  );
}

/** Step 14 – Usability Testing: model dan aturan hitung (murni, tanpa UI/penyimpanan). */
export type Experience = 'baru' | 'pernah' | 'mahir';
export const EXPERIENCES: Experience[] = ['baru', 'pernah', 'mahir'];

/** Empat pertanyaan kunci: learnability, throughput (kemudahan pakai), fleksibilitas, sikap. */
export type RatingKey = 'learn' | 'ease' | 'flex' | 'attitude';
export const RATING_KEYS: RatingKey[] = ['learn', 'ease', 'flex', 'attitude'];

export interface TaskDef { id: string; title: string; scenario: string; targetSec: number }
export interface TaskResult { taskId: string; sec: number; success: boolean; errors: number }
export interface Session {
  id: string; alias: string; experience: Experience; results: TaskResult[];
  ratings: Record<RatingKey, number>; note: string; at: string;
}

/** Scope = seberapa luas masalahnya; Severity = seberapa kritis. */
export type Scope = 1 | 2 | 3;
export type Severity = 1 | 2 | 3 | 4;
export interface Finding {
  id: string; ref: string; title: string; detail: string; scope: Scope; severity: Severity; fix: string; file: string;
}
export const priorityOf = (f: Pick<Finding, 'scope' | 'severity'>) => f.scope * f.severity;

/** Tugas dianggap memenuhi target jika rata-rata waktu <= target DAN minimal 80% peserta berhasil. */
export const PASS_RATE = 0.8;

const num = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
const isResult = (x: unknown): x is TaskResult => {
  const r = x as TaskResult;
  return !!r && typeof r === 'object' && typeof r.taskId === 'string' && num(r.sec) && r.sec >= 0
    && typeof r.success === 'boolean' && num(r.errors) && r.errors >= 0;
};
/** Penjaga tipe untuk data dari localStorage (bisa rusak/diubah manual). */
export const isSession = (x: unknown): x is Session => {
  const s = x as Session;
  return !!s && typeof s === 'object' && typeof s.id === 'string' && typeof s.alias === 'string'
    && EXPERIENCES.includes(s.experience) && Array.isArray(s.results) && s.results.every(isResult)
    && !!s.ratings && typeof s.ratings === 'object'
    && RATING_KEYS.every((k) => num(s.ratings[k]) && s.ratings[k] >= 1 && s.ratings[k] <= 5)
    && typeof s.note === 'string' && typeof s.at === 'string';
};

export interface TaskStat { task: TaskDef; n: number; ok: number; avgSec: number; successPct: number; errors: number; pass: boolean }
export function taskStats(tasks: TaskDef[], sessions: Session[]): TaskStat[] {
  return tasks.map((task) => {
    const rs = sessions.map((s) => s.results.find((r) => r.taskId === task.id)).filter((r): r is TaskResult => !!r);
    const n = rs.length;
    const ok = rs.filter((r) => r.success).length;
    const avgSec = n ? rs.reduce((a, r) => a + r.sec, 0) / n : 0;
    return {
      task, n, ok, avgSec, successPct: n ? Math.round((ok / n) * 100) : 0,
      errors: rs.reduce((a, r) => a + r.errors, 0),
      pass: n > 0 && avgSec <= task.targetSec && ok / n >= PASS_RATE,
    };
  });
}

export function ratingAverages(sessions: Session[]): Record<RatingKey, number> {
  const n = sessions.length;
  return Object.fromEntries(
    RATING_KEYS.map((k) => [k, n ? sessions.reduce((a, s) => a + s.ratings[k], 0) / n : 0]),
  ) as Record<RatingKey, number>;
}

export const overallSuccessPct = (stats: TaskStat[]) => {
  const total = stats.reduce((a, s) => a + s.n, 0);
  const ok = stats.reduce((a, s) => a + s.ok, 0);
  return total ? Math.round((ok / total) * 100) : 0;
};

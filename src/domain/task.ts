export type Status = 1 | 2 | 3; // 1 Belum, 2 Dikerjakan, 3 Selesai
export type Priority = 1 | 2 | 3;
export interface Task { id: string; title: string; due: string; priority: Priority; status: Status }
export interface TaskInput { title: string; due: string; priority: Priority }

export const nextStatus = (s: Status): Status => ((s % 3) + 1) as Status;
export const isLate = (t: Task, today: string) => t.due < today && t.status !== 3;

/** crypto.randomUUID hanya ada di konteks aman (HTTPS/localhost); akses lewat http://IP-LAN akan melempar galat. */
export const newId = () =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

/** Factory Pattern: satu-satunya tempat Task dibuat. */
export class TaskFactory {
  static create(i: TaskInput, status: Status = 1): Task {
    return { id: newId(), title: i.title.trim(), due: i.due, priority: i.priority, status };
  }
}

/** Penjaga tipe untuk data dari penyimpanan luar (localStorage bisa rusak/diubah manual). */
export const isTask = (x: unknown): x is Task => {
  const t = x as Task;
  return !!t && typeof t === 'object' && typeof t.id === 'string' && typeof t.title === 'string'
    && typeof t.due === 'string' && [1, 2, 3].includes(t.priority) && [1, 2, 3].includes(t.status);
};

export type ValidationErrors = Partial<Record<'title' | 'due', 'e_name' | 'e_due'>>;
export function validate(i: Pick<TaskInput, 'title' | 'due'>): ValidationErrors {
  const e: ValidationErrors = {};
  if (i.title.trim().length < 3) e.title = 'e_name';
  if (!i.due) e.due = 'e_due';
  return e;
}

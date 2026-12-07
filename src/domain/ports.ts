import { Task } from './task';
import { Session } from './usability';
/** ISP: antarmuka kecil; DIP: service hanya bergantung pada abstraksi ini. */
export interface TaskReader { all(): Task[] | null }
export interface TaskWriter { replace(tasks: Task[]): void }
export type TaskRepository = TaskReader & TaskWriter;

/** Penyimpanan sesi uji kegunaan (Step 14). Sengaja terpisah dari TaskRepository (ISP). */
export interface SessionRepository { all(): Session[]; replace(sessions: Session[]): void }

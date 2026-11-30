import { TaskRepository } from '@/domain/ports';
import { Task, isTask } from '@/domain/task';

/** Repository Pattern. LSP: kedua repository dapat saling menggantikan. */
export class LocalStorageTaskRepository implements TaskRepository {
  constructor(
    private key = 'tugasku:tasks',
    private storage: Storage | undefined = typeof window !== 'undefined' ? window.localStorage : undefined,
  ) {}
  all(): Task[] | null {
    try {
      const raw = this.storage?.getItem(this.key);
      const data: unknown = raw ? JSON.parse(raw) : null;
      return Array.isArray(data) ? data.filter(isTask) : null; // data rusak → pakai data awal, bukan crash
    } catch { return null; }
  }
  replace(tasks: Task[]): void {
    try { this.storage?.setItem(this.key, JSON.stringify(tasks)); } catch { /* penyimpanan penuh/diblokir */ }
  }
}

export class MemoryTaskRepository implements TaskRepository {
  private data: Task[] | null = null;
  all() { return this.data; }
  replace(tasks: Task[]) { this.data = tasks; }
}

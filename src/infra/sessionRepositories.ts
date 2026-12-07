import { SessionRepository } from '@/domain/ports';
import { Session, isSession } from '@/domain/usability';

export class LocalStorageSessionRepository implements SessionRepository {
  constructor(
    private key = 'tugasku:usability',
    private storage: Storage | undefined = typeof window !== 'undefined' ? window.localStorage : undefined,
  ) {}
  all(): Session[] {
    try {
      const raw = this.storage?.getItem(this.key);
      const data: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data.filter(isSession) : [];
    } catch { return []; }
  }
  replace(sessions: Session[]): void {
    try { this.storage?.setItem(this.key, JSON.stringify(sessions)); } catch { /* penyimpanan penuh/diblokir */ }
  }
}

export class MemorySessionRepository implements SessionRepository {
  private data: Session[] = [];
  all() { return this.data; }
  replace(sessions: Session[]) { this.data = sessions; }
}

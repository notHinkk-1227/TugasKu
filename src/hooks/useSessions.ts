'use client';
import { useCallback, useEffect, useState } from 'react';
import { getContainer } from '@/application/container';
import { Session } from '@/domain/usability';

/** Sesi uji dimuat di klien (localStorage tidak ada di server). Repository menjadi sumber kebenaran. */
export function useSessions() {
  const { sessions: repo } = getContainer();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => { setSessions(repo.all()); setReady(true); }, [repo]);

  const add = useCallback((s: Session) => { const next = [...repo.all(), s]; repo.replace(next); setSessions(next); }, [repo]);
  const clear = useCallback(() => { repo.replace([]); setSessions([]); }, [repo]);
  return { sessions, ready, add, clear };
}

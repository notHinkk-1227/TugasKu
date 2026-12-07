'use client';
import { useState } from 'react';
import { Icon } from '@/components/Icon';
import { useApp } from '@/components/Providers';
import { UsabilityEval } from '@/components/UsabilityEval';
import { UsabilityResults } from '@/components/UsabilityResults';
import { UsabilitySession } from '@/components/UsabilitySession';
import { useSessions } from '@/hooks/useSessions';

type View = 'eval' | 'session' | 'result';

/** Step 14. Tiga tab menjaga tiap layar tetap ringkas (Step 13): inspeksi, pengujian lab, hasil + laporan. */
export default function Uji() {
  const { t } = useApp();
  const { sessions, add, clear } = useSessions();
  const [view, setView] = useState<View>('eval');
  const tabs: [View, string, string][] = [
    ['eval', 'list', 'Evaluasi heuristik'], ['session', 'flask', 'Sesi uji'], ['result', 'chart', `Hasil & laporan (${sessions.length})`],
  ];
  return (
    <>
      <h1>{t('navU')}</h1>
      <div className="seg" role="group" aria-label="Tampilan uji kegunaan">
        {tabs.map(([v, icon, label]) => (
          <button key={v} aria-pressed={view === v} onClick={() => setView(v)}><Icon n={icon} size={16} />{label}</button>
        ))}
      </div>
      {view === 'eval' && <UsabilityEval />}
      {view === 'session' && <UsabilitySession onSave={(s) => { add(s); setView('result'); }} />}
      {view === 'result' && <UsabilityResults sessions={sessions} onClear={clear} />}
    </>
  );
}

'use client';
import { useState } from 'react';
import { DEFAULTS, Settings, useApp } from '@/components/Providers';
import { Modal } from '@/components/Modal';
import { Icon } from '@/components/Icon';
import { useTasks } from '@/hooks/useTasks';
import { Key } from '@/i18n/dictionary';
import { THEMES } from '@/lib/themes';

export default function Pengaturan() {
  const { t, s, setS } = useApp();
  const { service } = useTasks();
  const [ask, setAsk] = useState(false);
  const opts = (xs: [string, Key][]) => xs.map(([v, k]) => <option key={v} value={v}>{t(k)}</option>);
  return (
    <>
      <h1>{t('navP')}</h1>
      <fieldset className="grp"><legend>{t('gGen')}</legend><div className="gi">
        <div><label htmlFor="a">{t('lang')}</label>
          <select id="a" value={s.lang} onChange={(e) => setS({ lang: e.target.value as Settings['lang'] })}><option value="id">Bahasa Indonesia</option><option value="en">English</option></select></div>
        <div><label htmlFor="d">{t('mode')}</label>
          <select id="d" value={s.mode} onChange={(e) => setS({ mode: e.target.value as Settings['mode'] })}>{opts([['novice', 'novice'], ['expert', 'expert']])}</select></div>
      </div></fieldset>
      <fieldset className="grp"><legend>{t('gLook')}</legend><div className="gi">
        <div className="full"><div className="cap" id="thl">{t('theme')}</div>
          <div className="themes" role="radiogroup" aria-labelledby="thl">
            {THEMES.map((th) => (
              <label className="tcard" key={th.value}>
                <input type="radio" name="theme" checked={s.theme === th.value} onChange={() => setS({ theme: th.value })} />
                <span className="sw" aria-hidden="true">{th.sw.map((c, i) => <i key={i} style={{ background: c }} />)}</span>
                <span>{t(th.key)}</span>
              </label>
            ))}
          </div></div>
        <div><label htmlFor="c">{t('fs')}: {s.fs}%</label>
          <input id="c" type="range" min={85} max={150} step={5} value={s.fs} onChange={(e) => setS({ fs: Number(e.target.value) })} /></div>
      </div></fieldset>
      <fieldset className="grp"><legend>{t('gNotif')}</legend>
        <label className="rg"><input type="checkbox" checked={s.sound} onChange={(e) => setS({ sound: e.target.checked })} />{t('sound')}</label>
        <div className="gi">
          <div><label htmlFor="v">{t('volume')}: {s.volume}%</label>
            <input id="v" type="range" min={5} max={100} value={s.volume} onChange={(e) => setS({ volume: Number(e.target.value) })} /></div>
          <div><label htmlFor="e">{t('tdur')}</label>
            <input id="e" type="number" min={0} max={60} value={s.toastSec} onChange={(e) => setS({ toastSec: Math.max(0, Number(e.target.value)) })} /></div>
        </div>
      </fieldset>
      <fieldset className="grp"><legend>{t('gTest')}</legend>
        <label htmlFor="cb">{t('cb')}</label>
        <select id="cb" value={s.cb} onChange={(e) => setS({ cb: e.target.value as Settings['cb'] })}>
          {opts([['none', 'cbnone'], ['protanopia', 'cbpro'], ['deuteranopia', 'cbdeu'], ['tritanopia', 'cbtri']])}
        </select>
        <p className="hint">{t('cbnote')}</p>
        <label className="rg"><input type="checkbox" checked={s.bw} onChange={(e) => setS({ bw: e.target.checked })} />{t('bw')}</label>
      </fieldset>
      <h2>{t('gData')}</h2>
      <button onClick={() => setAsk(true)}><Icon n="reset" />{t('reset')}</button>
      <Modal open={ask} onClose={() => setAsk(false)} title={t('resetq')} icon="warn">
        <div className="dact"><button autoFocus onClick={() => setAsk(false)}>{t('cancel')}</button>
          <button className="pri" onClick={() => { service.reset(); setS(DEFAULTS); setAsk(false); }}>{t('resetb')}</button></div>
      </Modal>
    </>
  );
}

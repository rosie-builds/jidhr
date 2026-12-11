'use client';

import { useEffect, useRef, useState } from 'react';
import { GRADES } from '@/lib/content';
import { pick } from '@/lib/dict';
import { T } from '@/lib/dict';
import { Cross, Check } from './Icons';

function makeRef() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 5; i += 1) s += abc[Math.floor(Math.random() * abc.length)];
  return `JDR-${s}`;
}

export default function SignupDialog({ lang, onClose, open }) {
  const [sent, setSent] = useState(false);
  const [ref, setRef] = useState('');
  const firstField = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => firstField.current && firstField.current.focus(), 60);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    setRef(makeRef());
    setSent(true);
  };

  return (
    <div className="scrim" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="signup-title">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
          <div>
            <h3 id="signup-title">{sent ? pick(T.signup.doneTitle, lang) : pick(T.signup.title, lang)}</h3>
            <p className="small">{sent ? pick(T.signup.doneBody, lang) : pick(T.signup.sub, lang)}</p>
          </div>
          <button type="button" onClick={onClose} aria-label={pick(T.common.close, lang)} className="btn btn--ghost btn--sm" style={{ padding: '8px 10px' }}>
            <Cross size={15} />
          </button>
        </div>

        {sent ? (
          <>
            <div className="receipt">
              <span className="small muted">{pick(T.signup.ref, lang)}</span>
              <b>{ref}</b>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              <a className="btn btn--primary" href={`/${lang}/grades/`} onClick={onClose}>
                {pick(T.signup.browse, lang)}
              </a>
              <button type="button" className="btn btn--ghost" onClick={() => setSent(false)}>
                {pick(T.common.retry, lang)}
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={submit}>
            <div className="field">
              <label htmlFor="su-name">{pick(T.signup.name, lang)}</label>
              <input id="su-name" ref={firstField} required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="su-phone">{pick(T.signup.phone, lang)}</label>
              <input id="su-phone" required inputMode="tel" autoComplete="tel" placeholder="01xxxxxxxxx" dir="ltr" />
            </div>
            <div className="field">
              <label htmlFor="su-grade">{pick(T.signup.grade, lang)}</label>
              <select id="su-grade" defaultValue="g3">
                {GRADES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {pick(g.short, lang)}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn--primary btn--block" style={{ marginTop: 20 }}>
              <Check size={15} />
              {pick(T.signup.submit, lang)}
            </button>
            <p className="small muted" style={{ marginTop: 12 }}>
              {pick(T.common.demoNotice, lang)}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

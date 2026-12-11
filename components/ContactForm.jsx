'use client';

import { useState } from 'react';
import { GRADES } from '@/lib/content';
import { pick, T } from '@/lib/dict';
import { Check, Mail } from './Icons';

function ref() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 4; i += 1) s += abc[Math.floor(Math.random() * abc.length)];
  return `MSG-${s}`;
}

export default function ContactForm({ lang }) {
  const [state, setState] = useState('idle');
  const [code, setCode] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setCode(ref());
    setState('sent');
  };

  if (state === 'sent') {
    return (
      <div className="notice" style={{ padding: 26 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
          <Check size={18} />
          <h3 className="h3">{pick(T.contact.sentTitle, lang)}</h3>
        </div>
        <p className="small">{pick(T.contact.sentBody, lang)}</p>
        <div className="receipt" style={{ textAlign: 'start' }}>
          <span className="small muted">{pick(T.contact.reference, lang)}</span>
          <b style={{ textAlign: 'start' }}>{code}</b>
        </div>
        <button type="button" className="btn btn--ghost btn--sm" style={{ marginTop: 16 }} onClick={() => setState('idle')}>
          {pick(T.contact.again, lang)}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="notice" style={{ padding: 26 }}>
      <div className="field" style={{ marginTop: 0 }}>
        <label htmlFor="c-name">{pick(T.contact.name, lang)}</label>
        <input id="c-name" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="c-phone">{pick(T.contact.phone, lang)}</label>
        <input id="c-phone" required dir="ltr" inputMode="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="c-email">{pick(T.contact.email, lang)}</label>
        <input id="c-email" type="email" dir="ltr" autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="c-grade">{pick(T.contact.grade, lang)}</label>
        <select id="c-grade" defaultValue="g3">
          {GRADES.map((g) => (
            <option key={g.id} value={g.id}>
              {pick(g.short, lang)}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="c-topic">{pick(T.contact.topic, lang)}</label>
        <select id="c-topic" defaultValue="0">
          {T.contact.topics.map((t, i) => (
            <option key={i} value={String(i)}>
              {pick(t, lang)}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="c-msg">{pick(T.contact.message, lang)}</label>
        <textarea id="c-msg" rows={5} required />
      </div>
      <button type="submit" className="btn btn--primary btn--block" style={{ marginTop: 18 }}>
        <Mail size={15} />
        {pick(T.contact.send, lang)}
      </button>
      <p className="small muted" style={{ marginTop: 12 }}>
        {pick(T.common.demoNotice, lang)}
      </p>
    </form>
  );
}

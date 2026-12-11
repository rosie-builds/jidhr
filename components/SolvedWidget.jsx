'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HOME_EXAMPLES } from '@/lib/practice';
import { pick, T } from '@/lib/dict';
import { Arrow, Play } from './Icons';

export default function SolvedWidget({ lang }) {
  const [tab, setTab] = useState(0);
  const [shown, setShown] = useState(1);
  const ex = HOME_EXAMPLES[tab];
  const total = ex.steps.length;

  const choose = (i) => {
    setTab(i);
    setShown(1);
  };

  return (
    <div className="widget">
      <div className="widget__tabs" role="tablist" aria-label={pick(T.home.widgetTitle, lang)}>
        {HOME_EXAMPLES.map((item, i) => (
          <button
            key={item.chapter}
            type="button"
            role="tab"
            aria-selected={i === tab}
            className="widget__tab"
            onClick={() => choose(i)}
          >
            {pick(item.label, lang)}
          </button>
        ))}
      </div>

      <div className="widget__body">
        <div className="widget__q">
          <span className="eq">{ex.q}</span>
        </div>

        <div className="steps">
          {ex.steps.slice(0, shown).map((s, i) => (
            <div key={`${tab}-${i}`} className={`step${i === total - 1 && shown === total ? ' step--final' : ''}`}>
              <span className="step__n">{i + 1}</span>
              <div>
                <p>{pick(s.text, lang)}</p>
                {s.expr ? <span className="eq">{s.expr}</span> : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="widget__foot">
        <span className="small muted">
          {pick(T.home.step, lang)} <b className="num">{shown}</b> {pick(T.common.of, lang)}{' '}
          <b className="num">{total}</b>
        </span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {shown < total ? (
            <>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => setShown((n) => n + 1)}>
                <Play size={13} />
                {pick(T.home.revealNext, lang)}
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setShown(total)}>
                {pick(T.home.revealAll, lang)}
              </button>
            </>
          ) : (
            <>
              <Link href={`/${lang}/chapter/${ex.chapter}/`} className="btn btn--primary btn--sm">
                {pick(T.cta.chapter, lang)}
                <Arrow size={14} />
              </Link>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setShown(1)}>
                {pick(T.home.reset, lang)}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

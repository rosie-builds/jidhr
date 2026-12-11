'use client';

import { useEffect, useState } from 'react';
import { pick, T } from '@/lib/dict';
import { Check, Play } from './Icons';
import useProgress from '@/lib/useProgress';

export default function LessonSteps({ lang, chapterSlug, lessonSlug, example }) {
  const [shown, setShown] = useState(1);
  const { state, ready, setLesson } = useProgress();
  const done = !!state.lessons[`${chapterSlug}/${lessonSlug}`];
  const total = example.steps.length;

  useEffect(() => {
    setShown(1);
  }, [lessonSlug]);

  return (
    <div className="widget" style={{ boxShadow: 'none' }}>
      <div className="widget__body">
        <div className="widget__q">
          <span className="eq">{example.q}</span>
        </div>
        <div className="steps">
          {example.steps.slice(0, shown).map((s, i) => (
            <div key={i} className={`step${i === total - 1 && shown === total ? ' step--final' : ''}`}>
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
            <button type="button" className="btn btn--primary btn--sm" onClick={() => setShown((n) => n + 1)}>
              <Play size={13} />
              {pick(T.home.revealNext, lang)}
            </button>
          ) : null}
          <button
            type="button"
            className={done ? 'btn btn--ghost btn--sm' : 'btn btn--saffron btn--sm'}
            aria-pressed={done}
            disabled={!ready}
            onClick={() => setLesson(chapterSlug, lessonSlug, !done)}
          >
            <Check size={14} />
            {done ? pick(T.common.markedDone, lang) : pick(T.common.markDone, lang)}
          </button>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { pick, T } from '@/lib/dict';
import { Check, Cross, Arrow } from './Icons';
import useProgress from '@/lib/useProgress';

const LETTERS = { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] };

export default function Practice({ lang, chapters, initialSlug, questions }) {
  const [slug, setSlug] = useState(initialSlug || (chapters[0] && chapters[0].slug));
  const [answers, setAnswers] = useState({});
  const { state, ready, saveScore } = useProgress();

  useEffect(() => {
    setAnswers({});
  }, [slug]);

  // Deep link: /practice/?chapter=<slug> — read on the client so the page stays static.
  useEffect(() => {
    try {
      const wanted = new URLSearchParams(window.location.search).get('chapter');
      if (wanted && chapters.some((c) => c.slug === wanted)) setSlug(wanted);
    } catch (e) {
      /* ignore */
    }
  }, [chapters]);

  const list = questions[slug] || [];
  const answered = Object.keys(answers).length;
  const correct = useMemo(
    () => list.reduce((n, q, i) => (answers[i] === q.a ? n + 1 : n), 0),
    [answers, list]
  );
  const finished = answered === list.length && list.length > 0;
  const best = state.scores[slug];

  const answer = (qi, oi) => {
    if (answers[qi] !== undefined) return;
    const next = { ...answers, [qi]: oi };
    setAnswers(next);
    if (Object.keys(next).length === list.length) {
      const right = list.reduce((n, q, i) => (next[i] === q.a ? n + 1 : n), 0);
      saveScore(slug, right, list.length);
    }
  };

  const letters = LETTERS[lang] || LETTERS.en;
  const current = chapters.find((c) => c.slug === slug);

  return (
    <div className="practice">
      <div>
        <div className="row-flex" style={{ justifyContent: 'space-between', marginBottom: 18 }}>
          <div className="field" style={{ margin: 0, minWidth: 240, flex: '1 1 260px' }}>
            <label htmlFor="practice-chapter">{pick(T.practice.pick, lang)}</label>
            <select id="practice-chapter" value={slug} onChange={(e) => setSlug(e.target.value)}>
              {chapters.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {pick(c.title, lang)}
                </option>
              ))}
            </select>
          </div>
          {ready && best ? (
            <p className="small muted">
              {pick(T.practice.best, lang)}: <b className="num">{best.correct}/{best.total}</b>
            </p>
          ) : null}
        </div>

        {finished ? (
          <div className="q" style={{ borderColor: 'var(--forest)', background: 'rgba(224,160,32,0.07)' }}>
            <div className="q__head">
              <span className="q__n">{pick(T.practice.resultTitle, lang)}</span>
            </div>
            <p className="q__prompt">
              <span className="num" style={{ fontSize: '2.2rem', display: 'block', lineHeight: 1 }}>
                {correct}/{list.length}
              </span>
              <span className="small muted">{pick(T.practice.resultLine, lang)}</span>
            </p>
            <div className="row-flex" style={{ marginTop: 16 }}>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => setAnswers({})}>
                {pick(T.common.retry, lang)}
              </button>
              <Link href={`/${lang}/chapter/${slug}/`} className="btn btn--ghost btn--sm">
                {pick(T.cta.chapter, lang)}
              </Link>
              <Link href={`/${lang}/practice/`} className="link-arrow small" style={{ marginInlineStart: 'auto' }}>
                {pick(T.practice.nextChapter, lang)}
                <Arrow size={13} />
              </Link>
            </div>
          </div>
        ) : null}

        {list.map((q, qi) => {
          const chosen = answers[qi];
          const isAnswered = chosen !== undefined;
          return (
            <div className="q" key={`${slug}-${qi}`}>
              <div className="q__head">
                <span className="q__n">
                  {pick(T.common.question, lang)} <span className="num">{qi + 1}</span>
                </span>
                {isAnswered ? (
                  <span className={`tag ${chosen === q.a ? 'tag--free' : ''}`} style={chosen !== q.a ? { borderColor: 'rgba(166,59,43,.4)', color: 'var(--bad)' } : undefined}>
                    {chosen === q.a ? <Check size={12} /> : <Cross size={12} />}
                    {chosen === q.a ? pick(T.common.correct, lang) : pick(T.common.wrong, lang)}
                  </span>
                ) : null}
              </div>

              <p className="q__prompt">{q.q}</p>

              <div className="opts opts--2">
                {q.options.map((opt, oi) => {
                  let dataState;
                  if (isAnswered) {
                    if (oi === q.a) dataState = 'right';
                    else if (oi === chosen) dataState = 'wrong';
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      className="opt"
                      data-state={dataState}
                      data-locked={isAnswered ? 'true' : 'false'}
                      aria-disabled={isAnswered}
                      onClick={() => answer(qi, oi)}
                    >
                      <span className="opt__key">{letters[oi]}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered ? (
                <div className="solution">
                  <h4>{pick(T.common.solution, lang)}</h4>
                  <p>{q.sol}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <aside className="qbar" aria-label={pick(T.practice.title, lang)}>
        <div className="qbar__score">
          <b className="num">{correct}</b>
          <span>
            / {list.length} {pick(T.practice.resultLine, lang)}
          </span>
        </div>
        <div className="progress">
          <div className="progress__bar">
            <div
              className="progress__fill"
              style={{ width: `${list.length ? (answered / list.length) * 100 : 0}%` }}
            />
          </div>
          <div className="progress__label">
            <span>
              {answered} {pick(T.common.of, lang)} {list.length}
            </span>
            <span>{pick(T.common.progressSaved, lang)}</span>
          </div>
        </div>
        <div className="qdots">
          {list.map((q, qi) => (
            <span
              key={qi}
              className="qdot"
              data-state={
                answers[qi] === undefined ? undefined : answers[qi] === q.a ? 'right' : 'wrong'
              }
            >
              {qi + 1}
            </span>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--line)', paddingTop: 14 }}>
          <p className="small muted">{current ? pick(current.kicker, lang) : ''}</p>
          <Link href={`/${lang}/chapter/${slug}/`} className="link-arrow small" style={{ marginTop: 8 }}>
            {pick(T.chapter.formulas, lang)}
            <Arrow size={12} />
          </Link>
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setAnswers({})} disabled={!answered}>
          {pick(T.common.retry, lang)}
        </button>
      </aside>
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { GRADES, chaptersFor } from '@/lib/content';
import { pick, T } from '@/lib/dict';
import { Arrow, Book } from './Icons';

export default function GradeSelector({ lang, defaultGrade = 'g3' }) {
  const [grade, setGrade] = useState(defaultGrade);
  const g = GRADES.find((x) => x.id === grade) || GRADES[0];
  const [branch, setBranch] = useState(g.branches[0].id);

  const chapters = useMemo(() => chaptersFor(grade, branch), [grade, branch]);

  const chooseGrade = (id) => {
    const ng = GRADES.find((x) => x.id === id);
    setGrade(id);
    if (!ng.branches.some((b) => b.id === branch)) setBranch(ng.branches[0].id);
  };

  return (
    <div className="selector">
      <div className="selector__top" role="tablist" aria-label={pick(T.grades.title, lang)}>
        {GRADES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === grade}
            className="selector__grade"
            onClick={() => chooseGrade(item.id)}
          >
            <b>{pick(item.short, lang)}</b>
            <span className="selector__grade-sub">{pick(item.full, lang)}</span>
          </button>
        ))}
      </div>

      <div className="selector__body">
        <div className="selector__branches">
          {g.branches.map((b) => (
            <button
              key={b.id}
              type="button"
              className="branch-btn"
              aria-pressed={b.id === branch}
              onClick={() => setBranch(b.id)}
            >
              {pick(b, lang)}
              <span>{chaptersFor(grade, b.id).length}</span>
            </button>
          ))}
          <p className="small muted" style={{ marginTop: 6 }}>
            {pick(g.note, lang)}
          </p>
        </div>

        <div>
          <div className="selector__list">
            {chapters.length === 0 ? (
              <p className="small muted" style={{ paddingBlock: 12 }}>
                {pick(T.grades.noChapters, lang)}
              </p>
            ) : (
              chapters.map((c) => {
                const lessons = c.units.reduce((n, u) => n + u.lessons.length, 0);
                return (
                  <Link key={c.slug} href={`/${lang}/chapter/${c.slug}/`} className="selector__item">
                    <div>
                      <h4>{pick(c.title, lang)}</h4>
                      <small>
                        {lessons} {pick(T.common.lessons, lang)} · {pick(c.kicker, lang)}
                      </small>
                    </div>
                    <Arrow size={15} />
                  </Link>
                );
              })
            )}
          </div>
          <div style={{ marginTop: 16 }}>
            <Link href={`/${lang}/grades/`} className="link-arrow">
              <Book size={14} />
              {pick(T.cta.allGrades, lang)}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

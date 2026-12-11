'use client';

import Link from 'next/link';
import { pick, T } from '@/lib/dict';
import useProgress from '@/lib/useProgress';
import { Check } from './Icons';

export default function ChapterProgress({ lang, chapterSlug, lessons }) {
  const { state, ready } = useProgress();
  const done = lessons.filter((l) => state.lessons[`${chapterSlug}/${l.slug}`]).length;
  const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;

  return (
    <div className="progress">
      <div className="progress__bar">
        <div className="progress__fill" style={{ width: `${ready ? pct : 0}%` }} />
      </div>
      <div className="progress__label">
        <span className="row-flex" style={{ gap: 6 }}>
          {done === lessons.length && lessons.length > 0 ? <Check size={13} /> : null}
          {pick(T.chapter.progress, lang)}
        </span>
        <span className="num">
          {done} / {lessons.length}
        </span>
      </div>
      <Link href={`/${lang}/practice/`} className="small muted" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>
        {pick(T.common.progressSaved, lang)}
      </Link>
    </div>
  );
}

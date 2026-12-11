import Link from 'next/link';
import { asset, allLessons, topicLabel } from '@/lib/content';
import { pick, T } from '@/lib/dict';
import { Arrow, Clock } from './Icons';

export default function ChapterCard({ chapter, lang }) {
  const lessons = allLessons(chapter);
  const minutes = lessons.reduce((n, l) => n + l.duration, 0);
  return (
    <Link href={`/${lang}/chapter/${chapter.slug}/`} className="chap">
      <div className="chap__img">
        <img src={asset(chapter.cover)} alt="" width="640" height="400" loading="lazy" />
      </div>
      <div className="chap__body">
        <div className="chap__meta">
          <span className="tag tag--plum">{topicLabel(chapter.topic, lang)}</span>
          <span className="small muted">{pick(chapter.kicker, lang)}</span>
        </div>
        <h3>{pick(chapter.title, lang)}</h3>
        <p>{pick(chapter.summary, lang)}</p>
        <div className="chap__foot">
          <span className="row-flex" style={{ gap: 14 }}>
            <span className="row-flex" style={{ gap: 5 }}>
              {lessons.length} {pick(T.common.lessons, lang)}
            </span>
            <span className="row-flex" style={{ gap: 5 }}>
              <Clock size={13} />
              {minutes} {pick(T.common.minutes, lang)}
            </span>
          </span>
          <Arrow size={15} />
        </div>
      </div>
    </Link>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import LessonSteps from '@/components/LessonSteps';
import { Arrow, Clock, Check, Play } from '@/components/Icons';
import {
  CHAPTERS,
  allLessons,
  lessonBody,
  getChapter,
  nextLesson,
  prevLesson,
  topicLabel,
} from '@/lib/content';
import { pick, T } from '@/lib/dict';

export function generateStaticParams() {
  return CHAPTERS.flatMap((c) => allLessons(c).map((l) => ({ slug: c.slug, lesson: l.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug, lesson } = await params;
  const chapter = getChapter(slug);
  const found = chapter ? allLessons(chapter).find((l) => l.slug === lesson) : null;
  if (!chapter || !found) return {};
  return { title: `${pick(found, lang)} — ${pick(chapter.title, lang)}` };
}

export default async function LessonPage({ params }) {
  const { lang, slug, lesson } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();
  const item = allLessons(chapter).find((l) => l.slug === lesson);
  if (!item) notFound();
  const body = lessonBody(chapter.slug, item.slug);
  const prev = prevLesson(chapter, item.slug);
  const next = nextLesson(chapter, item.slug);

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="breadcrumb">
            <Link href={`/${lang}/`}>{pick(T.common.home, lang)}</Link>
            <span className="sep">/</span>
            <Link href={`/${lang}/grades/`}>{pick(T.nav.grades, lang)}</Link>
            <span className="sep">/</span>
            <Link href={`/${lang}/chapter/${chapter.slug}/`}>{pick(chapter.title, lang)}</Link>
            <span className="sep">/</span>
            <span>{pick(item, lang)}</span>
          </nav>

          <p className="eyebrow">
            {pick(T.lesson.inUnit, lang)}: {pick(item.unit, lang)}
          </p>
          <h1 className="h2" style={{ marginBlock: '14px 14px', maxWidth: '26ch' }}>
            {pick(item, lang)}
          </h1>

          <div className="row-flex" style={{ gap: 8 }}>
            <span className="tag tag--plum">{topicLabel(chapter.topic, lang)}</span>
            <span className="tag">
              <Clock size={12} /> {item.duration} {pick(T.common.minutes, lang)}
            </span>
            {item.free ? <span className="tag tag--free">{pick(T.common.freePreview, lang)}</span> : null}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            {body ? (
              <>
                <div className="row-flex" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
                  <p className="idx">
                    <b>01</b> {pick(T.lesson.goals, lang)}
                  </p>
                </div>
                <ul className="stack stack--sm" style={{ marginBottom: 34 }}>
                  {body.goals.map((g, i) => (
                    <li key={i} className="row-flex" style={{ gap: 10, alignItems: 'flex-start', color: 'var(--ink-2)' }}>
                      <span style={{ color: 'var(--ok)', marginTop: 4 }}>
                        <Check size={15} />
                      </span>
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>

                <p className="idx" style={{ marginBottom: 14 }}>
                  <b>02</b> {pick(T.lesson.example, lang)}
                </p>
                <LessonSteps
                  lang={lang}
                  chapterSlug={chapter.slug}
                  lessonSlug={item.slug}
                  example={body.example}
                />

                <div className="row-flex" style={{ marginTop: 30, justifyContent: 'space-between', gap: 14 }}>
                  {prev ? (
                    <Link href={`/${lang}/chapter/${chapter.slug}/lesson/${prev.slug}/`} className="btn btn--ghost btn--sm">
                      {pick(prev, lang)}
                    </Link>
                  ) : (
                    <span />
                  )}
                  {next ? (
                    <Link href={`/${lang}/chapter/${chapter.slug}/lesson/${next.slug}/`} className="btn btn--primary btn--sm">
                      {pick(T.lesson.nextLesson, lang)}
                      <Arrow size={14} />
                    </Link>
                  ) : (
                    <Link href={`/${lang}/practice/`} className="btn btn--primary btn--sm">
                      {pick(T.lesson.practiceThis, lang)}
                      <Arrow size={14} />
                    </Link>
                  )}
                </div>
              </>
            ) : null}
          </div>

          <aside className="stack" style={{ gap: 22 }}>
            <div className="notice" style={{ padding: 20 }}>
              <p className="small muted">{pick(T.lesson.inUnit, lang)}</p>
              <b style={{ display: 'block', marginBlock: '4px 12px' }}>{pick(item.unit, lang)}</b>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }}>
                {item.unit.lessons.map((l) => (
                  <Link
                    key={l.slug}
                    href={`/${lang}/chapter/${chapter.slug}/lesson/${l.slug}/`}
                    className="lesson-row"
                    style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }}
                  >
                    <span className="lesson-row__t">
                      {l.slug === item.slug ? <Play size={11} /> : null}
                      {pick(l, lang)}
                    </span>
                    <span className="lesson-row__d">{l.duration} {pick(T.common.minutes, lang)}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="notice" style={{ padding: 20 }}>
              <b style={{ fontSize: '0.95rem' }}>{pick(T.chapter.formulas, lang)}</b>
              <p className="small" style={{ marginTop: 6 }}>
                {pick(T.chapter.formulasSub, lang)}
              </p>
              <Link href={`/${lang}/chapter/${chapter.slug}/#formulas`} className="link-arrow small" style={{ marginTop: 12 }}>
                {pick(T.chapter.formulas, lang)}
                <Arrow size={12} />
              </Link>
            </div>

            <div className="notice" style={{ padding: 20 }}>
              <b style={{ fontSize: '0.95rem' }}>{pick(T.lesson.practiceThis, lang)}</b>
              <p className="small" style={{ marginTop: 6 }}>
                {pick(T.chapter.practiceSub, lang)}
              </p>
              <Link href={`/${lang}/practice/`} className="btn btn--primary btn--sm btn--block" style={{ marginTop: 12 }}>
                {pick(T.cta.practice, lang)}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

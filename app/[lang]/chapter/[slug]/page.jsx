import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reveal from '@/components/Reveal';
import FormulaSheet from '@/components/FormulaSheet';
import ChapterProgress from '@/components/ChapterProgress';
import { Arrow, Clock, Layers, Check } from '@/components/Icons';
import {
  CHAPTERS,
  allLessons,
  asset,
  getChapter,
  getGrade,
  nextChapter,
  topicLabel,
} from '@/lib/content';
import { pick, T } from '@/lib/dict';

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return {};
  return { title: pick(chapter.title, lang), description: pick(chapter.summary, lang) };
}

export default async function ChapterPage({ params }) {
  const { lang, slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();

  const grade = getGrade(chapter.grade);
  const lessons = allLessons(chapter);
  const minutes = lessons.reduce((n, l) => n + l.duration, 0);
  const next = nextChapter(chapter);
  const branchLabels = chapter.branches
    .map((b) => {
      const g = grade.branches.find((x) => x.id === b);
      return g ? pick(g, lang) : b;
    })
    .join(' · ');

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <nav className="crumbs" aria-label="breadcrumb">
            <Link href={`/${lang}/`}>{pick(T.common.home, lang)}</Link>
            <span className="sep">/</span>
            <Link href={`/${lang}/grades/`}>{pick(T.nav.grades, lang)}</Link>
            <span className="sep">/</span>
            <span>{pick(chapter.title, lang)}</span>
          </nav>

          <div className="chap-hero">
            <div>
              <p className="eyebrow">{pick(chapter.kicker, lang)}</p>
              <h1 className="h2" style={{ marginBlock: '14px 14px', maxWidth: '24ch' }}>
                {pick(chapter.title, lang)}
              </h1>
              <p className="lead">{pick(chapter.summary, lang)}</p>

              <div className="row-flex" style={{ marginTop: 20, gap: 8 }}>
                <span className="tag tag--plum">{topicLabel(chapter.topic, lang)}</span>
                <span className="tag">
                  {pick(grade.short, lang)} · {branchLabels}
                </span>
                <span className="tag">
                  {lessons.length} {pick(T.common.lessons, lang)}
                </span>
                <span className="tag">
                  <Clock size={12} /> {minutes} {pick(T.common.minutes, lang)}
                </span>
              </div>

              <div className="row-flex" style={{ marginTop: 26 }}>
                <Link href={`/${lang}/practice/`} className="btn btn--primary">
                  {pick(T.chapter.practiceCta, lang)}
                  <Arrow size={15} />
                </Link>
                <a href="#formulas" className="btn btn--ghost">
                  {pick(T.chapter.formulas, lang)}
                </a>
              </div>
            </div>

            <div className="chap-hero__img">
              <img src={asset(chapter.cover)} alt="" width="640" height="800" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <div className="row-flex" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
              <p className="idx">
                <b>01</b> {pick(T.chapter.units, lang)}
              </p>
              <span className="small muted">
                {chapter.units.length} {lang === 'ar' ? 'وحدات' : 'units'}
              </span>
            </div>

            {chapter.units.map((unit, ui) => (
              <div className="unit" key={unit.ar}>
                <div className="unit__head">
                  <h3>
                    <span className="num" style={{ color: 'var(--saffron-deep)', marginInlineEnd: 8 }}>
                      {String(ui + 1).padStart(2, '0')}
                    </span>
                    {pick(unit, lang)}
                  </h3>
                  <span>
                    {unit.lessons.length} {pick(T.common.lessons, lang)}
                  </span>
                </div>

                {unit.lessons.map((lesson, li) => (
                  <Link
                    key={lesson.slug}
                    href={`/${lang}/chapter/${chapter.slug}/lesson/${lesson.slug}/`}
                    className="lesson-row"
                  >
                    <span className="lesson-row__n">{String(li + 1).padStart(2, '0')}</span>
                    <span className="lesson-row__t">
                      {pick(lesson, lang)}
                      {lesson.free ? <span className="tag tag--free">{pick(T.common.freePreview, lang)}</span> : null}
                    </span>
                    <span className="lesson-row__d row-flex" style={{ gap: 5 }}>
                      <Clock size={12} />
                      {lesson.duration} {pick(T.common.minutes, lang)}
                    </span>
                  </Link>
                ))}
              </div>
            ))}

            {next ? (
              <div className="row-flex" style={{ marginTop: 30, justifyContent: 'space-between' }}>
                <span className="small muted">{pick(T.chapter.nextChapter, lang)}</span>
                <Link href={`/${lang}/chapter/${next.slug}/`} className="link-arrow">
                  {pick(next.title, lang)}
                  <Arrow size={14} />
                </Link>
              </div>
            ) : null}
          </div>

          <aside className="stack" style={{ gap: 24 }}>
            <div className="notice" style={{ padding: 20 }}>
              <p className="small muted" style={{ marginBottom: 10 }}>
                {pick(T.chapter.progress, lang)}
              </p>
              <ChapterProgress lang={lang} chapterSlug={chapter.slug} lessons={lessons} />
            </div>

            <FormulaSheet lang={lang} formulas={chapter.formulas} chapterTitle={chapter.title} />

            <div className="notice" style={{ padding: 20 }}>
              <div className="row-flex" style={{ gap: 9, marginBottom: 8 }}>
                <Layers size={16} />
                <b style={{ fontSize: '0.95rem' }}>{pick(T.chapter.practiceCta, lang)}</b>
              </div>
              <p className="small">{pick(T.chapter.practiceSub, lang)}</p>
              <Link href={`/${lang}/practice/`} className="btn btn--primary btn--sm btn--block" style={{ marginTop: 14 }}>
                {pick(T.cta.practice, lang)}
              </Link>
              <p className="row-flex small muted" style={{ gap: 6, marginTop: 12 }}>
                <Check size={13} />
                {pick(T.common.progressSaved, lang)}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

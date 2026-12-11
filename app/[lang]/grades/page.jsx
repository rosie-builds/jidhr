import Link from 'next/link';
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal';
import { Arrow, Clock, Book } from '@/components/Icons';
import { GRADES, allLessons, chaptersFor, topicLabel } from '@/lib/content';
import { pick, T } from '@/lib/dict';

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: pick(T.grades.title, lang), description: pick(T.grades.sub, lang) };
}

export default async function GradesPage({ params }) {
  const { lang } = await params;

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="eyebrow">{pick(T.grades.eyebrow, lang)}</p>
          <h1 className="h2" style={{ marginBlock: '14px 12px', maxWidth: '22ch' }}>
            {pick(T.grades.title, lang)}
          </h1>
          <p className="lead">{pick(T.grades.sub, lang)}</p>
          <div className="row-flex" style={{ marginTop: 22 }}>
            {GRADES.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="chip">
                {pick(g.short, lang)}
              </a>
            ))}
          </div>
        </div>
      </section>

      {GRADES.map((g, gi) => (
        <section className="section" id={g.id} key={g.id} style={{ paddingBlock: gi === 0 ? 'clamp(40px,5vw,64px)' : undefined }}>
          <div className="wrap">
            <Reveal className="section-head" style={{ marginBottom: 28 }}>
              <div>
                <p className="idx">
                  <b>{String(gi + 1).padStart(2, '0')}</b> {pick(g.full, lang)}
                </p>
                <h2 className="h2" style={{ marginTop: 10 }}>
                  {pick(g.short, lang)}
                </h2>
                <p className="small muted" style={{ marginTop: 6 }}>
                  {pick(g.note, lang)}
                </p>
              </div>
              <p className="small muted">
                {g.branches.map((b) => pick(b, lang)).join(' · ')}
              </p>
            </Reveal>

            <div className="two-col" style={{ gap: 34 }}>
              {g.branches.map((b) => {
                const list = chaptersFor(g.id, b.id);
                return (
                  <div key={b.id}>
                    <div className="unit__head" style={{ borderBottom: '1px solid var(--line-strong)', paddingBottom: 10 }}>
                      <h3>{pick(T.grades.branchLabel, lang)}: {pick(b, lang)}</h3>
                      <span>
                        {list.length} {pick(T.common.chapters, lang)}
                      </span>
                    </div>
                    <div>
                      {list.length === 0 ? (
                        <p className="small muted" style={{ paddingBlock: 14 }}>
                          {pick(T.grades.noChapters, lang)}
                        </p>
                      ) : (
                        list.map((c) => {
                          const lessons = allLessons(c);
                          return (
                            <Link key={c.slug} href={`/${lang}/chapter/${c.slug}/`} className="lesson-row">
                              <span className="lesson-row__n">
                                <Book size={13} />
                              </span>
                              <span>
                                <span className="lesson-row__t">
                                  {pick(c.title, lang)}
                                  <span className="tag tag--plum">{topicLabel(c.topic, lang)}</span>
                                </span>
                                <span className="small muted" style={{ display: 'block', marginTop: 3 }}>
                                  {pick(c.summary, lang)}
                                </span>
                              </span>
                              <span className="lesson-row__d row-flex" style={{ gap: 5 }}>
                                <Clock size={12} />
                                {lessons.reduce((n, l) => n + l.duration, 0)} {pick(T.common.minutes, lang)}
                              </span>
                            </Link>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {gi < GRADES.length - 1 ? <hr className="rule" style={{ marginTop: 'clamp(40px,5vw,64px)' }} /> : null}
        </section>
      ))}

      <section className="cta band">
        <div className="wrap cta__in">
          <div>
            <h2 className="h2">{pick(T.home.ctaTitle, lang)}</h2>
            <p style={{ marginTop: 10, color: 'rgba(253,248,236,.76)' }}>{pick(T.home.ctaSub, lang)}</p>
          </div>
          <Link href={`/${lang}/practice/`} className="btn btn--saffron">
            {pick(T.cta.practice, lang)}
            <Arrow size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}

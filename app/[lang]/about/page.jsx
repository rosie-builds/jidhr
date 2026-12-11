import Link from 'next/link';
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal';
import { Arrow, Check, Info } from '@/components/Icons';
import { CHAPTERS, allLessons, asset } from '@/lib/content';
import { pick, T } from '@/lib/dict';
import { FIGURES, TEACHERS } from '@/lib/site';

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: pick(T.about.title, lang) };
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const lessonTotal = CHAPTERS.reduce((n, c) => n + allLessons(c).length, 0);

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="eyebrow">{pick(T.about.eyebrow, lang)}</p>
          <h1 className="h2" style={{ marginBlock: '14px 12px', maxWidth: '22ch' }}>
            {pick(T.about.title, lang)}
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            {T.about.story.map((p, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p
                  className={i === 0 ? 'lead' : ''}
                  style={{ marginBottom: 20, color: i === 0 ? 'var(--ink-2)' : 'var(--ink-2)' }}
                >
                  {pick(p, lang)}
                </p>
              </Reveal>
            ))}

            <p className="idx" style={{ marginBlock: '34px 18px' }}>
              <b>01</b> {pick(T.about.methodTitle, lang)}
            </p>
            <div className="timeline">
              {T.about.method.map((m, i) => (
                <div className="tl" key={i}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <div>
                    <h4>{pick(m, lang)}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="stack" style={{ gap: 22 }}>
            <div style={{ border: '1.5px solid var(--forest)', borderRadius: 2, overflow: 'hidden', boxShadow: '7px 7px 0 rgba(22,48,43,.1)' }}>
              <img src={asset('/img/study.jpg')} alt="" width="1200" height="800" loading="lazy" />
            </div>
            <div className="figures" style={{ marginTop: 0 }}>
              {FIGURES.map((f) => (
                <div className="figure" key={f.value} style={{ padding: '16px 18px' }}>
                  <b className="num" style={{ fontSize: '1.5rem' }}>
                    {f.value}
                  </b>
                  <span>{pick(f.label, lang)}</span>
                </div>
              ))}
            </div>
            <p className="demo-note" style={{ marginTop: 0 }}>
              <Info size={14} />
              {pick(T.common.demoNotice, lang)}
            </p>
          </aside>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-2)', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <p className="idx" style={{ marginBottom: 18 }}>
            <b>02</b> {pick(T.about.valuesTitle, lang)}
          </p>
          <RevealGroup className="cards cards--3" stagger={0.08}>
            {T.about.values.map((v, i) => (
              <RevealItem key={i} className="notice" as="div">
                <div className="row-flex" style={{ gap: 9, marginBottom: 8 }}>
                  <Check size={15} />
                  <b>{pick(v.t, lang)}</b>
                </div>
                <p className="small" style={{ color: 'var(--ink-2)' }}>
                  {pick(v.b, lang)}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="idx" style={{ marginBottom: 8 }}>
            <b>03</b> {pick(T.home.teachersEyebrow, lang)}
          </p>
          <RevealGroup className="people" stagger={0.09}>
            {TEACHERS.map((p) => (
              <RevealItem key={p.name.en} className="person">
                <div className="person__img">
                  <img src={asset(p.img)} alt={pick(p.name, lang)} width="640" height="640" loading="lazy" />
                </div>
                <h3>{pick(p.name, lang)}</h3>
                <p className="role">{pick(p.role, lang)}</p>
                <p>{pick(p.bio, lang)}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="small muted" style={{ marginTop: 18 }}>
            {lessonTotal} {pick(T.common.lessons, lang)} · {CHAPTERS.length} {pick(T.common.chapters, lang)}
          </p>
          <div className="row-flex" style={{ marginTop: 26 }}>
            <Link href={`/${lang}/grades/`} className="btn btn--primary">
              {pick(T.cta.browse, lang)}
              <Arrow size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

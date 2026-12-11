import Link from 'next/link';
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal';
import Parallax from '@/components/Parallax';
import GradeSelector from '@/components/GradeSelector';
import SolvedWidget from '@/components/SolvedWidget';
import ChapterCard from '@/components/ChapterCard';
import SignupButton from '@/components/SignupButton';
import { Arrow, Check, Info, Book, Sparkle } from '@/components/Icons';
import { CHAPTERS, GRADES, allLessons, asset, getChapter } from '@/lib/content';
import { pick, T } from '@/lib/dict';
import { FEATURED, FIGURES, RESULT_FIGURES, TEACHERS, TESTIMONIALS } from '@/lib/site';

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: lang === 'ar' ? 'جذر — رياضيات الثانوية العامة بتتفهم' : 'Jidhr — secondary maths, properly taught',
    description: pick(T.home.heroSub, lang),
  };
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  const lessonTotal = CHAPTERS.reduce((n, c) => n + allLessons(c).length, 0);
  const featured = FEATURED.map((s) => getChapter(s)).filter(Boolean);

  const why = [
    { t: T.home.why1t, b: T.home.why1b },
    { t: T.home.why2t, b: T.home.why2b },
    { t: T.home.why3t, b: T.home.why3b },
    { t: T.home.why4t, b: T.home.why4b },
  ];

  return (
    <>
      <section className="hero grid-paper grid-fade">
        <div className="wrap hero__grid">
          <div>
            <Reveal y={10}>
              <p className="eyebrow">{pick(T.home.heroEyebrow, lang)}</p>
            </Reveal>
            <Reveal y={18} delay={0.05}>
              <h1 className="display">
                {pick(T.home.heroA, lang)}
                <em>{pick(T.home.heroB, lang)}</em>
                {pick(T.home.heroC, lang)}
              </h1>
            </Reveal>
            <Reveal y={14} delay={0.12}>
              <p className="lead">{pick(T.home.heroSub, lang)}</p>
            </Reveal>
            <Reveal y={14} delay={0.18}>
              <div className="hero__cta">
                <SignupButton lang={lang} variant="primary" />
                <Link href={`/${lang}/grades/`} className="btn btn--ghost">
                  <Book size={15} />
                  {pick(T.cta.browse, lang)}
                </Link>
              </div>
            </Reveal>
            <Reveal y={10} delay={0.24}>
              <div className="hero__stats">
                <div className="hero__stat">
                  <b className="num">{CHAPTERS.length}</b>
                  <span>{pick(T.home.stat1, lang)}</span>
                </div>
                <div className="hero__stat">
                  <b className="num">{lessonTotal}</b>
                  <span>{pick(T.home.stat2, lang)}</span>
                </div>
                <div className="hero__stat">
                  <b className="num">{CHAPTERS.length * 4}</b>
                  <span>{pick(T.home.stat3, lang)}</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="hero__art">
            <Parallax amount={22}>
              <div className="hero__frame">
                <img
                  src={asset('/img/hero.jpg')}
                  alt={
                    lang === 'ar'
                      ? 'رسم هندسي: دائرة وأقواس ومنحنى تربيعي على ورق كريمي'
                      : 'Geometric drawing: a circle, arcs and a parabola on cream paper'
                  }
                  width="1600"
                  height="1100"
                  fetchPriority="high"
                />
              </div>
            </Parallax>
            <div className="hero__badge">
              <span className="dot" aria-hidden="true" />
              {pick(T.home.heroBadge, lang)}
            </div>
          </div>
        </div>
      </section>

      <hr className="rule rule--strong" />

      <section className="section" id="why">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="idx">
                <b>01</b> {pick(T.home.whyEyebrow, lang)}
              </p>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {pick(T.home.whyTitle, lang)}
              </h2>
            </div>
            <p className="lead">{pick(T.home.whySub, lang)}</p>
          </Reveal>

          <RevealGroup className="rows">
            {why.map((w, i) => (
              <RevealItem key={i} className="row">
                <span className="row__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{pick(w.t, lang)}</h3>
                <p>{pick(w.b, lang)}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-2)', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <Reveal className="section-head" style={{ marginBottom: 34 }}>
            <div>
              <p className="idx">
                <b>02</b> {pick(T.home.selectEyebrow, lang)}
              </p>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {pick(T.home.selectTitle, lang)}
              </h2>
            </div>
            <p className="lead">{pick(T.home.selectSub, lang)}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <GradeSelector lang={lang} defaultGrade="g3" />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="idx">
                <b>03</b> {pick(T.home.featEyebrow, lang)}
              </p>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {pick(T.home.featTitle, lang)}
              </h2>
            </div>
            <p className="lead">
              <Link href={`/${lang}/grades/`} className="link-arrow">
                {pick(T.cta.allGrades, lang)}
                <Arrow size={14} />
              </Link>
            </p>
          </Reveal>

          <RevealGroup className="cards cards--3" stagger={0.08}>
            {featured.map((c) => (
              <RevealItem key={c.slug}>
                <ChapterCard chapter={c} lang={lang} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-2)', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="two-col" style={{ alignItems: 'start' }}>
            <div>
              <Reveal>
                <p className="idx">
                  <b>04</b> {pick(T.home.widgetEyebrow, lang)}
                </p>
                <h2 className="h2" style={{ marginTop: 12, marginBottom: 14 }}>
                  {pick(T.home.widgetTitle, lang)}
                </h2>
                <p className="lead" style={{ marginBottom: 22 }}>
                  {pick(T.home.widgetSub, lang)}
                </p>
                <div className="stack stack--sm">
                  {[T.home.why2t, T.home.why3t, T.common.progressSaved].map((line, i) => (
                    <p key={i} className="row-flex" style={{ gap: 9, fontSize: '0.94rem', color: 'var(--ink-2)' }}>
                      <Check size={15} />
                      {pick(line, lang)}
                    </p>
                  ))}
                </div>
                <div className="row-flex" style={{ marginTop: 24 }}>
                  <Link href={`/${lang}/practice/`} className="btn btn--primary btn--sm">
                    {pick(T.cta.practice, lang)}
                    <Arrow size={14} />
                  </Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <SolvedWidget lang={lang} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="idx">
                <b>05</b> {pick(T.home.teachersEyebrow, lang)}
              </p>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {pick(T.home.teachersTitle, lang)}
              </h2>
            </div>
            <p className="small muted">{pick(T.common.demoNotice, lang)}</p>
          </Reveal>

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
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <p className="idx">
                <b>06</b> {pick(T.home.resultsEyebrow, lang)}
              </p>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {pick(T.home.resultsTitle, lang)}
              </h2>
            </div>
            <p className="lead">{pick(T.home.resultsSub, lang)}</p>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="figures">
              {RESULT_FIGURES.map((f) => (
                <div className="figure" key={f.value}>
                  <b className="num">{f.value}</b>
                  <span>{pick(f.label, lang)}</span>
                </div>
              ))}
            </div>
            <p className="demo-note">
              <Info size={15} />
              {pick(T.common.demoNotice, lang)}
            </p>
          </Reveal>

          <div className="cards cards--3" style={{ marginTop: 34 }}>
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={0.06 * i} className="notice" as="div">
                <p style={{ fontSize: '0.98rem', color: 'var(--ink)', lineHeight: 1.7 }}>&ldquo;{pick(t.quote, lang)}&rdquo;</p>
                <p className="small muted" style={{ marginTop: 12 }}>
                  {pick(t.who, lang)} · {pick(T.common.demoShort, lang)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta band">
        <div className="cta__deco" aria-hidden="true" />
        <div className="wrap cta__in">
          <div>
            <p className="eyebrow">{pick(T.brand, lang)} · {pick(T.tagline, lang)}</p>
            <h2 className="h2" style={{ marginBlock: '14px 10px' }}>
              {pick(T.home.ctaTitle, lang)}
            </h2>
            <p style={{ maxWidth: '56ch', color: 'rgba(253,248,236,.76)' }}>{pick(T.home.ctaSub, lang)}</p>
          </div>
          <div className="row-flex">
            <SignupButton lang={lang} variant="saffron" />
            <Link href={`/${lang}/pricing/`} className="btn">
              {pick(T.nav.pricing, lang)}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

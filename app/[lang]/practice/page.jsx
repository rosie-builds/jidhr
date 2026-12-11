import Practice from '@/components/Practice';
import { CHAPTERS } from '@/lib/content';
import { pick, T } from '@/lib/dict';
import { PRACTICE } from '@/lib/practice';

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: pick(T.practice.title, lang), description: pick(T.practice.sub, lang) };
}

export default async function PracticePage({ params }) {
  const { lang } = await params;
  const initial = CHAPTERS[0].slug;

  const chapters = CHAPTERS.map((c) => ({ slug: c.slug, title: c.title, kicker: c.kicker }));

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="eyebrow">{pick(T.practice.eyebrow, lang)}</p>
          <h1 className="h2" style={{ marginBlock: '14px 12px', maxWidth: '24ch' }}>
            {pick(T.practice.title, lang)}
          </h1>
          <p className="lead">{pick(T.practice.sub, lang)}</p>
          <p className="small muted" style={{ marginTop: 14 }}>
            {pick(T.practice.instructions, lang)}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Practice lang={lang} chapters={chapters} initialSlug={initial} questions={PRACTICE} />
        </div>
      </section>
    </>
  );
}

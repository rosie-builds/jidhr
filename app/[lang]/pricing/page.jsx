import PricingPlans from '@/components/PricingPlans';
import Reveal from '@/components/Reveal';
import { Info, Check } from '@/components/Icons';
import { pick, T } from '@/lib/dict';

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: pick(T.pricing.title, lang), description: pick(T.pricing.sub, lang) };
}

export default async function PricingPage({ params }) {
  const { lang } = await params;

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="eyebrow">{pick(T.pricing.eyebrow, lang)}</p>
          <h1 className="h2" style={{ marginBlock: '14px 12px', maxWidth: '24ch' }}>
            {pick(T.pricing.title, lang)}
          </h1>
        </div>
      </section>

      <section className="section" style={{ paddingBlockStart: 'clamp(30px,4vw,48px)' }}>
        <div className="wrap">
          <PricingPlans lang={lang} />
          <p className="demo-note">
            <Info size={15} />
            {pick(T.common.demoNotice, lang)}
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-2)', borderBlock: '1px solid var(--line)' }}>
        <div className="wrap">
          <Reveal className="section-head" style={{ marginBottom: 26 }}>
            <div>
              <p className="idx">
                <b>01</b> {pick(T.pricing.faqTitle, lang)}
              </p>
            </div>
          </Reveal>
          <div className="rows" style={{ marginTop: 0 }}>
            {T.pricing.faq.map((f, i) => (
              <div className="row" key={i} style={{ gridTemplateColumns: '46px minmax(0,1fr)' }}>
                <span className="row__n">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 style={{ fontSize: '1.05rem' }}>{pick(f.q, lang)}</h3>
                  <p style={{ marginTop: 8 }}>{pick(f.a, lang)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

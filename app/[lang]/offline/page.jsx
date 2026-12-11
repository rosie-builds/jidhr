import Link from 'next/link';
import { pick, T } from '@/lib/dict';
import { Arrow, Info } from '@/components/Icons';

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: pick(T.offline.title, lang) };
}

export default async function OfflinePage({ params }) {
  const { lang } = await params;
  return (
    <section className="section">
      <div className="wrap err">
        <div>
          <p className="eyebrow">OFFLINE</p>
          <h1 className="h2" style={{ marginBlock: '14px 12px' }}>
            {pick(T.offline.title, lang)}
          </h1>
          <p className="lead mx-auto">{pick(T.offline.body, lang)}</p>
          <div className="row-flex" style={{ justifyContent: 'center', marginTop: 26 }}>
            <Link href={`/${lang}/`} className="btn btn--primary">
              {pick(T.common.home, lang)}
              <Arrow size={15} />
            </Link>
            <Link href={`/${lang}/grades/`} className="btn btn--ghost">
              {pick(T.nav.grades, lang)}
            </Link>
          </div>
          <p className="demo-note mx-auto" style={{ maxWidth: 460, marginTop: 26, textAlign: 'start' }}>
            <Info size={15} />
            {pick(T.offline.cached, lang)}
          </p>
        </div>
      </div>
    </section>
  );
}

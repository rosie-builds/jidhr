import Link from 'next/link';
import { pick, T } from '@/lib/dict';
import { CHAPTERS, GRADES } from '@/lib/content';

export default function Footer({ lang }) {
  const year = 2026;
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__grid">
          <div>
            <Link href={`/${lang}/`} className="brand">
              <span className="brand__mark" aria-hidden="true">
                √
              </span>
              <span>
                {pick(T.brand, lang)}
                <span className="brand__lat">{pick(T.brandLatin, lang)}</span>
              </span>
            </Link>
            <p style={{ maxWidth: '34ch', marginTop: 8 }}>{pick(T.footer.blurb, lang)}</p>
          </div>

          <div>
            <h4>{pick(T.footer.learn, lang)}</h4>
            {GRADES.map((g) => (
              <Link key={g.id} href={`/${lang}/grades/#${g.id}`}>
                {pick(g.short, lang)}
              </Link>
            ))}
            <Link href={`/${lang}/practice/`}>{pick(T.nav.practice, lang)}</Link>
          </div>

          <div>
            <h4>{pick(T.footer.site, lang)}</h4>
            <Link href={`/${lang}/pricing/`}>{pick(T.nav.pricing, lang)}</Link>
            <Link href={`/${lang}/about/`}>{pick(T.nav.about, lang)}</Link>
            <Link href={`/${lang}/contact/`}>{pick(T.nav.contact, lang)}</Link>
            <Link href={`/${lang}/offline/`}>{pick(T.footer.offline, lang)}</Link>
          </div>

          <div>
            <h4>{pick(T.footer.legal, lang)}</h4>
            <p>{pick(T.footer.demo, lang)}</p>
            <p style={{ marginTop: 6, fontSize: '0.78rem', opacity: 0.8 }}>
              {CHAPTERS.length} {pick(T.common.chapters, lang)}
            </p>
          </div>
        </div>

        <div className="ftr__bottom">
          <span>
            © {year} {pick(T.brand, lang)}
          </span>
          <span>{pick(T.footer.rights, lang)}</span>
        </div>
      </div>
    </footer>
  );
}

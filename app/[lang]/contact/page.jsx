import ContactForm from '@/components/ContactForm';
import { Mail, Phone, Pin, Clock } from '@/components/Icons';
import { pick, T } from '@/lib/dict';
import { CONTACT } from '@/lib/site';

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: pick(T.contact.title, lang), description: pick(T.contact.sub, lang) };
}

export default async function ContactPage({ params }) {
  const { lang } = await params;

  const rows = [
    { icon: <Mail size={16} />, label: T.contact.mailTitle, value: CONTACT.email, dir: 'ltr' },
    { icon: <Phone size={16} />, label: T.contact.phoneTitle, value: CONTACT.phone, dir: 'ltr' },
    { icon: <Pin size={16} />, label: T.contact.whereTitle, value: pick(T.contact.where, lang) },
    { icon: <Clock size={16} />, label: T.contact.hoursTitle, value: pick(T.contact.hours, lang) },
  ];

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <p className="eyebrow">{pick(T.contact.eyebrow, lang)}</p>
          <h1 className="h2" style={{ marginBlock: '14px 12px' }}>
            {pick(T.contact.title, lang)}
          </h1>
          <p className="lead">{pick(T.contact.sub, lang)}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col" style={{ alignItems: 'start' }}>
          <div>
            <ContactForm lang={lang} />
          </div>

          <aside className="stack" style={{ gap: 14 }}>
            {rows.map((r, i) => (
              <div className="notice" key={i} style={{ padding: 18 }}>
                <div className="row-flex" style={{ gap: 9, color: 'var(--saffron-deep)' }}>
                  {r.icon}
                  <span className="small" style={{ fontWeight: 600, color: 'var(--ink-2)' }}>
                    {pick(r.label, lang)}
                  </span>
                </div>
                <p style={{ marginTop: 6, fontSize: '0.95rem' }} dir={r.dir || undefined}>
                  {r.value}
                </p>
              </div>
            ))}
            <p className="small muted">{pick(T.contact.sentBody, lang)}</p>
          </aside>
        </div>
      </section>
    </>
  );
}

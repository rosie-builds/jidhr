'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BASE } from '@/lib/content';
import { pick, T } from '@/lib/dict';
import SignupButton from './SignupButton';
import { Menu, Cross } from './Icons';

export default function Header({ lang }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';
  const path = pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
  const other = lang === 'ar' ? 'en' : 'ar';
  const swapped = path.replace(/^\/(ar|en)(?=\/|$)/, `/${other}`) || `/${other}/`;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { href: `/${lang}/grades/`, label: pick(T.nav.grades, lang) },
    { href: `/${lang}/practice/`, label: pick(T.nav.practice, lang) },
    { href: `/${lang}/pricing/`, label: pick(T.nav.pricing, lang) },
    { href: `/${lang}/about/`, label: pick(T.nav.about, lang) },
    { href: `/${lang}/contact/`, label: pick(T.nav.contact, lang) },
  ];

  const isActive = (href) => path === href.replace(/\/$/, '') || path === href || path.startsWith(href);

  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Link href={`/${lang}/`} className="brand" aria-label="Jidhr">
          <span className="brand__mark" aria-hidden="true">
            √
          </span>
          <span>
            {pick(T.brand, lang)}
            <span className="brand__lat">{pick(T.brandLatin, lang)}</span>
          </span>
        </Link>

        <nav className="nav" aria-label={lang === 'ar' ? 'التنقل' : 'Main'}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} data-active={isActive(l.href) ? 'true' : 'false'}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hdr__actions">
          <div className="lang" role="group" aria-label={lang === 'ar' ? 'اللغة' : 'Language'}>
            <Link href={swapped} data-on={lang === 'ar' ? 'true' : 'false'} hrefLang="ar">
              ع
            </Link>
            <Link href={swapped} data-on={lang === 'en' ? 'true' : 'false'} hrefLang="en">
              EN
            </Link>
          </div>
          <SignupButton lang={lang} variant="primary" size="sm" />
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Cross size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mnav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} data-active={isActive(l.href) ? 'true' : 'false'}>
              {l.label}
            </Link>
          ))}
          <Link href={swapped}>{lang === 'ar' ? 'English version' : 'النسخة العربية'}</Link>
        </div>
      ) : null}
    </header>
  );
}

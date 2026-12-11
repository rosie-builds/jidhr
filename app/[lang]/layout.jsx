import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceWorker from '@/components/ServiceWorker';
import { LANGS } from '@/lib/content';

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  return (
    <>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <ServiceWorker />
    </>
  );
}

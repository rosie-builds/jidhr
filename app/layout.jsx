import './fonts.css';
import './globals.css';
import { BASE } from '@/lib/content';

export const metadata = {
  metadataBase: null,
  title: {
    default: 'جذر — منصة رياضيات الثانوية العامة',
    template: '%s — جذر',
  },
  description:
    'منصة رياضيات للثانوية العامة المصرية: أبواب ودروس كاملة، أمثلة محلولة خطوة بخطوة، تدريب بيتصحح فورًا مع حل مكتوب لكل سؤال، وورقة قوانين لكل باب.',
  manifest: `${BASE}/manifest.webmanifest`,
  applicationName: 'جذر',
  appleWebApp: { capable: true, title: 'جذر', statusBarStyle: 'default' },
  icons: {
    icon: [{ url: `${BASE}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' }],
    apple: [{ url: `${BASE}/icons/icon-192.png`, sizes: '192x192' }],
  },
};

// Sets lang and dir before first paint so English pages never flash RTL.
const DIR_SCRIPT = `(function(){try{var p=location.pathname;var m=p.match(/\\/(ar|en)(\\/|$)/);var l=m?m[1]:'ar';var h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';h.classList.add('js');}catch(e){}})();`;

export const viewport = {
  themeColor: '#123b32',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <script dangerouslySetInnerHTML={{ __html: DIR_SCRIPT }} />
        <style
          dangerouslySetInnerHTML={{
            __html:
              "html:not(.js) [data-reveal]{opacity:1!important;transform:none!important}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

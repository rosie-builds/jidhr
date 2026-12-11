import { BASE } from '@/lib/content';

export default function RootIndex() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${BASE}/ar/`} />
      <title>جذر — منصة رياضيات الثانوية العامة</title>
      <div className="wrap section center">
        <p className="eyebrow">JIDHR</p>
        <h1 className="h2" style={{ marginBlock: 12 }}>
          جذر — منصة رياضيات الثانوية العامة
        </h1>
        <p className="lead mx-auto">
          <a className="btn btn--primary" href={`${BASE}/ar/`}>
            النسخة العربية
          </a>{' '}
          <a className="btn btn--ghost" href={`${BASE}/en/`}>
            English version
          </a>
        </p>
      </div>
    </>
  );
}

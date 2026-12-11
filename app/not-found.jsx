import { BASE } from '@/lib/content';

export const metadata = { title: '404 — جذر' };

export default function NotFound() {
  return (
    <div className="wrap section err" style={{ minHeight: '70vh' }}>
      <div>
        <p className="err__code">
          4<em>0</em>4
        </p>
        <h1 className="h2" style={{ marginBlock: '10px 12px' }}>
          الصفحة مش موجودة
        </h1>
        <p className="lead mx-auto">
          الرابط ده مش في المنهج. جرّب ترجع للرئيسية أو تفتح قائمة الصفوف. / That link is not on the curriculum.
        </p>
        <div className="row-flex" style={{ justifyContent: 'center', marginTop: 24 }}>
          <a className="btn btn--primary" href={`${BASE}/ar/`}>
            الرئيسية
          </a>
          <a className="btn btn--ghost" href={`${BASE}/ar/grades/`}>
            الصفوف والمناهج
          </a>
          <a className="btn btn--ghost" href={`${BASE}/en/`}>
            English
          </a>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import { pick, T } from '@/lib/dict';

export default function FormulaSheet({ lang, formulas, chapterTitle }) {
  const topics = useMemo(() => {
    const seen = [];
    formulas.forEach((f) => {
      if (!seen.includes(f.topic)) seen.push(f.topic);
    });
    return seen;
  }, [formulas]);

  const [active, setActive] = useState('all');
  const list = active === 'all' ? formulas : formulas.filter((f) => f.topic === active);

  const label = (id) => {
    const map = {
      sets: { ar: 'مجموعات', en: 'Sets' },
      functions: { ar: 'دوال', en: 'Functions' },
      identities: { ar: 'متطابقات', en: 'Identities' },
      units: { ar: 'وحدات القياس', en: 'Units' },
      values: { ar: 'زوايا خاصة', en: 'Special angles' },
      similarity: { ar: 'تشابه', en: 'Similarity' },
      circle: { ar: 'دائرة', en: 'Circle' },
      arithmetic: { ar: 'حسابية', en: 'Arithmetic' },
      geometric: { ar: 'هندسية', en: 'Geometric' },
      binomial: { ar: 'ذات الحدين', en: 'Binomial' },
      determinants: { ar: 'محددات', en: 'Determinants' },
      limits: { ar: 'نهايات', en: 'Limits' },
      derivatives: { ar: 'مشتقات', en: 'Derivatives' },
      statistics: { ar: 'إحصاء', en: 'Statistics' },
      probability: { ar: 'احتمال', en: 'Probability' },
      indefinite: { ar: 'تكامل غير محدد', en: 'Indefinite' },
      definite: { ar: 'تكامل محدد', en: 'Definite' },
      applications: { ar: 'تطبيقات', en: 'Applications' },
      complex: { ar: 'أعداد مركبة', en: 'Complex' },
      polynomials: { ar: 'كثيرات حدود', en: 'Polynomials' },
    };
    return map[id] ? pick(map[id], lang) : id;
  };

  return (
    <div className="formulas" id="formulas">
      <div className="formulas__head">
        <h3>{pick(T.chapter.formulas, lang)}</h3>
        <span className="small muted">
          {list.length} / {formulas.length}
        </span>
      </div>

      <div className="formulas__chips" role="group" aria-label={pick(T.chapter.formulas, lang)}>
        <button type="button" className="chip" aria-pressed={active === 'all'} onClick={() => setActive('all')}>
          {pick(T.common.allTopics, lang)}
        </button>
        {topics.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={active === t} onClick={() => setActive(t)}>
            {label(t)}
          </button>
        ))}
      </div>

      <div className="formulas__list">
        {list.map((f, i) => (
          <div className="frow" key={`${f.expr}-${i}`}>
            <span className="ftopic">{label(f.topic)}</span>
            <span className="eq">{f.expr}</span>
            <span>{pick(f.note, lang)}</span>
          </div>
        ))}
      </div>
      <span className="sr-only">{pick(chapterTitle, lang)}</span>
    </div>
  );
}

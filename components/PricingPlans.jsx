'use client';

import { useState } from 'react';
import { PLANS } from '@/lib/site';
import { pick, T } from '@/lib/dict';
import { Check, Cross } from './Icons';
import SignupButton from './SignupButton';

const NAMES = {
  free: T.pricing.planFree,
  full: T.pricing.planFull,
  elite: T.pricing.planElite,
};
const NOTES = {
  free: T.pricing.planFreeNote,
  full: T.pricing.planFullNote,
  elite: T.pricing.planEliteNote,
};
const FEATURES = {
  free: T.pricing.featuresFree,
  full: T.pricing.featuresFull,
  elite: T.pricing.featuresElite,
};

export default function PricingPlans({ lang }) {
  const [cycle, setCycle] = useState('monthly');

  return (
    <div>
      <div className="row-flex" style={{ justifyContent: 'space-between', gap: 16 }}>
        <div className="toggle" role="group" aria-label={pick(T.nav.pricing, lang)}>
          <button type="button" aria-pressed={cycle === 'monthly'} onClick={() => setCycle('monthly')}>
            {pick(T.pricing.monthly, lang)}
          </button>
          <button type="button" aria-pressed={cycle === 'term'} onClick={() => setCycle('term')}>
            {pick(T.pricing.term, lang)}
            <span className="save">{pick(T.pricing.termSave, lang)}</span>
          </button>
        </div>
        <p className="small muted">{pick(T.pricing.sub, lang)}</p>
      </div>

      <div className="plans">
        {PLANS.map((p) => {
          const price = cycle === 'monthly' ? p.monthly : p.term;
          const unit = cycle === 'monthly' ? pick(T.pricing.perMonth, lang) : pick(T.pricing.perTerm, lang);
          const features = FEATURES[p.id];
          return (
            <div key={p.id} className={`plan${p.featured ? ' plan--feat' : ''}`}>
              {p.featured ? <span className="plan__flag">{pick(NOTES[p.id], lang)}</span> : null}
              <h3>{pick(NAMES[p.id], lang)}</h3>
              <div>
                <div className="plan__price">
                  <b className="num">{price === 0 ? '0' : price}</b>
                  <span>{price === 0 ? pick(T.pricing.free, lang) : `EGP ${unit}`}</span>
                </div>
                <p className="plan__note">
                  {price === 0
                    ? pick(T.pricing.planFreeNote, lang)
                    : cycle === 'term'
                    ? pick(T.pricing.fourMonths, lang)
                    : pick(T.pricing.monthly, lang)}
                </p>
              </div>

              <ul>
                {features.map((f) => (
                  <li key={pick(f, lang)}>
                    <Check size={14} />
                    {pick(f, lang)}
                  </li>
                ))}
                {p.id === 'free'
                  ? [T.pricing.featuresFull[1], T.pricing.featuresFull[2]].map((f) => (
                      <li key={pick(f, lang)} data-off="true">
                        <Cross size={13} />
                        {pick(f, lang)}
                      </li>
                    ))
                  : null}
              </ul>

              <div style={{ marginTop: 'auto' }}>
                <SignupButton
                  lang={lang}
                  block
                  variant={p.featured ? 'primary' : 'ghost'}
                  label={pick(T.pricing.choose, lang)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

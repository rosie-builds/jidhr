'use client';

import { useState } from 'react';
import { pick, T } from '@/lib/dict';
import SignupDialog from './SignupDialog';

export default function SignupButton({ lang, label, variant = 'primary', size, block, className }) {
  const [open, setOpen] = useState(false);
  const cls = ['btn', `btn--${variant}`, size === 'sm' ? 'btn--sm' : '', block ? 'btn--block' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <button type="button" className={cls} onClick={() => setOpen(true)}>
        {label || pick(T.cta.signup, lang)}
      </button>
      <SignupDialog lang={lang} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

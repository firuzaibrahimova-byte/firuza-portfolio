'use client';

import { useState } from 'react';

export const EMAIL = 'ibrahimova.firuza1@gmail.com';

export default function CopyEmail() {
  const [label, setLabel] = useState('Copy email');
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel('Copied ♡');
    } catch {
      setLabel('Copy it by hand');
    }
  }
  return (
    <button className="copy" type="button" onClick={copy}>
      {label}
    </button>
  );
}

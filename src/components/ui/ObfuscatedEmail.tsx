'use client';

import { useEffect, useRef, useState } from 'react';

interface Props {
  user: string;
  domain: string;
  revealLabel: string;
  className?: string;
}

export function ObfuscatedEmail({ user, domain, revealLabel, className }: Props) {
  const [revealed, setRevealed] = useState(false);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const addr = `${user}@${domain}`;

  // The button unmounts on click; hand focus to the link that replaces it.
  useEffect(() => {
    if (revealed) linkRef.current?.focus();
  }, [revealed]);

  if (!revealed) {
    return (
      <button type="button" onClick={() => setRevealed(true)} className={className}>
        {revealLabel}
      </button>
    );
  }
  return (
    <a ref={linkRef} href={`mailto:${addr}`} className={className}>
      {addr}
    </a>
  );
}

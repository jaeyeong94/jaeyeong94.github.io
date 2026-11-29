'use client';

import { Printer } from 'lucide-react';

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} aria-label={label} title={label} className="tool">
      <Printer className="size-[18px]" aria-hidden />
    </button>
  );
}

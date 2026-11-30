import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

// Hand-drawn loops stretched to their box (viewBox 0–100, non-scaling stroke). Several shapes, so
// neighbouring loops do not look stamped.
const loops = {
  a: 'M14 3C38 .5 66 1.5 88 3.5C97 5 99.5 16 99 38C98.5 62 100 84 93 95C78 99.5 40 99 11 97C2.5 95.5 .5 82 1 58C1.5 34 0 13 9 5C15 1 24 1.5 32 2.5',
  b: 'M86 2.5C62 .5 34 1.5 12 4C3 6 .5 18 1.2 40C2 64 0 85 8 95C24 99.5 62 99 90 96.5C98 94.5 99.5 80 99 56C98.5 32 100 12 91 4.5C85 1 76 1.5 68 2.5',
  c: 'M20 6C45 1 78 2 92 10C100 18 99.5 70 92 88C80 99 30 99 10 92C1 84 0 22 8 12C12 7 17 6 24 5',
  d: 'M10 4C34 1 68 .5 90 3C98 6 99.6 24 99.2 48C98.8 72 99.5 90 91 96C70 99.4 32 99.2 9 96.5C1.5 92 .5 74 .8 50C1 28 1.5 9 12 3.5C17 1.8 23 2.2 29 3',
} as const;

interface LassoProps {
  loop: keyof typeof loops;
  dashed?: boolean;
  className?: string;
  children: ReactNode;
}

export function Lasso({ loop, dashed = false, className, children }: LassoProps) {
  return (
    <div className={cn('lasso', dashed && 'lasso-dash', className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden focusable="false">
        <path d={loops[loop]} />
      </svg>
      {children}
    </div>
  );
}

// The highlighter. `built` is its figure's legend ("직접 만듦" in the Kalron panel, "핵심 설계" in the case
// sketches), spoken after the label for screen readers; `children` (a step's note) is read before it.
export function Built({ label, built, children }: { label: string; built: string; children?: ReactNode }) {
  return (
    <>
      <span className="hl">{label}</span>
      {children}
      <span className="sr-only">{` · ${built}`}</span>
    </>
  );
}

// The highlighter's ragged edge (.hl::before in globals.css). Rendered once per page, in page.tsx.
export function MarkerFilter() {
  return (
    <svg aria-hidden focusable="false" className="absolute size-0">
      <filter
        id="pencil-marker"
        colorInterpolationFilters="sRGB"
        x="-8%"
        y="-30%"
        width="116%"
        height="160%"
      >
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={1} seed={9} result="n" />
        <feColorMatrix
          in="n"
          type="matrix"
          values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0 1"
          result="m"
        />
        <feDisplacementMap in="SourceGraphic" in2="m" scale={3} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

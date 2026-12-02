import type { ReactNode } from 'react';

// One line of a figure's story (problem, solution, result), inside a <dl>. The 4.5rem label column
// matches the hero terms, so every story line on the page shares one edge.
export function StoryLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-3">
      <dt className="text-sm text-fg-subtle">{label}</dt>
      <dd className="leading-[1.65] text-pretty">{children}</dd>
    </div>
  );
}

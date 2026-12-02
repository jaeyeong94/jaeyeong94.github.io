'use client';

import { useEffect, useState } from 'react';

interface Props {
  items: Array<{ id: string; label: string }>;
  label: string;
}

// Scroll-spy: the section crossing a band 30–40% down the viewport is the current one. In the gap
// between two sections nothing crosses it, so the previous one stays marked.
export function RailNav({ items, label }: Props) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        const current = items.find((item) => inBand.has(item.id));
        if (current) setActive(current.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="no-print mt-6 hidden lg:block">
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={item.id === active ? 'location' : undefined}
              className="flex min-h-9 items-center gap-4 text-sm text-fg-subtle before:block before:h-px before:w-[4.25rem] before:origin-left before:scale-x-[0.353] before:bg-border-strong before:transition-[transform,background-color] before:duration-200 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-fg hover:before:scale-x-100 hover:before:bg-fg aria-[current=location]:text-fg aria-[current=location]:before:scale-x-100 aria-[current=location]:before:bg-fg motion-reduce:before:transition-none"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

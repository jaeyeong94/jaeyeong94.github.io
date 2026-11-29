'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useState, useRef, useEffect, useId } from 'react';
import { locales, localeLabels, type Locale, isLocale } from '@/lib/i18n';
import { Globe, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const localeCode = currentLocale.toUpperCase();

  useEffect(() => {
    if (!open) return;
    function onClickOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onEscape(e: KeyboardEvent) {
      // defaultPrevented: an open dialog (command palette) already consumed this Escape.
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, [open]);

  function swapLocale(path: string, next: Locale): string {
    const segments = path.split('/').filter(Boolean);
    if (segments.length > 0 && isLocale(segments[0])) {
      segments[0] = next;
    } else {
      segments.unshift(next);
    }
    return '/' + segments.join('/') + '/';
  }

  return (
    <div
      ref={wrapRef}
      className="relative"
      onBlur={(e) => {
        // relatedTarget is null for clicks (Safari does not focus clicked links); mousedown handles those.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={menuId}
        className={cn(
          'inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-sm text-fg transition-colors hover:border-fg/20 hover:bg-bg-subtle',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1',
          open && 'border-accent-1/40',
        )}
      >
        <Globe className="size-4 text-accent-1" aria-hidden />
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-fg-subtle">
          {localeCode}
        </span>
        <span className="hidden sm:inline">{localeLabels[currentLocale]}</span>
      </button>
      <ul
        id={menuId}
        hidden={!open}
        className="absolute right-0 z-50 mt-2 min-w-[10rem] overflow-hidden rounded-xl border border-border bg-surface shadow-lg"
      >
        {locales.map((loc) => {
          const active = loc === currentLocale;
          return (
            <li key={loc}>
              <Link
                href={swapLocale(pathname, loc)}
                lang={loc}
                hrefLang={loc}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-bg-subtle',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-1',
                  active ? 'text-fg' : 'text-fg-muted',
                )}
                onClick={() => setOpen(false)}
              >
                <span className="inline-flex items-center gap-3">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-fg-subtle">
                    {loc}
                  </span>
                  <span>{localeLabels[loc]}</span>
                </span>
                {active && <Check className="size-4" aria-hidden />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

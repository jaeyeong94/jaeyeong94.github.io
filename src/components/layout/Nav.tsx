'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/content/i18n';
import { homeSections } from '@/lib/sections';
import { LocaleSwitcher } from './LocaleSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { CommandPalette } from './CommandPalette';
import { PrintButton } from './PrintButton';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

interface Props {
  locale: Locale;
  dict: Dictionary;
  showWriting: boolean;
  /** Home: the rail is the page header from lg up, so this is only a compact bar below it. */
  home?: boolean;
}

export function Nav({ locale, dict, showWriting, home = false }: Props) {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuId = useId();
  const base = `/${locale}/`;
  const items = homeSections(dict, showWriting).map(({ id, label }) => ({
    href: `${base}#${id}`,
    label,
  }));
  // The rail is the banner on home; a second <header> there would duplicate the landmark.
  const Bar = home ? 'div' : 'header';

  useEffect(() => {
    if (!open) return;
    function onEscape(e: KeyboardEvent) {
      // defaultPrevented: an open dialog (command palette) already consumed this Escape.
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      setOpen(false);
      menuButtonRef.current?.focus();
    }
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [open]);

  return (
    <Bar
      className={cn(
        'no-print sticky top-0 z-40 w-full border-b border-border bg-bg',
        home && 'lg:hidden',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 md:px-8">
        <Link href={base} className="mr-auto inline-flex min-h-11 items-center font-semibold text-fg">
          {dict.hero.name}
          <span className="ml-2 font-normal text-fg-subtle max-sm:hidden">{dict.hero.altName}</span>
        </Link>
        {!home && (
          <nav className="hidden xl:block" aria-label={dict.common.primaryNavigation}>
            <ul className="flex items-center gap-6 text-sm text-fg-muted">
              {items.map((it) => (
                <li key={it.href}>
                  <a href={it.href} className="inline-flex min-h-11 items-center hover:text-fg">
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="flex items-center gap-1">
          {/* Home renders ⌘K and print once, in the rail. */}
          {!home && (
            <div className="hidden items-center gap-1 md:flex">
              <PrintButton label={dict.common.printPage} />
              <CommandPalette locale={locale} dict={dict} showWriting={showWriting} />
            </div>
          )}
          {/* Home only: past the hero the rail's CTA is gone, so the bar keeps a way to the contact card. */}
          {home && (
            <a href="#contact" onClick={() => setOpen(false)} className="tool font-medium text-fg">
              {dict.common.contactShort}
            </a>
          )}
          <LocaleSwitcher currentLocale={locale} />
          <ThemeToggle
            labels={{
              theme: dict.common.theme,
              light: dict.common.themeLight,
              dark: dict.common.themeDark,
              system: dict.common.themeSystem,
            }}
          />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn('tool', !home && 'xl:hidden')}
            aria-label={open ? dict.common.closeMenu : dict.common.openMenu}
            aria-expanded={open}
            aria-controls={mobileMenuId}
          >
            {open ? <X className="size-[18px]" aria-hidden /> : <Menu className="size-[18px]" aria-hidden />}
          </button>
        </div>
      </div>
      <nav
        id={mobileMenuId}
        data-mobile-nav
        hidden={!open}
        className={cn(!home && 'xl:hidden')}
        aria-label={dict.common.mobileNavigation}
      >
        <ul className="mx-auto max-w-7xl border-t border-border px-5 py-2 md:px-8">
          {items.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-fg-muted hover:text-fg"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Bar>
  );
}

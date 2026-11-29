'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/content/i18n';
import { homeSections } from '@/lib/sections';

const CommandPaletteDialog = dynamic(
  () => import('./CommandPaletteDialog').then((mod) => mod.CommandPaletteDialog),
  { ssr: false },
);

interface Props {
  locale: Locale;
  dict: Dictionary;
  showWriting: boolean;
}

export function CommandPalette({ locale, dict, showWriting }: Props) {
  const [open, setOpen] = useState(false);

  const preloadDialog = () => {
    void import('./CommandPaletteDialog');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        preloadDialog();
        setOpen((v) => !v);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const items = homeSections(dict, showWriting).map(({ id, label }) => ({
    href: `/${locale}/#${id}`,
    label,
  }));

  function goto(href: string) {
    setOpen(false);
    if (typeof window !== 'undefined') {
      window.location.href = href;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          preloadDialog();
          setOpen(true);
        }}
        onMouseEnter={preloadDialog}
        onFocus={preloadDialog}
        aria-label={dict.common.commandPaletteOpen}
        className="tool font-mono text-[0.8125rem]"
      >
        <Search className="size-4" aria-hidden />
        <span aria-hidden>⌘K</span>
      </button>
      {open ? (
        <CommandPaletteDialog
          open={open}
          onOpenChange={setOpen}
          items={items}
          title={dict.common.commandPaletteTitle}
          searchPlaceholder={dict.common.commandPaletteSearch}
          emptyLabel={dict.common.commandPaletteEmpty}
          heading={dict.common.commandPaletteHeading}
          onSelect={goto}
        />
      ) : null}
    </>
  );
}

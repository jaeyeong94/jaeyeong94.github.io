import type { Dictionary } from '@/content/i18n';
import { cn } from '@/lib/utils';

interface Props {
  dict: Dictionary;
  /** Width frame for the text; home leaves it empty because the column already sets it. */
  className?: string;
}

export function Footer({ dict, className }: Props) {
  const year = new Date().getFullYear();
  return (
    <footer className="no-print border-t border-border">
      <p className={cn('py-10 text-[0.8125rem] text-fg-subtle', className)}>
        © {year} {dict.footer.credit}
      </p>
    </footer>
  );
}

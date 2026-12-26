interface HeaderProps {
  onNewNotice: () => void;
  onOpenClassGuide: () => void;
  historyCount: number;
}

export function Header({ onNewNotice, onOpenClassGuide, historyCount }: HeaderProps) {
  return (
    <header className="border-b border-border-hairline bg-surface">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          MarkNotice
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-secondary"
        >
          <a
            href="#generator"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            Generator
          </a>
          <a
            href="#corrections"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            Corrections
          </a>
          <a
            href="#recent"
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            Recent{historyCount > 0 ? ` (${historyCount})` : ''}
          </a>
          <button
            type="button"
            onClick={onOpenClassGuide}
            className="hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Class Guide
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onNewNotice}
            className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-hover focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Notice
          </button>
        </div>
      </div>
    </header>
  );
}

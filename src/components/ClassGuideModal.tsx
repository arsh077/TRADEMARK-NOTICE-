import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { NICE_CLASSES } from '../data/niceClasses';

interface ClassGuideModalProps {
  isOpen: boolean;
  selectedClass: number | null;
  onClose: () => void;
  onSelectClass: (classNumber: number) => void;
}

export function ClassGuideModal({
  isOpen,
  selectedClass,
  onClose,
  onSelectClass,
}: ClassGuideModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'Goods' | 'Services'>('all');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      searchInputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const filteredClasses = useMemo(() => {
    const term = query.trim().toLowerCase();
    return NICE_CLASSES.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (!term) return true;
      return (
        String(item.number).includes(term) ||
        item.shortTitle.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term)
      );
    });
  }, [query, categoryFilter]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="class-guide-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto w-[min(94vw,680px)] rounded-lg border border-border-hairline bg-surface p-0 text-ink shadow-xl backdrop:bg-ink/35"
    >
      <div className="flex items-start justify-between gap-4 border-b border-border-hairline px-6 py-5">
        <div>
          <h2 id="class-guide-title" className="text-lg font-semibold tracking-tight text-ink">
            Nice Trademark Classes (1–45)
          </h2>
          <p className="mt-0.5 text-sm text-ink-secondary">
            Select any class to fill it into your filing form.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close class guide"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="border-b border-border-hairline px-6 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by number or industry (e.g. clothing, 5, software)"
              aria-label="Search trademark classes"
              className="block w-full min-h-[42px] rounded-md border border-border-hairline bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-navy focus:bg-surface focus:outline-none focus:ring-2 focus:ring-navy/20"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by class category"
            className="flex items-center gap-1 rounded-md bg-surface-muted p-1 shrink-0"
          >
            {(['all', 'Goods', 'Services'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setCategoryFilter(option)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === option
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {option === 'all' ? 'All (45)' : option}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-h-[55vh] overflow-y-auto px-3 py-2">
        {filteredClasses.length === 0 ? (
          <div className="px-3 py-10 text-center text-sm text-ink-secondary">
            No classes match “{query}”. Try searching a number from 1 to 45 or a product category.
          </div>
        ) : (
          <ul className="divide-y divide-border-hairline">
            {filteredClasses.map((item) => {
              const isSelected = selectedClass === item.number;
              return (
                <li key={item.number}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectClass(item.number);
                      onClose();
                    }}
                    className={`flex w-full items-start gap-4 rounded-md px-3 py-3 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-navy-tint' : 'hover:bg-canvas'
                    }`}
                  >
                    <span className="w-10 font-mono text-sm font-medium tabular-nums text-navy shrink-0">
                      {String(item.number).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-ink">
                        {item.shortTitle}
                        <span className="mx-1.5 text-ink-muted" aria-hidden="true">·</span>
                        <span className="text-xs font-normal text-ink-muted">
                          {item.category}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-ink-secondary">
                        {item.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </dialog>
  );
}

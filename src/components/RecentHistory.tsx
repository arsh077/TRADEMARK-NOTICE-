import { Check, Copy, Trash2 } from 'lucide-react';
import { getNiceClassInfo } from '../data/niceClasses';
import { formatHistoryTime, type NoticeHistoryEntry } from '../utils/historyStorage';
import type { NoticeType } from '../utils/noticeGenerator';

interface RecentHistoryProps {
  entries: NoticeHistoryEntry[];
  copiedKey: string | null;
  onLoadEntry: (entry: NoticeHistoryEntry) => void;
  onCopyEntry: (entry: NoticeHistoryEntry, type: NoticeType) => void;
  onRemoveEntry: (id: string) => void;
  onClearAll: () => void;
}

export function RecentHistory({
  entries,
  copiedKey,
  onLoadEntry,
  onCopyEntry,
  onRemoveEntry,
  onClearAll,
}: RecentHistoryProps) {
  return (
    <section
      id="recent"
      aria-labelledby="recent-heading"
      className="rounded-lg border border-border-hairline bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline px-6 py-5">
        <div>
          <h2 id="recent-heading" className="text-base font-semibold tracking-tight text-ink">
            Recent Notices
          </h2>
          <p className="mt-0.5 text-sm text-ink-secondary">
            Saved locally on this device whenever you copy a notice for quick re-use.
          </p>
        </div>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex min-h-[36px] items-center rounded-md px-3 py-1.5 text-xs font-medium text-ink-secondary hover:bg-error-tint hover:text-error transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Clear History
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="px-6 py-10 text-center">
          <p className="text-sm font-medium text-ink">No copied notices yet</p>
          <p className="mt-1 text-sm text-ink-secondary">
            Enter a brand name and class above, then tap Copy Notice on either template to save it here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-hairline text-xs font-medium text-ink-muted">
                <th className="px-6 py-3 font-medium">Brand Name</th>
                <th className="px-4 py-3 font-medium">Class</th>
                <th className="px-4 py-3 font-medium">Last Copied</th>
                <th className="px-6 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {entries.map((entry) => {
                const classInfo = getNiceClassInfo(entry.classNumber);
                const uniqueKey = `${entry.id}::unique`;
                const commonKey = `${entry.id}::common`;
                const isUniqueCopied = copiedKey === uniqueKey;
                const isCommonCopied = copiedKey === commonKey;

                return (
                  <tr
                    key={entry.id}
                    className="transition-colors hover:bg-canvas/70"
                  >
                    <td className="px-6 py-3.5 font-medium text-ink">
                      <button
                        type="button"
                        onClick={() => onLoadEntry(entry)}
                        className="text-left hover:text-navy hover:underline cursor-pointer"
                        aria-label={`Load ${entry.brandName} Class ${entry.classNumber} into form`}
                      >
                        {entry.brandName}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-ink-secondary">
                      <span className="font-mono tabular-nums text-ink">
                        {entry.classNumber}
                      </span>
                      {classInfo && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>{classInfo.shortTitle}</span>
                        </>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ink-muted whitespace-nowrap">
                      {entry.lastCopiedType === 'unique' ? 'Unique' : 'Common'}
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{formatHistoryTime(entry.copiedAt)}</span>
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onCopyEntry(entry, 'unique')}
                          aria-label={`Copy Unique notice for ${entry.brandName} Class ${entry.classNumber}`}
                          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isUniqueCopied
                              ? 'border-copied/30 bg-copied-tint text-copied'
                              : 'border-border-hairline bg-surface text-ink hover:border-navy/40 hover:bg-navy-tint'
                          }`}
                        >
                          {isUniqueCopied ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {isUniqueCopied ? 'Copied' : 'Unique'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onCopyEntry(entry, 'common')}
                          aria-label={`Copy Common notice for ${entry.brandName} Class ${entry.classNumber}`}
                          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isCommonCopied
                              ? 'border-copied/30 bg-copied-tint text-copied'
                              : 'border-border-hairline bg-surface text-ink hover:border-navy/40 hover:bg-navy-tint'
                          }`}
                        >
                          {isCommonCopied ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {isCommonCopied ? 'Copied' : 'Common'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveEntry(entry.id)}
                          aria-label={`Remove ${entry.brandName} Class ${entry.classNumber} from recent notices`}
                          className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-error-tint hover:text-error cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

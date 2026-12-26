import { Check, Copy } from 'lucide-react';
import type { GeneratedNotice, NoticeType } from '../utils/noticeGenerator';

interface NoticeCardProps {
  notice: GeneratedNotice;
  isReady: boolean;
  isCopied: boolean;
  copyError: boolean;
  onCopy: (type: NoticeType) => void;
}

export function NoticeCard({
  notice,
  isReady,
  isCopied,
  copyError,
  onCopy,
}: NoticeCardProps) {
  return (
    <article
      aria-labelledby={`notice-heading-${notice.type}`}
      className="flex h-full flex-col rounded-lg border border-border-hairline bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-hairline pb-3.5">
        <div className="min-w-0">
          <p className="text-xs text-ink-muted">
            {notice.type === 'unique' ? 'Template 01 · Unique declaration' : 'Template 02 · Common declaration'}
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{notice.wordCount} words</span>
          </p>
          <h3
            id={`notice-heading-${notice.type}`}
            className="mt-0.5 text-lg font-semibold tracking-tight text-ink"
          >
            {notice.label}
          </h3>
          <p className="mt-0.5 text-sm text-ink-secondary">{notice.subtitle}</p>
        </div>

        <button
          type="button"
          disabled={!isReady}
          onClick={() => onCopy(notice.type)}
          aria-label={isCopied ? `${notice.label} copied` : `Copy ${notice.label}`}
          className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            !isReady
              ? 'cursor-not-allowed border border-border-hairline bg-surface-muted text-ink-muted'
              : isCopied
              ? 'cursor-pointer border border-copied/30 bg-copied-tint text-copied'
              : 'cursor-pointer bg-navy text-white hover:bg-navy-hover'
          }`}
        >
          {isCopied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              Copy Notice
            </>
          )}
        </button>
      </div>

      <div
        data-testid={`notice-preview-${notice.type}`}
        className={`mt-4 flex-1 text-[14.5px] leading-[1.62] ${
          isReady ? 'text-ink' : 'text-ink-secondary'
        }`}
      >
        <p className="select-text">
          {notice.segments.map((segment, index) => {
            if (segment.highlight) {
              return (
                <mark
                  key={index}
                  className={
                    isReady
                      ? 'rounded-[3px] bg-navy-tint px-0.5 font-medium text-navy'
                      : 'rounded-[3px] bg-surface-muted px-0.5 font-medium text-ink-muted'
                  }
                >
                  {segment.text}
                </mark>
              );
            }
            return <span key={index}>{segment.text}</span>;
          })}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 border-t border-border-hairline pt-3 text-xs text-ink-muted">
        {copyError ? (
          <span role="alert" className="font-medium text-error">
            Clipboard blocked — select the text above and press Ctrl+C / Cmd+C.
          </span>
        ) : isCopied ? (
          <span role="status" className="font-medium text-copied">
            Ready to paste into WhatsApp, email, or CRM.
          </span>
        ) : !isReady ? (
          <span>Enter a brand name and class (1–45) to enable 1-tap copy.</span>
        ) : (
          <span>Spelling and grammar verified · Plain text format</span>
        )}
        <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
          {notice.charCount} chars
        </span>
      </div>
    </article>
  );
}

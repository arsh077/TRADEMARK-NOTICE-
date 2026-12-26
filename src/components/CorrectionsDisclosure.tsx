import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { GRAMMAR_CORRECTIONS } from '../utils/noticeGenerator';

export function CorrectionsDisclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="corrections"
      aria-labelledby="corrections-heading"
      className="rounded-lg border border-border-hairline bg-surface"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="corrections-panel"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-canvas/60 cursor-pointer"
      >
        <div>
          <h2 id="corrections-heading" className="text-base font-semibold tracking-tight text-ink">
            Spelling &amp; Grammar Corrections Applied
          </h2>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {GRAMMAR_CORRECTIONS.length} wording fixes applied across both original notice drafts
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-navy whitespace-nowrap shrink-0">
          {isOpen ? 'Hide' : 'View changes'}
          {isOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <div
          id="corrections-panel"
          className="border-t border-border-hairline px-6 py-4"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-hairline text-xs font-medium text-ink-muted">
                  <th className="py-2.5 pr-4 font-medium">Notice</th>
                  <th className="py-2.5 pr-4 font-medium">Original phrase</th>
                  <th className="py-2.5 pr-4 font-medium">Corrected phrase</th>
                  <th className="py-2.5 font-medium">Why changed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-hairline">
                {GRAMMAR_CORRECTIONS.map((fix, idx) => (
                  <tr key={idx}>
                    <td className="py-3 pr-4 align-top text-xs font-medium text-ink-secondary whitespace-nowrap">
                      {fix.noticeType}
                    </td>
                    <td className="py-3 pr-4 align-top text-ink-muted">
                      {fix.original}
                    </td>
                    <td className="py-3 pr-4 align-top font-medium text-ink">
                      {fix.corrected}
                    </td>
                    <td className="py-3 align-top text-ink-secondary">
                      {fix.reason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

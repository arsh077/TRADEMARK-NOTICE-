import { useRef } from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { getNiceClassInfo } from '../data/niceClasses';
import { SAMPLE_PRESETS, type ValidationErrors } from '../utils/noticeGenerator';

interface NoticeFormProps {
  brandName: string;
  classInput: string;
  keepOriginalCase: boolean;
  classNumber: number | null;
  errors: ValidationErrors;
  onBrandChange: (value: string) => void;
  onClassChange: (value: string) => void;
  onToggleKeepCase: (checked: boolean) => void;
  onApplyPreset: (brandName: string, classInput: string) => void;
  onReset: () => void;
  onOpenClassGuide: () => void;
}

export function NoticeForm({
  brandName,
  classInput,
  keepOriginalCase,
  classNumber,
  errors,
  onBrandChange,
  onClassChange,
  onToggleKeepCase,
  onApplyPreset,
  onReset,
  onOpenClassGuide,
}: NoticeFormProps) {
  const brandInputRef = useRef<HTMLInputElement>(null);
  const classInfo = getNiceClassInfo(classNumber);
  const hasAnyValue = brandName.trim().length > 0 || classInput.trim().length > 0;

  return (
    <section
      aria-labelledby="form-heading"
      className="rounded-lg border border-border-hairline bg-surface p-5 sm:p-6"
    >
      <div className="border-b border-border-hairline pb-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="form-heading" className="text-lg font-semibold tracking-tight text-ink">
            Filing Details
          </h2>
          {hasAnyValue && (
            <button
              type="button"
              onClick={() => {
                onReset();
                brandInputRef.current?.focus();
              }}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Clear brand name and class"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          )}
        </div>
        <p className="mt-1 text-sm text-ink-secondary">
          Enter only the brand name and trademark class to update both notices instantly.
        </p>
      </div>

      <form
        className="mt-5 space-y-4"
        onSubmit={(e) => e.preventDefault()}
        noValidate
      >
        <div>
          <label
            htmlFor="brand-name-input"
            className="block text-sm font-medium text-ink"
          >
            Brand Name
          </label>
          <input
            ref={brandInputRef}
            id="brand-name-input"
            name="brandName"
            type="text"
            autoComplete="off"
            spellCheck={false}
            placeholder="e.g. EYVO"
            value={brandName}
            onChange={(e) => onBrandChange(e.target.value)}
            aria-invalid={errors.brandName ? 'true' : 'false'}
            aria-describedby={errors.brandName ? 'brand-name-error' : 'brand-name-help'}
            className={`mt-1.5 block w-full min-h-[46px] rounded-md border bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-navy/20 ${
              errors.brandName
                ? 'border-error focus:border-error focus:ring-error/20'
                : 'border-border-hairline focus:border-navy'
            }`}
          />
          {errors.brandName ? (
            <p id="brand-name-error" role="alert" className="mt-1.5 text-xs font-medium text-error">
              {errors.brandName}
            </p>
          ) : (
            <p id="brand-name-help" className="mt-1.5 text-xs text-ink-muted">
              {keepOriginalCase
                ? 'Appears in notices exactly as typed.'
                : 'Automatically formatted in UPPERCASE inside notices.'}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="trademark-class-input"
              className="block text-sm font-medium text-ink"
            >
              Trademark Class
            </label>
            <button
              type="button"
              onClick={onOpenClassGuide}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-navy hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Browse 1–45
            </button>
          </div>
          <input
            id="trademark-class-input"
            name="trademarkClass"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="e.g. 25"
            value={classInput}
            onChange={(e) => onClassChange(e.target.value)}
            aria-invalid={errors.classInput ? 'true' : 'false'}
            aria-describedby={errors.classInput ? 'class-error' : 'class-help'}
            className={`mt-1.5 block w-full min-h-[46px] rounded-md border bg-surface px-3.5 py-2.5 font-mono text-base tabular-nums text-ink placeholder:font-sans placeholder:text-ink-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-navy/20 ${
              errors.classInput
                ? 'border-error focus:border-error focus:ring-error/20'
                : 'border-border-hairline focus:border-navy'
            }`}
          />
          {errors.classInput ? (
            <p id="class-error" role="alert" className="mt-1.5 text-xs font-medium text-error">
              {errors.classInput}
            </p>
          ) : classInfo ? (
            <p id="class-help" className="mt-1.5 text-xs text-ink-secondary">
              <span className="font-medium text-ink">Class {classInfo.number}</span>
              <span aria-hidden="true"> · </span>
              <span>{classInfo.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{classInfo.shortTitle}</span>
            </p>
          ) : (
            <p id="class-help" className="mt-1.5 text-xs text-ink-muted">
              Nice Classification number from 1 to 45.
            </p>
          )}
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 pt-0.5 text-sm text-ink-secondary select-none">
          <input
            type="checkbox"
            checked={keepOriginalCase}
            onChange={(e) => onToggleKeepCase(e.target.checked)}
            className="h-4 w-4 rounded border-border-hairline accent-navy"
          />
          Keep exact letter casing for brand name
        </label>
      </form>

      <div className="mt-5 border-t border-border-hairline pt-4">
        <p className="text-xs font-medium text-ink-muted">Quick examples</p>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={`${preset.brandName}-${preset.classInput}`}
              type="button"
              onClick={() => onApplyPreset(preset.brandName, preset.classInput)}
              className="flex min-h-[40px] w-full items-center justify-between gap-2 rounded-md border border-border-hairline bg-canvas px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-navy/40 hover:bg-navy-tint whitespace-nowrap cursor-pointer"
            >
              <span>{preset.brandName}</span>
              <span className="font-mono tabular-nums text-ink-secondary">Class {preset.classInput}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

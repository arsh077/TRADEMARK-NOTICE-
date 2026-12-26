import { useEffect, useMemo, useRef, useState } from 'react';
import { ClassGuideModal } from './components/ClassGuideModal';
import { CorrectionsDisclosure } from './components/CorrectionsDisclosure';
import { Header } from './components/Header';
import { NoticeCard } from './components/NoticeCard';
import { NoticeForm } from './components/NoticeForm';
import { RecentHistory } from './components/RecentHistory';
import { copyTextToClipboard } from './utils/clipboard';
import {
  clearNoticeHistory,
  loadNoticeHistory,
  removeHistoryEntry,
  upsertHistoryEntry,
  type NoticeHistoryEntry,
} from './utils/historyStorage';
import { generateBothNotices, type NoticeType } from './utils/noticeGenerator';

export default function App() {
  const [brandName, setBrandName] = useState('');
  const [classInput, setClassInput] = useState('');
  const [keepOriginalCase, setKeepOriginalCase] = useState(false);
  const [isClassGuideOpen, setIsClassGuideOpen] = useState(false);

  const [history, setHistory] = useState<NoticeHistoryEntry[]>(() => loadNoticeHistory());
  const [copiedNotice, setCopiedNotice] = useState<NoticeType | null>(null);
  const [copyErrorNotice, setCopyErrorNotice] = useState<NoticeType | null>(null);
  const [copiedHistoryKey, setCopiedHistoryKey] = useState<string | null>(null);

  const noticeTimerRef = useRef<number | null>(null);
  const historyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
      if (historyTimerRef.current) window.clearTimeout(historyTimerRef.current);
    };
  }, []);

  const generated = useMemo(
    () =>
      generateBothNotices({
        brandName,
        classInput,
        keepOriginalCase,
      }),
    [brandName, classInput, keepOriginalCase]
  );

  const handleReset = () => {
    setBrandName('');
    setClassInput('');
    setKeepOriginalCase(false);
    setCopiedNotice(null);
    setCopyErrorNotice(null);
  };

  const handleApplyPreset = (presetBrand: string, presetClass: string) => {
    setBrandName(presetBrand);
    setClassInput(presetClass);
    setKeepOriginalCase(false);
    setCopiedNotice(null);
    setCopyErrorNotice(null);
  };

  const handleCopyNotice = async (type: NoticeType) => {
    if (!generated.isValid || generated.classNumber === null) return;
    const text = type === 'unique' ? generated.unique.plainText : generated.common.plainText;
    const ok = await copyTextToClipboard(text);

    if (!ok) {
      setCopyErrorNotice(type);
      setCopiedNotice(null);
      return;
    }

    setCopyErrorNotice(null);
    setCopiedNotice(type);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setCopiedNotice((current) => (current === type ? null : current));
    }, 2200);

    setHistory((prev) =>
      upsertHistoryEntry(prev, {
        brandName: generated.brandDisplay,
        classNumber: generated.classNumber!,
        keepOriginalCase,
        lastCopiedType: type,
      })
    );
  };

  const handleCopyHistoryEntry = async (entry: NoticeHistoryEntry, type: NoticeType) => {
    const result = generateBothNotices({
      brandName: entry.brandName,
      classInput: String(entry.classNumber),
      keepOriginalCase: entry.keepOriginalCase,
    });
    const text = type === 'unique' ? result.unique.plainText : result.common.plainText;
    const ok = await copyTextToClipboard(text);
    if (!ok) return;

    const key = `${entry.id}::${type}`;
    setCopiedHistoryKey(key);
    if (historyTimerRef.current) window.clearTimeout(historyTimerRef.current);
    historyTimerRef.current = window.setTimeout(() => {
      setCopiedHistoryKey((current) => (current === key ? null : current));
    }, 2200);

    setHistory((prev) =>
      upsertHistoryEntry(prev, {
        brandName: entry.brandName,
        classNumber: entry.classNumber,
        keepOriginalCase: entry.keepOriginalCase,
        lastCopiedType: type,
      })
    );
  };

  const handleLoadHistoryEntry = (entry: NoticeHistoryEntry) => {
    setBrandName(entry.brandName);
    setClassInput(String(entry.classNumber));
    setKeepOriginalCase(entry.keepOriginalCase);
    setCopiedNotice(null);
    setCopyErrorNotice(null);
    const generatorEl = document.getElementById('generator');
    generatorEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header
        onNewNotice={handleReset}
        onOpenClassGuide={() => setIsClassGuideOpen(true)}
        historyCount={history.length}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
        <div className="max-w-2xl">
          <h1 className="text-[clamp(1.65rem,2.6vw,2.1rem)] font-bold leading-[1.15] tracking-tight text-ink">
            Trademark TM-C Verification Notices
          </h1>
          <p className="mt-1.5 text-[15px] leading-relaxed text-ink-secondary">
            Enter a brand name and class once to generate both spelling-corrected notices—Unique Name and Common Name—ready for 1-tap copying.
          </p>
        </div>

        <div
          id="generator"
          className="mt-6 grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-7"
        >
          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <NoticeForm
              brandName={brandName}
              classInput={classInput}
              keepOriginalCase={keepOriginalCase}
              classNumber={generated.classNumber}
              errors={generated.errors}
              onBrandChange={(value) => {
                setBrandName(value);
                setCopyErrorNotice(null);
              }}
              onClassChange={(value) => {
                setClassInput(value);
                setCopyErrorNotice(null);
              }}
              onToggleKeepCase={setKeepOriginalCase}
              onApplyPreset={handleApplyPreset}
              onReset={handleReset}
              onOpenClassGuide={() => setIsClassGuideOpen(true)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:col-span-8">
            <NoticeCard
              notice={generated.unique}
              isReady={generated.isValid}
              isCopied={copiedNotice === 'unique'}
              copyError={copyErrorNotice === 'unique'}
              onCopy={handleCopyNotice}
            />

            <NoticeCard
              notice={generated.common}
              isReady={generated.isValid}
              isCopied={copiedNotice === 'common'}
              copyError={copyErrorNotice === 'common'}
              onCopy={handleCopyNotice}
            />
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <CorrectionsDisclosure />
          <RecentHistory
            entries={history}
            copiedKey={copiedHistoryKey}
            onLoadEntry={handleLoadHistoryEntry}
            onCopyEntry={handleCopyHistoryEntry}
            onRemoveEntry={(id) => setHistory((prev) => removeHistoryEntry(prev, id))}
            onClearAll={() => setHistory(clearNoticeHistory())}
          />
        </div>
      </main>

      <footer className="border-t border-border-hairline bg-surface">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>MarkNotice · Trademark notice drafting utility</span>
          <span>All entries stay stored privately in your browser.</span>
        </div>
      </footer>

      <ClassGuideModal
        isOpen={isClassGuideOpen}
        selectedClass={generated.classNumber}
        onClose={() => setIsClassGuideOpen(false)}
        onSelectClass={(num) => setClassInput(String(num))}
      />
    </div>
  );
}

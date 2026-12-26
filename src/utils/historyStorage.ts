import type { NoticeType } from './noticeGenerator';

export interface NoticeHistoryEntry {
  id: string;
  brandName: string;
  classNumber: number;
  keepOriginalCase: boolean;
  lastCopiedType: NoticeType;
  copiedAt: string;
}

const STORAGE_KEY = 'marknotice_history_v1';
const MAX_HISTORY_ITEMS = 20;

export function loadNoticeHistory(): NoticeHistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is NoticeHistoryEntry =>
        typeof item?.id === 'string' &&
        typeof item?.brandName === 'string' &&
        typeof item?.classNumber === 'number' &&
        item.classNumber >= 1 &&
        item.classNumber <= 45 &&
        (item.lastCopiedType === 'unique' || item.lastCopiedType === 'common') &&
        typeof item?.copiedAt === 'string'
    );
  } catch {
    return [];
  }
}

export function saveNoticeHistory(entries: NoticeHistoryEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_HISTORY_ITEMS)));
  } catch {
    // Ignore storage quota errors in restricted browsing modes.
  }
}

export function upsertHistoryEntry(
  current: NoticeHistoryEntry[],
  entry: Omit<NoticeHistoryEntry, 'id' | 'copiedAt'>
): NoticeHistoryEntry[] {
  const id = `${entry.brandName.toLowerCase()}::${entry.classNumber}`;
  const updated: NoticeHistoryEntry = {
    ...entry,
    id,
    copiedAt: new Date().toISOString(),
  };
  const next = [updated, ...current.filter((item) => item.id !== id)].slice(0, MAX_HISTORY_ITEMS);
  saveNoticeHistory(next);
  return next;
}

export function removeHistoryEntry(current: NoticeHistoryEntry[], id: string): NoticeHistoryEntry[] {
  const next = current.filter((item) => item.id !== id);
  saveNoticeHistory(next);
  return next;
}

export function clearNoticeHistory(): NoticeHistoryEntry[] {
  saveNoticeHistory([]);
  return [];
}

export function formatHistoryTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

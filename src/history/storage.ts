import type { HistoryItem } from '../shared/types';

const KEY = 'ai-code-explainer:history';
const MAX_ITEMS = 30;

/**
 * Read history items from localStorage. Safe on the server (returns []).
 */
export function loadHistory(): HistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as HistoryItem[]) : [];
  } catch {
    return [];
  }
}

export function saveHistory(items: HistoryItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    const trimmed = items.slice(0, MAX_ITEMS);
    window.localStorage.setItem(KEY, JSON.stringify(trimmed));
  } catch {
    // Quota / privacy mode — ignore.
  }
}

export function addHistoryItem(item: HistoryItem): HistoryItem[] {
  const next = [item, ...loadHistory()].slice(0, MAX_ITEMS);
  saveHistory(next);
  return next;
}

export function clearHistory(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(KEY);
}

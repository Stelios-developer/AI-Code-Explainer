'use client';

import { Clock, History as HistoryIcon, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ActionType, HistoryItem } from '@/shared/types';
import { formatDate } from '@/shared/utils';
import { Button } from '../shared/ui/button';

interface HistorySidebarProps {
  items: HistoryItem[];
  open: boolean;
  onClose: () => void;
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

const actionLabels: Record<ActionType, string> = {
  explain: 'Explain',
  bugs: 'Find Bugs',
  improve: 'Improve',
  refactor: 'Refactor',
  comments: 'Comments',
  docs: 'Docs',
  beginner: 'Beginner',
};

export function HistorySidebar({
  items,
  open,
  onClose,
  onSelect,
  onClear,
}: HistorySidebarProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm z-40 glass-strong border-l border-white/10 flex flex-col"
          >
            <div className="h-16 flex items-center justify-between px-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <HistoryIcon className="h-4 w-4 text-violet-400" />
                <h2 className="text-sm font-semibold text-gray-100">History</h2>
                <span className="text-xs text-gray-500">({items.length})</span>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close history">
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 overflow-auto scrollbar-thin p-2 space-y-1.5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400 text-sm">
                  <Clock className="h-8 w-8 mb-2 opacity-40" />
                  No analyses yet.
                </div>
              ) : (
                items.map((it) => (
                  <button
                    key={it.id}
                    onClick={() => onSelect(it)}
                    className="w-full text-left rounded-lg border border-white/5 hover:border-violet-500/30 bg-white/[0.02] hover:bg-white/5 px-3 py-2.5 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-xs font-medium text-violet-300">
                        {actionLabels[it.action]}
                      </span>
                      <span className="text-[10px] text-gray-500">
                        {formatDate(it.timestamp)}
                      </span>
                    </div>
                    <div className="text-[10px] text-gray-500 mb-1 uppercase tracking-wider">
                      {it.language}
                    </div>
                    <div className="text-xs text-gray-300 line-clamp-2 font-mono break-all">
                      {it.code.slice(0, 140)}
                      {it.code.length > 140 && '…'}
                    </div>
                  </button>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-3 border-t border-white/5">
                <Button
                  variant="danger"
                  className="w-full"
                  onClick={() => {
                    if (confirm('Delete all history? This cannot be undone.')) onClear();
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear All History
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

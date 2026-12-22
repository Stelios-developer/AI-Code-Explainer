'use client';

import { Sparkles } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-8">
      <div className="relative mb-5">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-blue-500 blur-2xl opacity-30 rounded-full" />
        <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-violet-900/50">
          <Sparkles className="h-8 w-8 text-white" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-gray-100 mb-1.5">Ready to analyze your code</h3>
      <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
        Paste your code, choose a language, then pick an action above. Press{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-xs">Ctrl</kbd> +{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-xs">Enter</kbd> to repeat the last
        action.
      </p>
    </div>
  );
}

'use client';

import { Plus, Sparkles, Github } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onNewAnalysis: () => void;
}

export function Header({ onNewAnalysis }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 glass-strong border-b border-white/5">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative h-9 w-9 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-900/40 flex-shrink-0">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight min-w-0">
            <div className="text-base sm:text-lg font-semibold gradient-text truncate">
              AI Code Explainer
            </div>
            <div className="text-[11px] sm:text-xs text-gray-400 truncate">
              Understand, debug and improve code with AI
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <Button variant="gradient" size="md" onClick={onNewAnalysis}>
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New Analysis</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

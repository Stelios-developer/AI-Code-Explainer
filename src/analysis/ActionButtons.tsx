'use client';

import {
  BookOpen,
  Bug,
  Sparkles,
  Wand2,
  MessageSquareCode,
  FileText,
  GraduationCap,
} from 'lucide-react';
import type { ActionType } from '@/shared/types';
import { cn } from '@/shared/utils';

interface ActionButtonsProps {
  selected: ActionType | null;
  onSelect: (action: ActionType) => void;
  disabled?: boolean;
}

interface ActionItem {
  id: ActionType;
  label: string;
  icon: React.ReactNode;
  description: string;
}

const actions: ActionItem[] = [
  { id: 'explain',  label: 'Explain Code',         icon: <BookOpen className="h-4 w-4" />,         description: 'Detailed walkthrough' },
  { id: 'bugs',     label: 'Find Bugs',            icon: <Bug className="h-4 w-4" />,              description: 'Issues and risks' },
  { id: 'improve',  label: 'Improve Code',         icon: <Sparkles className="h-4 w-4" />,         description: 'Suggestions & polish' },
  { id: 'refactor', label: 'Refactor Code',        icon: <Wand2 className="h-4 w-4" />,            description: 'Cleaner version' },
  { id: 'comments', label: 'Add Comments',         icon: <MessageSquareCode className="h-4 w-4" />,description: 'Inline comments' },
  { id: 'docs',     label: 'Generate Docs',        icon: <FileText className="h-4 w-4" />,         description: 'API documentation' },
  { id: 'beginner', label: 'Explain (Beginner)',   icon: <GraduationCap className="h-4 w-4" />,    description: 'In simple terms' },
];

export function ActionButtons({ selected, onSelect, disabled }: ActionButtonsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
      {actions.map((a) => {
        const isActive = selected === a.id;
        return (
          <button
            key={a.id}
            disabled={disabled}
            onClick={() => onSelect(a.id)}
            className={cn(
              'group relative rounded-lg border px-3 py-2.5 text-left transition-all duration-200',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50',
              'active:scale-[0.98]',
              isActive
                ? 'border-violet-500/50 bg-gradient-to-br from-violet-600/25 to-blue-600/20 shadow-lg shadow-violet-900/30'
                : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'
            )}
          >
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors',
                  isActive
                    ? 'bg-violet-500/30 text-violet-200'
                    : 'bg-white/5 text-gray-300 group-hover:text-violet-300'
                )}
              >
                {a.icon}
              </span>
              <span
                className={cn(
                  'text-sm font-medium truncate',
                  isActive ? 'text-white' : 'text-gray-200'
                )}
              >
                {a.label}
              </span>
            </div>
            <div className="mt-1 text-[11px] text-gray-400 ml-9 truncate">{a.description}</div>
          </button>
        );
      })}
    </div>
  );
}

'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, XCircle, Info } from 'lucide-react';
import { cn } from '@/shared/utils';

type ToastVariant = 'success' | 'error' | 'info';

interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface Toast extends Required<Pick<ToastInput, 'title' | 'variant'>> {
  id: number;
  description?: string;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>');
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((input: ToastInput) => {
    const id = Date.now() + Math.random();
    const next: Toast = {
      id,
      title: input.title,
      description: input.description,
      variant: input.variant ?? 'info',
    };
    setToasts((prev) => [...prev, next]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast }: { toast: Toast }) {
  const Icon =
    toast.variant === 'success' ? CheckCircle2 : toast.variant === 'error' ? XCircle : Info;
  const color =
    toast.variant === 'success'
      ? 'text-emerald-400 border-emerald-500/30'
      : toast.variant === 'error'
        ? 'text-rose-400 border-rose-500/30'
        : 'text-blue-400 border-blue-500/30';
  return (
    <div
      className={cn(
        'glass-strong rounded-lg p-3 flex items-start gap-3 animate-fade-in shadow-xl shadow-black/40 border pointer-events-auto',
        color
      )}
    >
      <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-gray-100">{toast.title}</div>
        {toast.description && (
          <div className="text-xs text-gray-400 mt-0.5">{toast.description}</div>
        )}
      </div>
    </div>
  );
}

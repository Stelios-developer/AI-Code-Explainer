'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FileCode2, History as HistoryIcon, Trash2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { CodeEditor } from '@/components/CodeEditor';
import { LanguageSelector } from '@/components/LanguageSelector';
import { ActionButtons } from '@/components/ActionButtons';
import { OutputPanel } from '@/components/OutputPanel';
import { EmptyState } from '@/components/EmptyState';
import { LoadingState } from '@/components/LoadingState';
import { HistorySidebar } from '@/components/HistorySidebar';
import { Button } from '@/components/ui/button';
import { ToastProvider, useToast } from '@/components/ui/toast';
import type { ActionType, HistoryItem, Language } from '@/lib/types';
import { addHistoryItem, clearHistory, loadHistory } from '@/lib/storage';

const SAMPLES: Partial<Record<Language, string>> = {
  javascript: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));`,
  typescript: `type User = { id: number; name: string };

function greet(user: User): string {
  return \`Hello, \${user.name}!\`;
}

console.log(greet({ id: 1, name: 'Stelios' }));`,
  python: `def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(10))`,
  java: `public class Main {
    public static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        System.out.println(fib(10));
    }
}`,
  c: `#include <stdio.h>

int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    printf("%d\\n", fib(10));
    return 0;
}`,
  cpp: `#include <iostream>

int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    std::cout << fib(10) << std::endl;
}`,
  sql: `SELECT u.name, COUNT(o.id) AS total_orders
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.name
ORDER BY total_orders DESC;`,
  html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Hello</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
  </body>
</html>`,
  css: `.button {
  background: linear-gradient(90deg, #8b5cf6, #3b82f6);
  color: white;
  padding: 0.6rem 1.2rem;
  border-radius: 0.5rem;
  transition: transform 0.15s ease;
}

.button:hover {
  transform: translateY(-1px);
}`,
  jsx: `function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count is {count}
    </button>
  );
}`,
};

function PageInner() {
  const [code, setCode] = useState<string>(SAMPLES.javascript ?? '');
  const [language, setLanguage] = useState<Language>('javascript');
  const [action, setAction] = useState<ActionType | null>(null);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const lastActionRef = useRef<ActionType | null>(null);
  const { toast } = useToast();

  // Load history once on mount.
  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const runAnalysis = useCallback(
    async (actionToRun: ActionType) => {
      if (!code.trim()) {
        toast({ variant: 'error', title: 'Add some code first' });
        return;
      }
      setAction(actionToRun);
      lastActionRef.current = actionToRun;
      setLoading(true);
      setError('');
      setResult('');
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, language, action: actionToRun }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Analysis failed');
        }
        const text: string = data.result;
        setResult(text);

        const item: HistoryItem = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          language,
          action: actionToRun,
          code,
          result: text,
          timestamp: Date.now(),
        };
        setHistory(addHistoryItem(item));
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Something went wrong';
        setError(message);
        toast({ variant: 'error', title: 'Analysis failed', description: message });
      } finally {
        setLoading(false);
      }
    },
    [code, language, toast]
  );

  // Ctrl/Cmd+Enter — repeat last action (or run "explain" by default).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        const next = lastActionRef.current ?? 'explain';
        runAnalysis(next);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [runAnalysis]);

  function newAnalysis() {
    setCode('');
    setResult('');
    setError('');
    setAction(null);
    toast({ variant: 'info', title: 'Cleared workspace' });
  }

  function loadSample() {
    setCode(SAMPLES[language] ?? '');
    toast({ variant: 'info', title: 'Sample loaded' });
  }

  function clearInput() {
    setCode('');
  }

  function clearOutput() {
    setResult('');
    setError('');
    setAction(null);
  }

  function handleHistorySelect(item: HistoryItem) {
    setLanguage(item.language);
    setCode(item.code);
    setResult(item.result);
    setAction(item.action);
    setError('');
    setHistoryOpen(false);
    toast({ variant: 'info', title: 'Loaded from history' });
  }

  const charCount = useMemo(() => code.length, [code]);
  const lineCount = useMemo(() => code.split('\n').length, [code]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNewAnalysis={newAnalysis} />

      <main className="flex-1 max-w-screen-2xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* Left: editor + actions */}
          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <LanguageSelector value={language} onChange={setLanguage} />
              <div className="flex items-center gap-2 flex-wrap">
                <Button variant="outline" size="sm" onClick={loadSample}>
                  <FileCode2 className="h-3.5 w-3.5" />
                  Sample
                </Button>
                <Button variant="ghost" size="sm" onClick={clearInput} disabled={!code}>
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setHistoryOpen(true)}>
                  <HistoryIcon className="h-3.5 w-3.5" />
                  History
                  {history.length > 0 && (
                    <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500/20 text-violet-300 text-[10px] px-1.5">
                      {history.length}
                    </span>
                  )}
                </Button>
              </div>
            </div>

            <div className="glass rounded-xl overflow-hidden h-[360px] sm:h-[420px] lg:h-[520px]">
              <CodeEditor value={code} onChange={setCode} language={language} />
            </div>

            <div className="flex items-center justify-between text-[11px] text-gray-500">
              <span>
                {lineCount} line{lineCount === 1 ? '' : 's'} • {charCount} characters
              </span>
              <span>{action ? `Action: ${action}` : 'No action selected'}</span>
            </div>

            <ActionButtons
              selected={action}
              onSelect={runAnalysis}
              disabled={loading || !code.trim()}
            />

            <div className="text-[11px] text-gray-500 text-center pt-1">
              Tip: press <kbd className="px-1.5 py-0.5 rounded bg-white/10">Ctrl</kbd> +{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10">Enter</kbd> to repeat the last
              action.
            </div>
          </section>

          {/* Right: output */}
          <section className="glass rounded-xl p-4 sm:p-5 h-[420px] sm:h-[520px] lg:h-[680px] flex flex-col min-h-0">
            {loading ? (
              <LoadingState />
            ) : error ? (
              <ErrorState message={error} onRetry={() => action && runAnalysis(action)} />
            ) : result ? (
              <OutputPanel result={result} onClear={clearOutput} />
            ) : (
              <EmptyState />
            )}
          </section>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-gray-500">
        Built with Next.js, TypeScript and AI
      </footer>

      <HistorySidebar
        items={history}
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onSelect={handleHistorySelect}
        onClear={() => {
          clearHistory();
          setHistory([]);
          toast({ variant: 'success', title: 'History cleared' });
        }}
      />
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center p-6">
      <div className="rounded-full h-12 w-12 bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mb-3">
        <span className="text-rose-300 text-xl font-bold">!</span>
      </div>
      <h3 className="text-sm font-semibold text-rose-200 mb-1">Something went wrong</h3>
      <p className="text-xs text-gray-400 max-w-xs break-words">{message}</p>
      <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

export default function Page() {
  return (
    <ToastProvider>
      <PageInner />
    </ToastProvider>
  );
}

'use client';

import dynamic from 'next/dynamic';
import type { Language } from '@/shared/types';

// Monaco needs the browser, so dynamically import it without SSR.
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center text-gray-500 text-sm">
      Loading editor…
    </div>
  ),
});

interface CodeEditorProps {
  value: string;
  onChange: (val: string) => void;
  language: Language;
}

const monacoLangMap: Record<Language, string> = {
  javascript: 'javascript',
  typescript: 'typescript',
  python: 'python',
  java: 'java',
  c: 'c',
  cpp: 'cpp',
  sql: 'sql',
  html: 'html',
  css: 'css',
  jsx: 'javascript',
};

export function CodeEditor({ value, onChange, language }: CodeEditorProps) {
  return (
    <MonacoEditor
      height="100%"
      language={monacoLangMap[language]}
      value={value}
      theme="vs-dark"
      onChange={(v) => onChange(v ?? '')}
      options={{
        minimap: { enabled: false },
        fontSize: 13,
        fontFamily: 'ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace',
        fontLigatures: true,
        lineNumbers: 'on',
        smoothScrolling: true,
        scrollBeyondLastLine: false,
        wordWrap: 'on',
        padding: { top: 16, bottom: 16 },
        renderLineHighlight: 'gutter',
        automaticLayout: true,
        tabSize: 2,
        roundedSelection: true,
        cursorBlinking: 'smooth',
        cursorSmoothCaretAnimation: 'on',
      }}
    />
  );
}

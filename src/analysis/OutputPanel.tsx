'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { motion } from 'framer-motion';
import { Button } from '../shared/ui/button';
import { useToast } from '../shared/ui/toast';

interface OutputPanelProps {
  result: string;
  onClear: () => void;
}

/** Pull the first fenced code block out of a markdown string, if any. */
function extractFirstCodeBlock(md: string): string | null {
  const m = md.match(/```[\w-]*\n([\s\S]*?)```/);
  return m ? m[1].trimEnd() : null;
}

export function OutputPanel({ result, onClear }: OutputPanelProps) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const { toast } = useToast();

  const firstCode = useMemo(() => extractFirstCodeBlock(result), [result]);

  async function copy(text: string, kind: 'all' | 'code') {
    try {
      await navigator.clipboard.writeText(text);
      if (kind === 'all') {
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 1500);
        toast({ variant: 'success', title: 'Explanation copied' });
      } else {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 1500);
        toast({ variant: 'success', title: 'Code copied' });
      }
    } catch {
      toast({ variant: 'error', title: 'Could not copy to clipboard' });
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col min-h-0"
    >
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <h2 className="text-sm font-semibold text-gray-200">AI Output</h2>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={() => copy(result, 'all')}>
            {copiedAll ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>Copy Explanation</span>
          </Button>
          {firstCode && (
            <Button variant="outline" size="sm" onClick={() => copy(firstCode, 'code')}>
              {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>Copy Code</span>
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onClear}>
            <Trash2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Clear</span>
          </Button>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-auto scrollbar-thin pr-1 markdown">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            // Avoid a wrapping <pre> so SyntaxHighlighter handles its own block.
            pre: ({ children }) => <>{children}</>,
            code: ({ className, children, ...rest }) => {
              const match = /language-(\w+)/.exec(className || '');
              const text = String(children).replace(/\n$/, '');
              const isBlock = Boolean(match) || text.includes('\n');
              if (isBlock) {
                return (
                  <SyntaxHighlighter
                    language={match?.[1] ?? 'text'}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    style={oneDark as any}
                    PreTag="div"
                    customStyle={{
                      margin: '0.5rem 0',
                      fontSize: '0.85rem',
                      borderRadius: '0.5rem',
                      background: '#0f0f1c',
                    }}
                  >
                    {text}
                  </SyntaxHighlighter>
                );
              }
              return (
                <code className={className} {...rest}>
                  {children}
                </code>
              );
            },
          }}
        >
          {result}
        </ReactMarkdown>
      </div>
    </motion.div>
  );
}

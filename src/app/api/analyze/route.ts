import { NextResponse, type NextRequest } from 'next/server';
import { callAI } from '@/analysis/ai';
import type { AnalyzeRequest } from '@/shared/types';

// Use Node runtime so we can read env vars and use fetch with longer timeouts.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const ALLOWED_ACTIONS = new Set([
  'explain',
  'bugs',
  'improve',
  'refactor',
  'comments',
  'docs',
  'beginner',
]);

const ALLOWED_LANGS = new Set([
  'javascript',
  'typescript',
  'python',
  'java',
  'c',
  'cpp',
  'sql',
  'html',
  'css',
  'jsx',
]);

const MAX_CODE_LENGTH = 20_000;

export async function POST(req: NextRequest) {
  let body: Partial<AnalyzeRequest>;
  try {
    body = (await req.json()) as Partial<AnalyzeRequest>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { code, language, action } = body;

  if (!code || !code.trim()) {
    return NextResponse.json({ error: 'Missing code in request body' }, { status: 400 });
  }
  if (code.length > MAX_CODE_LENGTH) {
    return NextResponse.json(
      { error: `Code is too long (max ${MAX_CODE_LENGTH} characters).` },
      { status: 400 }
    );
  }
  if (!action || !ALLOWED_ACTIONS.has(action)) {
    return NextResponse.json({ error: 'Missing or invalid action' }, { status: 400 });
  }
  if (!language || !ALLOWED_LANGS.has(language)) {
    return NextResponse.json({ error: 'Missing or invalid language' }, { status: 400 });
  }

  try {
    const result = await callAI(action, language, code);
    return NextResponse.json({ result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[api/analyze]', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

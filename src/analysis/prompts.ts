import type { ActionType, Language } from '../shared/types';

/**
 * System prompt is shared across actions to keep style consistent.
 */
const SYSTEM_PROMPT = `You are an expert senior software engineer and code reviewer.
Your job is to help developers understand, debug and improve their code.
Always respond in well-structured Markdown using the requested section headings.
When you include code, use fenced code blocks with the correct language tag.
Be precise, professional and friendly. Avoid filler.`;

const LANGUAGE_LABELS: Record<Language, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  python: 'Python',
  java: 'Java',
  c: 'C',
  cpp: 'C++',
  sql: 'SQL',
  html: 'HTML',
  css: 'CSS',
  jsx: 'React (JSX)',
};

export function languageLabel(language: Language): string {
  return LANGUAGE_LABELS[language];
}

/**
 * Build the system + user prompt for a given action.
 */
export function buildPrompt(
  action: ActionType,
  language: Language,
  code: string
): { system: string; user: string } {
  const lang = languageLabel(language);
  const fence = `\`\`\`${language}\n${code}\n\`\`\``;

  let user = '';
  switch (action) {
    case 'explain':
      user = `Explain the following ${lang} code in detail.

Use these Markdown sections (in this order):
- ## Summary — what the code does at a high level
- ## Step-by-Step Explanation — walk through it block by block
- ## Important Concepts — variables, functions, classes, libraries
- ## Things to Watch Out For — assumptions, edge cases, gotchas

Code:
${fence}`;
      break;

    case 'bugs':
      user = `Carefully review the following ${lang} code for bugs and issues.

Use these Markdown sections:
- ## Summary — overall code health in one or two sentences
- ## Bugs / Issues — list every issue with **severity** (critical / major / minor) and a clear explanation
- ## Edge Cases — inputs or conditions that may break the code
- ## Performance Concerns — if any
- ## Security Risks — if any
- ## Recommended Fixes — short corrected snippets where helpful

Code:
${fence}`;
      break;

    case 'improve':
      user = `Suggest concrete improvements for the following ${lang} code.

Use these Markdown sections:
- ## Summary
- ## Readability Improvements
- ## Performance Improvements
- ## Organization & Structure
- ## Error Handling
- ## Improved Code (optional, only if helpful)

Code:
${fence}`;
      break;

    case 'refactor':
      user = `Refactor the following ${lang} code into a cleaner, more idiomatic version while preserving behavior.

Use these Markdown sections:
- ## Summary — short explanation of the approach
- ## Refactored Code — the FULL refactored version inside a single fenced ${language} code block
- ## What Changed — bullet list of changes and reasoning
- ## Final Notes — anything else worth mentioning

Code:
${fence}`;
      break;

    case 'comments':
      user = `Add clear, professional inline comments to the following ${lang} code.

Rules:
- Keep the original logic IDENTICAL.
- Add comments only where they add real value.
- Use the language's idiomatic comment style.
- Do not over-comment trivial lines.

Use these Markdown sections:
- ## Summary — short note on what was commented and why
- ## Commented Code — the full code with comments inside a single fenced ${language} code block

Code:
${fence}`;
      break;

    case 'docs':
      user = `Generate professional developer documentation for the following ${lang} code.

Use these Markdown sections:
- ## Overview
- ## Functions / Classes / Modules — for each, include:
  - Description
  - Parameters (name, type, description)
  - Return value
  - Example usage in a code block when helpful
- ## Notes & Caveats

Code:
${fence}`;
      break;

    case 'beginner':
      user = `Explain the following ${lang} code as if you were teaching a complete beginner.

Rules:
- Avoid jargon, or define it the moment you use it.
- Use simple analogies.
- Walk through it slowly.
- Use friendly, encouraging language.

Use these Markdown sections:
- ## What This Code Does (in plain words)
- ## Step by Step (line by line if useful)
- ## Key Concepts (with simple examples)
- ## What to Try Next

Code:
${fence}`;
      break;
  }

  return { system: SYSTEM_PROMPT, user };
}

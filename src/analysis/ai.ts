import { buildPrompt } from './prompts';
import type { ActionType, Language } from '../shared/types';

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';
const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';

/**
 * Provider router.
 *
 * Priority:
 *   1. ANTHROPIC_API_KEY  → Claude
 *   2. OPENAI_API_KEY / AI_API_KEY → OpenAI
 *   3. no key             → built-in mock response (so the UI is always usable)
 */
export async function callAI(
  action: ActionType,
  language: Language,
  code: string
): Promise<string> {
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY || process.env.AI_API_KEY;

  if (anthropicKey) {
    return callAnthropic(action, language, code, anthropicKey);
  }
  if (openaiKey) {
    return callOpenAI(action, language, code, openaiKey);
  }
  return mockResponse(action, language, code);
}

// ---------- Anthropic (Claude) ------------------------------------------------

async function callAnthropic(
  action: ActionType,
  language: Language,
  code: string,
  apiKey: string
): Promise<string> {
  const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6';
  const { system, user } = buildPrompt(action, language, code);

  const res = await fetch(ANTHROPIC_URL, {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model,
      max_tokens: 2048,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Anthropic API error (${res.status}): ${text.slice(0, 500)}`);
  }

  const data = await res.json();
  // Anthropic returns: { content: [{ type: 'text', text: '...' }, ...] }
  const blocks = Array.isArray(data?.content) ? data.content : [];
  const text = blocks
    .filter((b: { type?: string }) => b?.type === 'text')
    .map((b: { text?: string }) => b.text ?? '')
    .join('\n')
    .trim();

  if (!text) {
    throw new Error('Empty response from Anthropic');
  }
  return text;
}

// ---------- OpenAI ------------------------------------------------------------

async function callOpenAI(
  action: ActionType,
  language: Language,
  code: string,
  apiKey: string
): Promise<string> {
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const { system, user } = buildPrompt(action, language, code);

  const res = await fetch(OPENAI_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`OpenAI API error (${res.status}): ${text.slice(0, 500)}`);
  }

  const data = await res.json();
  const result: string | undefined = data?.choices?.[0]?.message?.content;
  if (!result) {
    throw new Error('Empty response from OpenAI');
  }
  return result;
}

// ---------- Mock fallback -----------------------------------------------------

function mockResponse(action: ActionType, language: Language, code: string): string {
  const lines = code.split('\n').length;
  const block = '```' + language + '\n' + code + '\n```';

  const banner = `> ⚡ This is a **mock response**. No \`ANTHROPIC_API_KEY\` or \`OPENAI_API_KEY\` is configured. Add one to \`.env.local\` to get real AI output.\n\n`;

  switch (action) {
    case 'explain':
      return (
        banner +
        `## Summary
A short ${language} snippet of about **${lines} line(s)**. The mock explainer can't see the real semantics, but it would describe the high-level intent here.

## Step-by-Step Explanation
1. The code starts executing top to bottom.
2. Each statement runs in sequence.
3. The final expression returns or prints the result.

## Important Concepts
- Variables and bindings
- Functions / control flow
- Standard library usage

## Things to Watch Out For
- Validate inputs.
- Handle empty / null cases.
- Beware off-by-one errors.

${block}`
      );

    case 'bugs':
      return (
        banner +
        `## Summary
Mock bug review for ~${lines} line(s) of ${language}.

## Bugs / Issues
- **minor** — variable naming could be more descriptive
- **major** — missing input validation

## Edge Cases
- Empty input
- Very large input
- Unicode

## Performance Concerns
None obvious in this mock review.

## Security Risks
None obvious in this mock review.

## Recommended Fixes
\`\`\`${language}
// add a guard clause here
\`\`\``
      );

    case 'improve':
      return (
        banner +
        `## Summary
Mock improvement suggestions.

## Readability Improvements
- Use descriptive names
- Split long functions

## Performance Improvements
- Cache repeated work
- Avoid allocations in hot loops

## Organization & Structure
- Separate concerns into modules

## Error Handling
- Wrap risky calls and surface useful errors`
      );

    case 'refactor':
      return (
        banner +
        `## Summary
Mock refactor — the structure has been tidied up.

## Refactored Code
${block}

## What Changed
- (mock) Renamed variables for clarity
- (mock) Extracted a helper

## Final Notes
This is a mock. Set \`ANTHROPIC_API_KEY\` or \`OPENAI_API_KEY\` for a real refactor.`
      );

    case 'comments':
      return (
        banner +
        `## Summary
Added illustrative comments to the original snippet.

## Commented Code
${block}`
      );

    case 'docs':
      return (
        banner +
        `## Overview
Mock documentation for the provided ${language} code.

## Functions / Classes / Modules
### \`exampleFunction\`
- **Description**: (mock) does something useful.
- **Parameters**:
  - \`input\` *(any)* — the input value
- **Returns**: *(any)* — the processed result
- **Example**:
\`\`\`${language}
// usage example
\`\`\`

## Notes & Caveats
This is a mock response.`
      );

    case 'beginner':
      return (
        banner +
        `## What This Code Does
Think of the code as a recipe — it lists steps for the computer. This snippet has about **${lines} line(s)** of instructions.

## Step by Step
1. Read each line top to bottom.
2. Do what the line says.
3. Move on to the next line.

## Key Concepts
- **Variable** — a labeled box that stores a value.
- **Function** — a reusable mini-program.

## What to Try Next
- Change a value and see what happens.
- Add a print statement to peek at the flow.`
      );
  }
}

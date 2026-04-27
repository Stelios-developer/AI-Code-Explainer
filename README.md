<div align="center">

<img src="https://img.shields.io/badge/AI%20CODE%20EXPLAINER-1.0.0-8b5cf6?style=for-the-badge&labelColor=0a0a14&logo=sparkfun&logoColor=8b5cf6" alt="AI Code Explainer" height="40"/>

# ✨ AI Code Explainer

### *Understand, debug and improve code — powered by AI*

> Paste any snippet. Get a senior engineer's review, in seconds.

[![MIT License](https://img.shields.io/badge/License-MIT-8b5cf6?style=flat-square)](LICENSE)
[![Next.js](https://img.shields.io/badge/Framework-Next.js_14-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Anthropic](https://img.shields.io/badge/AI-Claude_%7C_OpenAI-d97757?style=flat-square&logo=anthropic&logoColor=white)](https://www.anthropic.com/)
[![Last Commit](https://img.shields.io/github/last-commit/Stelios-developer/AI-Code-Explainer?style=flat-square&color=8b5cf6)](https://github.com/Stelios-developer/AI-Code-Explainer/commits)
[![Repo Size](https://img.shields.io/github/repo-size/Stelios-developer/AI-Code-Explainer?style=flat-square&color=8b5cf6)](https://github.com/Stelios-developer/AI-Code-Explainer)

<br/>

![AI Code Explainer Dashboard Preview](screenshots/dashboard.png)

</div>

---

## 📖 About

**AI Code Explainer** is a full-stack web app that turns any snippet of code into a clear, structured explanation written by an AI senior engineer. Paste your code, pick a language, choose what you want — *Explain*, *Find Bugs*, *Refactor*, *Document*, or *Explain Like I'm a Beginner* — and get a beautifully formatted Markdown response in seconds.

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Monaco Editor**, it talks to **Anthropic's Claude** or **OpenAI** out of the box, with a built-in mock fallback so the app runs even without an API key.

Whether you're learning a new language, reviewing a teammate's PR, or trying to understand a 200-line legacy function — **AI Code Explainer** gives you instant, structured insight.

---

## ✨ Features

### 🧠 7 Powerful AI Actions

Every snippet can be analyzed seven different ways, each with its own purpose-built prompt:

| Action | What it does |
|---|---|
| 📖 **Explain Code** | Detailed walkthrough — summary, step-by-step, important concepts, gotchas |
| 🐛 **Find Bugs** | Finds syntax, logic, edge-case, performance and security issues with severity tags |
| ✨ **Improve Code** | Concrete suggestions for readability, performance, structure, error handling |
| 🪄 **Refactor Code** | Returns a cleaner, idiomatic version with a diff-style "what changed" list |
| 💬 **Add Comments** | Adds professional inline comments without changing logic |
| 📄 **Generate Documentation** | Full API-style docs: descriptions, parameters, return values, usage examples |
| 🎓 **Explain Like a Beginner** | Plain-English walkthrough with simple analogies and zero jargon |

### 💎 First-Class Code Editor

Powered by **Monaco** (the editor that runs VS Code) — syntax highlighting, line numbers, smart indentation, smooth caret, and a transparent dark theme that blends into the app's gradient background. Supports **10 languages**:

`JavaScript` · `TypeScript` · `React/JSX` · `Python` · `Java` · `C` · `C++` · `SQL` · `HTML` · `CSS`

### 🎨 Premium Glassmorphism UI

A handcrafted dark interface with violet → blue gradients, animated text, glass cards, smooth Framer Motion transitions, and Lucide icons. Designed to feel like a polished SaaS product, not a tutorial project.

### 📚 Local History

Every analysis is saved to `localStorage` (up to 30 entries) and surfaced in a slide-out sidebar. Click any past entry to reload its code, language, action and result instantly.

### ⚡ Smart UX Details

- **Sample code button** for every supported language
- **Live char/line counter** under the editor
- **Ctrl/Cmd + Enter** keyboard shortcut to repeat the last action
- **Toast notifications** for copy / success / error
- **Copy buttons** for the full explanation and just the refactored code
- **Animated loading state** while the AI thinks
- **Graceful error states** with one-click retry
- **Fully responsive** — desktop, tablet, mobile

### 🔌 Multi-Provider AI

Works with **Anthropic Claude** *(default)* or **OpenAI**. Detects which key is set and routes automatically. Falls back to a built-in mock when no key is configured, so the UI is always demo-ready.

### 🔒 Secure by Design

API keys live only in `process.env` on the server — never bundled into the client. The `.env.local` file is gitignored. The `/api/analyze` route validates input length, action, and language before touching any provider.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | Full-stack React with API routes |
| **Language** | TypeScript | End-to-end type safety |
| **Styling** | Tailwind CSS | Utility-first dark theme + glassmorphism |
| **Editor** | Monaco Editor | VS Code–quality code input |
| **Animations** | Framer Motion | Smooth panel + sidebar transitions |
| **Icons** | Lucide React | Crisp, consistent iconography |
| **Markdown** | react-markdown + remark-gfm | Render AI output |
| **Code Highlighting** | react-syntax-highlighter (Prism) | Syntax highlight inside the output |
| **AI Providers** | Anthropic Messages API · OpenAI Chat Completions | Pluggable AI backends |
| **Persistence** | `localStorage` | Client-side analysis history |

---

## 📋 Prerequisites

Before getting started, make sure you have:

- [Node.js](https://nodejs.org/) v18+
- [npm](https://www.npmjs.com/) v9+
- An [Anthropic API key](https://console.anthropic.com/settings/keys) **or** [OpenAI API key](https://platform.openai.com/api-keys) *(optional — the app runs in mock mode without one)*

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Stelios-developer/AI-Code-Explainer.git
cd AI-Code-Explainer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Your AI Provider

```bash
cp .env.example .env.local
```

Open `.env.local` and add **one** key (Anthropic takes priority if both are set):

```env
# Anthropic (Claude) — recommended
ANTHROPIC_API_KEY=sk-ant-api03-...
ANTHROPIC_MODEL=claude-sonnet-4-6

# or OpenAI
# OPENAI_API_KEY=sk-...
# OPENAI_MODEL=gpt-4o-mini
```

> 💡 **No key?** No problem. The app falls back to a built-in mock response so you can still demo the full UI.

> 🔒 **Security**: Never commit `.env.local` or paste keys into chats, screenshots, or commits. If a key leaks, revoke it immediately.

### 4. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start analyzing code 🎉

### 5. Production Build

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
ai-code-explainer/
│
├── app/                          # Next.js App Router
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # POST /api/analyze — validates + calls AI
│   ├── globals.css               # Tailwind + glassmorphism + markdown styles
│   ├── layout.tsx                # Root layout, metadata, fonts
│   └── page.tsx                  # Main workspace (editor + actions + output)
│
├── components/                   # React components
│   ├── ui/
│   │   ├── button.tsx            # Reusable button (6 variants)
│   │   ├── select.tsx            # Custom dropdown
│   │   └── toast.tsx             # Toast provider + useToast()
│   ├── ActionButtons.tsx         # 7 AI action cards
│   ├── CodeEditor.tsx            # Monaco wrapper (no SSR)
│   ├── EmptyState.tsx            # Output panel placeholder
│   ├── Header.tsx                # Logo + new-analysis button
│   ├── HistorySidebar.tsx        # Slide-out localStorage history
│   ├── LanguageSelector.tsx      # Language dropdown
│   ├── LoadingState.tsx          # Animated spinner
│   └── OutputPanel.tsx           # Markdown renderer + copy buttons
│
├── lib/                          # Pure logic, no React
│   ├── ai.ts                     # callAI() — Anthropic + OpenAI + mock
│   ├── prompts.ts                # System + per-action user prompts
│   ├── storage.ts                # localStorage history helpers
│   ├── types.ts                  # Shared types (Language, ActionType, …)
│   └── utils.ts                  # cn(), formatDate()
│
├── screenshots/
│   └── dashboard.png             # README preview
│
├── .env.example                  # Template for .env.local
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🔌 API Overview

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/analyze` | Run an AI action against a code snippet |

### Request Body

```json
{
  "code": "function add(a, b) { return a + b; }",
  "language": "javascript",
  "action": "explain"
}
```

### Allowed values

- **`action`**: `explain` · `bugs` · `improve` · `refactor` · `comments` · `docs` · `beginner`
- **`language`**: `javascript` · `typescript` · `jsx` · `python` · `java` · `c` · `cpp` · `sql` · `html` · `css`
- **`code`**: max **20,000 characters**

### Success Response

```json
{ "result": "## Summary\n..." }
```

### Error Response

```json
{ "error": "Missing code in request body" }
```

The API key never reaches the client — all calls happen server-side via `lib/ai.ts`.

---

## 🧠 How Prompts Are Built

Each action has a purpose-built prompt that tells the AI exactly which Markdown sections to produce. Example for `refactor`:

```typescript
function buildPrompt(action: 'refactor', language: Language, code: string) {
  return {
    system: `You are an expert senior software engineer and code reviewer.
Always respond in well-structured Markdown using the requested headings.`,
    user: `Refactor the following ${languageLabel(language)} code into a
cleaner, more idiomatic version while preserving behavior.

Use these Markdown sections:
- ## Summary — short explanation of the approach
- ## Refactored Code — the FULL refactored version in a single fenced block
- ## What Changed — bullet list of changes and reasoning
- ## Final Notes — anything else worth mentioning

Code:
\`\`\`${language}
${code}
\`\`\``,
  };
}
```

This deterministic prompt structure means the output is always parseable, copy-pasteable, and visually consistent across actions and languages.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/Cmd + Enter` | Repeat the last action *(or run "Explain" if none)* |

---

## 🎨 Design System

| Token | Value |
|---|---|
| **Background** | `#0a0a14` with three radial gradient blobs (violet / blue / purple) |
| **Brand** | `linear-gradient(90deg, #8b5cf6 → #3b82f6)` |
| **Cards** | Glassmorphism — `backdrop-blur-xl`, soft white border, subtle shadow |
| **Typography** | System sans, monospace for code, animated gradient on the wordmark |
| **Motion** | Framer Motion for panel, output, sidebar; CSS keyframes for the gradient text |

---

## 🗺️ Roadmap

- [ ] **Streaming responses** (token-by-token rendering)
- [ ] **Diff view** for the Refactor action
- [ ] **Multiple file / project upload**
- [ ] **"Explain selection"** inline inside the editor
- [ ] **Provider switcher** in the UI (no env restart)
- [ ] **Server-side history** (Supabase / Postgres) with auth
- [ ] **Share-as-link** for any analysis
- [ ] **Custom prompt templates**
- [ ] **i18n** — Greek / English toggle
- [ ] **PWA / offline cache** for past analyses

---

## 🤝 Contributing

Contributions are very welcome! Here's the flow:

1. **Fork** the repo
2. **Create** a branch: `git checkout -b feature/your-feature-name`
3. **Commit**: `git commit -m "feat: short description"`
4. **Push**: `git push origin feature/your-feature-name`
5. **Open** a Pull Request describing what changed and why

Please follow the existing code style (TypeScript strict, Tailwind for styling, no emoji in source code unless requested).

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with 💜 by [Stelios](https://github.com/Stelios-developer)

*If this project helped you understand a tricky piece of code, consider giving it a ⭐ — it really helps!*

</div>

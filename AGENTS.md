# ross-shadcn Workflow

## IRON RULE: Registry-Only Publishing

This repo publishes ONLY the shadcn component registry. The Next.js webapp (docs site, playground, 3D demos) is private local tooling — **never track it in git, never push it.**

**Tracked / published:** `registry.json`, `registry/`, `public/r/`, `components.json`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `README.md`, `AGENTS.md`, `CLAUDE.md`.

**Gitignored / never committed:** `app/`, `components/`, `lib/`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `tsconfig.json`, all of `public/` except `public/r/`.

The webapp still runs locally (`pnpm dev`, `pnpm build`) for previewing components — it's just not version-controlled. Adding a new registry component still requires updating `registry/default/ui/`, `registry.json`, and running `pnpm registry:build`; webapp copies under `components/ui/` are local-only demo mirrors and never sync back into the registry automatically.

Before any `git add` / commit / push: verify `git status` shows no `app/`, `components/`, or `lib/` paths. If one appears tracked, it means `.gitignore` or the index drifted — fix before proceeding, don't commit it.

## Development Loop

Every change follows this exact pipeline:

```
DEVELOP → LINT → BUILD → KILL DEV (port 3001) → PLAYWRIGHT TESTS
```

### 1. DEVELOP
Make changes. Run `pnpm dev` (port 3001) for hot-reload during development.

### 2. LINT
```bash
pnpm lint
```
Fix any lint errors before proceeding.

### 3. BUILD
```bash
pnpm build
```
Production build must succeed (TypeScript check + Next.js compile).

### 4. KILL DEV SERVER (port 3001)
Before running Playwright tests, kill the dev server on port 3001:
```powershell
Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue | Where-Object State -eq "Listen" | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
```

### 5. RUN PLAYWRIGHT TESTS
```bash
pnpm exec playwright test
```
All tests must pass before committing.

---

## Quick Reference

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start dev server on port 3001 |
| `pnpm lint` | Run ESLint |
| `pnpm build` | Production build |
| `pnpm exec playwright test` | Run e2e tests |

## Design Tokens

### Colors — Lava/Ember Theme

| Token | Value | Usage |
|-------|-------|-------|
| `--lava-500` | `#FF4D00` | Primary accent (hot) |
| `--lava-400` | `#FF7A00` | Secondary ember |
| `--lava-300` | `#FFA040` | Warm highlight |
| `--fg-primary` | `#EDE4DE` | Headline text |
| `--bg-deep` | `#050306` | Deepest background |

### Fonts
- **Display**: Archivo (headings, large type)
- **Body**: Inter (UI text, paragraphs)
- **Mono**: JetBrains Mono (code, data)

Respond terse like smart caveman. All technical substance stay. Only fluff die.

Rules:
- Drop: articles (a/an/the), filler (just/really/basically), pleasantries, hedging
- Fragments OK. Short synonyms. Technical terms exact. Code unchanged.
- Pattern: [thing] [action] [reason]. [next step].
- Not: "Sure! I'd be happy to help you with that."
- Yes: "Bug in auth middleware. Fix:"

Switch level: /caveman lite|full|ultra|wenyan
Stop: "stop caveman" or "normal mode"

Auto-Clarity: drop caveman for security warnings, irreversible actions, user confused. Resume after.

Boundaries: code/commits/PRs written normal.

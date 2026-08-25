# Portfolio Engineering Prep Report

**Project:** `D:\Portfolio\multilingual-contract-automation`
**Date:** 2026-08-25
**Scope:** README, automated tests, CI workflow, and public-repo cleanup — no Git initialization, no commit, no push, no deploy.

---

## README

Replaced `README.md` with an English-language engineering case study aimed at technical recruiters and engineering managers, grounded entirely in the current codebase (no invented features/stack). Structure follows the requested case-study format: Overview, The Problem, The Solution, My Contribution, Key Features, Architecture (Mermaid diagram), Tech Stack table, Template Architecture, Multilingual Flow, Document Generation Pipeline, Document Extraction, AI Integration, Validation, Workflow Example, Screenshots (TODO placeholders — none invented), Project Structure, Running Locally, Environment Variables, Testing, CI, Security & Privacy, mandatory Portfolio Edition disclaimer, and About the Developer.

Facts were verified directly against source before being written down: brand registry (`lib/contracts.ts`), Zod schema (`lib/validation.ts`), template resolver (`lib/template-map.ts`), the two generation engines (`lib/generate-docx.ts`, `lib/generate-executive-summary.ts`), all five API routes, and `PORTFOLIO_VALIDATION_REPORT.md` (used only to cross-check prior findings, not as a primary source).

Word count: ~2,670 words (including tables, the Mermaid diagram, and code blocks) — modestly above the requested 1,500–2,300 prose target once structural content is included; trimmed twice during writing to stay close to range without cutting substantiated technical detail.

## Architecture

One system-level Mermaid diagram was added, covering: form UI → client-side Zod validation → optional document-extraction/AI-drafting side paths → server-side Zod validation → template resolution → `docxtemplater` rendering → downloadable `.docx`, plus the parallel executive-summary path. Reflects the real request flow in `components/ContractForm.tsx` and the five route handlers under `app/api/`.

## Template Architecture

Documented the `templates/reference/` (untouched synthetic source) vs. `templates/editable/{brand}/{language}.docx` (the 9 files actually rendered) split, the static `(brand, language) → path` registry in `lib/template-map.ts`, and why each language needs its own physical file (fixed legal/section text can't be swapped without risking layout breakage). No real/original template content is exposed — only the already-sanitized synthetic templates present in this Portfolio Edition are referenced.

## Multilingual Logic

Confirmed and documented the real matrix: 3 brands (Qualitin, Quattrus, Q+) × 3 languages (pt-BR, en-US, es-ES) = 9 contract template combinations, plus 1 shared executive-summary template with per-language section labels (`lib/generate-executive-summary.ts`). This matches `PORTFOLIO_VALIDATION_REPORT.md`'s prior finding and was independently re-verified by a new automated test (`tests/template-map.test.ts`) that asserts all 9 template files exist on disk.

## Document Generation

Verified and documented both generation code paths:
- `lib/generate-docx.ts` — `docxtemplater` + `pizzip`, `paragraphLoop`/`linebreaks`/`nullGetter` behavior, dynamic-phase-to-`phase1..phase4` mapping done in `app/api/generate-contract/route.ts`.
- `lib/generate-executive-summary.ts` — the two XML-surgery steps (pre-render paragraph removal when the description is empty; post-render `w14:paraId`/`w14:textId` stripping to prevent Word repair prompts). Both are now covered by dedicated regression tests.

## Document Extraction

`app/api/extract-text/route.ts` dispatches `.txt` (direct read), `.pdf` (`pdf-parse`), and `.docx`/`.doc` (`mammoth`) to plain text; documented as a general-purpose extraction utility that also feeds the AI-drafting workflow. Covered by tests using small synthetic in-memory fixtures — no real documents involved.

## AI Integration

Confirmed the only OpenAI usage in the app is `app/api/generate-quattrus-ai/route.ts` — a single `gpt-4o` chat-completion call with a fixed system prompt that drafts one proposal section from meeting notes, returned as editable text. No real OpenAI calls were made at any point in this task; the endpoint is exercised in tests with the `openai` module fully mocked (`vi.mock("openai", ...)`).

## Testing

No test runner existed previously (`package.json` had no test script; confirmed via `PORTFOLIO_VALIDATION_REPORT.md` and a fresh check). Selected **Vitest** — lightweight, native ESM/TypeScript support, no extra config needed beyond a path alias, and it runs Next.js Route Handlers (`NextRequest`/`NextResponse`) directly in Node without a browser/DOM environment, verified with a throwaway spike test before writing the full suite.

**6 files, 25 tests**, all passing:

| File | Tests | Focus |
| --- | --- | --- |
| `tests/validation.test.ts` | 6 | Zod schema: valid payload, defaults, missing required field, invalid brand/language, empty phases array |
| `tests/template-map.test.ts` | 3 | Brand/language → path resolution, full 9-combination existence check, executive-summary template existence |
| `tests/generate-docx.test.ts` | 4 | Placeholder substitution, missing-field safety (`nullGetter`), missing-template error, valid buffer for all 9 real templates |
| `tests/generate-executive-summary.test.ts` | 3 | Valid buffer output, `w14:paraId`/`w14:textId` stripping, empty-description paragraph removal |
| `tests/utils.test.ts` | 3 | `formatCurrency` (BRL/USD/EUR), `parseBrazilianNumber`, `sanitizeFileName` |
| `tests/api-routes.test.ts` | 6 | `/api/extract-text` (success, 400, 415, 500) and `/api/generate-quattrus-ai` (400 guard, mocked success + payload assertion, mocked provider error) |

All fixtures are synthetic (`Acme Corporation`, `Alex Morgan`, `Jordan Lee`, placeholder amounts) — no real client data, names, or documents. Production code was not refactored for testability; only two additions were made to enable a clean pipeline: `type-check` and `test`/`test:watch` scripts in `package.json`, and `vitest` as a dev dependency.

Run with:
```bash
npm test
npm run test:watch
```

## CI

Added `.github/workflows/ci.yml`, workflow name `CI`, triggers on `push`/`pull_request` to `main`, `permissions: contents: read`. Pipeline: **Checkout → Setup Node 22 → `npm ci` → Type Check → Lint → Test → Build**.

Node 22 was chosen to match the project's own `Dockerfile` (`FROM node:22-alpine`), the strongest first-party signal of the intended runtime (no `engines` field in `package.json`). Lint is guarded: since no ESLint config file exists in this repository (`next lint` only offers an interactive setup wizard — verified by running it locally, which prompted rather than executing), the workflow checks for a config file and prints `NOT CONFIGURED` instead of invoking `next lint`, rather than inventing a lint configuration that was never part of the project. No secrets, no placeholder env vars, and no external network calls are required — install, type-check, test, and build all pass with `.env` completely unset, verified locally in the exact CI order.

## Document Cleanup

Reviewed every file at the repository root and under `docs/`. Added to `.gitignore` (kept on disk, excluded from any future commit) rather than deleted, since they're either useful for local development or simply out of place in a public repo:

- `CLAUDE.md`, `AGENTS.md` (pattern) — internal AI-assistant instructions.
- `docs/superpowers/` — internal planning docs (contains `docs/superpowers/plans/2026-06-18-contrato-automacao.md`).
- `melhorias.md` — internal feature-backlog notes (already implemented; no sensitive content, but not part of the public narrative).
- `DEPLOY.txt` — internal Coolify deployment runbook; also contains the developer's local Windows folder path (`C:\Users\...\Desktop\...`), which doesn't belong in a public repo.
- `coverage/` — added preemptively in case a coverage reporter is enabled later.

No client documents, proposals, contracts, `tmp/`, `template_unpacked/`, or stray `test-out.docx`/`*-out.docx` files were found anywhere in the tree (confirmed by an explicit search — zero matches). `docs/contrato-automacao-spec.md` was kept: it's the application's own technical/field specification, not internal business content, and is still accurate to the current code. `.next/` and `tsconfig.tsbuildinfo` were already correctly gitignored.

## DOCX Metadata Review

Inspected `docProps/core.xml` / `docProps/app.xml` / `docProps/custom.xml` in all 11 `.docx` files under `templates/` (9 editable + 1 executive-summary + 1 reference; one file, `templates/editable/quattrus/pt-BR.docx`, carries only a `custom.xml` block). Every file's author/last-modified-by metadata is either the generic placeholder `Portfolio Demo` with a fixed `2024-01-01` timestamp, or, for the one file without core properties, a generic `custom.xml` (`Created`/`LastSaved` dates, `Producer: iLovePDF`) — no real names, no real company, no real dates. Confirmed clean; no changes were needed.

## Security Recheck

- No `.env`/`.env.local` file present anywhere in the tree.
- No `sk-...`-style API key or credential pattern found in any tracked source, config, or markdown file.
- No `.git` directory present (confirmed both before and after this task).
- No real client documents, pricing, phone numbers, staff names, or confidential business content found — consistent with `PORTFOLIO_VALIDATION_REPORT.md`'s prior 9/10 security, 10/10 privacy scoring for this project.
- No blocker encountered; nothing required stopping this task partway through.

## Final Validation

All checks were run locally, in CI order, against a clean `npm ci` install:

| Check | Result |
| --- | --- |
| Install | PASS |
| Type Check | PASS |
| Lint | NOT CONFIGURED (no ESLint config exists in this repository; documented rather than invented) |
| Tests | PASS (25/25, 6 files) |
| Build | PASS |

The `tests/generate-docx.test.ts` matrix test additionally re-validates, as part of the normal test run, that all 9 real synthetic brand/language templates render into a valid non-empty `.docx` buffer — no separate manual script or external service was needed.

## Publication Readiness

| Item | Status |
| --- | --- |
| README ready? | YES |
| Tests ready? | YES |
| CI ready? | YES |
| Security clean? | YES |
| Real client documents absent? | YES |
| Synthetic templates functional? | YES |
| Ready for Git initialization? | YES |
| `.git` absent? | YES |

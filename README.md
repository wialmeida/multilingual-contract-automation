# Multilingual Contract Automation Platform

Full-stack document automation platform for generating structured multilingual contracts and executive documents from dynamic forms and reusable templates.

`Production Application` · `Full-Stack` · `Document Automation` · `Portfolio Edition` · `End-to-End Development`

[![CI](https://github.com/wialmeida/multilingual-contract-automation/actions/workflows/ci.yml/badge.svg)](https://github.com/wialmeida/multilingual-contract-automation/actions/workflows/ci.yml)

<!-- TODO: Add sanitized form screenshot -->

<!-- TODO: Add generated document preview -->

## Overview

This platform turns structured form input into ready-to-send commercial proposals and contracts in `.docx` format, without ever recreating the document in HTML. A salesperson picks a brand and a language, fills in a multi-step form, and downloads a Word file that preserves the original document's exact layout — fonts, headers, footers, tables, and legal boilerplate — with only the variable fields replaced.

The system was built for an organization operating three commercial brands (Qualitin, Quattrus, Q+), each issuing the same class of document in three languages (Portuguese, English, Spanish). Manually adapting a Word document per brand/language/client combination doesn't scale — it's slow, error-prone, and drifts out of sync as legal or commercial text changes. This project replaces that with a template-driven generation engine while preserving the one requirement that actually matters in a legal/commercial document: the output has to look exactly like the original, because that's what gets signed.

It's technically interesting less for any single library and more for the constraint it's built around: **byte-level layout fidelity**. Word `.docx` files are XML archives with formatting scattered across runs, styles, and paragraph metadata. Naively injecting text into that structure produces subtly broken documents — duplicated paragraph IDs, orphaned blank lines, "Word wants to repair this file" prompts. Most of the engineering effort here went into handling those failure modes correctly, not into UI polish.

## The Problem

Before this system existed, proposal generation had a few recurring failure modes:

- **Manual document editing per client.** Every proposal started as a copy-pasted Word file, hand-edited section by section — slow and error-prone for a sales team producing many proposals.
- **Brand/language drift.** Three brands and three languages meant nine document variants that had to be kept structurally consistent by hand; a wording fix in one language rarely made it into the other two.
- **Repetition and inconsistency.** The same boilerplate (assumptions, governance structure, methodology, training plan) had to be retyped or copy-pasted into every proposal, with no single source of truth for the default text.
- **Rigid structure.** Proposals model a project as a set of phases, and the number of phases varies by engagement — a process built around a fixed number of sections doesn't hold up.
- **No reusable path from raw notes to a drafted document.** Meeting notes and existing documents (PDF/DOCX) contained the input a proposal needed, but there was no structured way to pull that content into the form.

## The Solution

The platform addresses this with a form-driven generation pipeline:

- **Dynamic, multi-step forms** (React Hook Form) collect only what's needed for the selected editing mode, with per-step validation.
- **A single Zod schema** validates the form client-side and the API payload server-side, so there is exactly one definition of what a valid contract looks like.
- **Brand/language template selection** resolves the correct `.docx` template from a static registry — nine combinations, each a real Word file with brand-specific legal text already baked in.
- **Placeholder replacement via `docxtemplater`** injects the merged data into the template's XML without touching layout, fonts, or styles.
- **Dynamic phases** let a proposal have any number of stages instead of a fixed count.
- **Document extraction** (PDF via `pdf-parse`, DOCX via `mammoth`) turns an uploaded file into plain text that can seed the form.
- **An optional AI-assisted step** (OpenAI) drafts one specific narrative section of a proposal from raw meeting notes, as a starting point the salesperson edits rather than a fully automated document.

## My Contribution

I designed and built this application end-to-end: the form architecture and multi-step UX, the Zod validation schema shared by client and server, the `docxtemplater`-based generation engine (including the XML post-processing needed to keep Word from rejecting generated files), the brand/language template registry, the dynamic-phase and currency-formatting logic, the document extraction endpoint, the OpenAI-backed drafting endpoint, the per-brand theming system, and the Docker-based deployment configuration.

## Key Features

### Dynamic Forms
A multi-step wizard (`ContractForm.tsx`) with two editing modes: **Quick** (6 steps, essential fields only, everything else backfilled from language-specific defaults) and **Full** (7 steps, all ~40 fields exposed via accordion sections for full customization). Per-step validation uses React Hook Form's field-level `trigger()` so a user can't advance past incomplete data.

### Multilingual Document Generation
Three languages (`pt-BR`, `en-US`, `es-ES`) are supported both in the UI (field labels are translated per language) and in the generated document (each language has its own template with fixed legal/section text already translated, since that text can't be translated programmatically without breaking layout).

### Multi-Brand Templates
Three brands (Qualitin, Quattrus, Q+), each with its own address, phone, website, and visual theme, resolved through a static `brand → language → template path` registry (`lib/template-map.ts`).

### DOCX Generation
`docxtemplater` + `pizzip` render `{{placeholder}}` tokens directly inside the original `.docx` XML — the document is never rebuilt from HTML. A `nullGetter` maps any missing field to an empty string instead of throwing, and `linebreaks: true` converts `\n` in a value into a soft line break (`<w:br/>`) rather than a new paragraph, preserving the surrounding formatting.

### Validation
One `zod` schema (`lib/validation.ts`) is the single source of truth: it drives React Hook Form on the client and re-validates the same payload with `safeParse` on the server, so a request can never bypass validation by skipping the UI.

### Document Extraction
`POST /api/extract-text` accepts `.txt`, `.pdf` (via `pdf-parse`), or `.docx`/`.doc` (via `mammoth`) and returns plain text, used to seed the AI-drafting workflow from an uploaded file instead of typed notes.

### Executive Summary
A separate, shorter document type generated from the same form data through a dedicated template and pipeline, with language-specific section labels and its own XML post-processing (see [Document Generation Pipeline](#document-generation-pipeline)).

### AI-Assisted Workflows
A single-purpose endpoint drafts the "market scenario / opportunity" section of a Quattrus proposal from free-text meeting notes, returning editable text rather than a finished document.

## Architecture

```mermaid
flowchart TD
    User["User (Sales)"] --> UI["Next.js App — ContractForm.tsx\n(multi-step wizard, React Hook Form)"]
    UI -->|"Zod validation (client)"| UI
    UI -->|"upload file"| Extract["POST /api/extract-text\nmammoth · pdf-parse"]
    Extract --> UI
    UI -->|"meeting notes"| AI["POST /api/generate-quattrus-ai\nOpenAI gpt-4o"]
    AI --> UI
    UI -->|"submit form"| API["POST /api/generate-contract\nZod validation (server)"]
    API --> Map["lib/template-map.ts\nbrand + language → template path"]
    Map --> Templates[("templates/editable/\n{brand}/{language}.docx")]
    API --> Engine["lib/generate-docx.ts\ndocxtemplater + pizzip"]
    Templates --> Engine
    Engine --> Docx["Generated .docx\n(binary buffer)"]
    Docx --> User

    UI -->|"executive summary"| ExecAPI["POST /api/generate-executive-summary"]
    ExecAPI --> ExecEngine["lib/generate-executive-summary.ts\nXML pre/post-processing"]
    ExecTemplate[("templates/editable/qualitin/\nresumo-executivo.docx")] --> ExecEngine
    ExecEngine --> Docx
```

## Tech Stack

| Area | Technologies |
| --- | --- |
| Language | TypeScript (strict mode) |
| Frontend | Next.js 15 (App Router), React 19, Tailwind CSS v4 |
| Forms | React Hook Form, `@hookform/resolvers` |
| Validation | Zod (shared client/server schema) |
| Document Generation | `docxtemplater`, `pizzip` |
| Document Parsing | `mammoth` (DOCX), `pdf-parse` (PDF) |
| AI | OpenAI SDK (`gpt-4o`) |
| Tooling | Vitest (tests), Docker (multi-stage build), `tsx` (authoring scripts) |

## Template Architecture

```
templates/
  reference/qualitin/                     ← original synthetic reference file, never edited
  editable/{brand}/{language}.docx        ← 9 parameterized templates (3 brands × 3 languages)
  editable/qualitin/resumo-executivo.docx ← single shared executive-summary template
```

Each brand/language pair is a real `.docx` file with the brand's fixed legal and section text already written in that language, and `{{placeholder}}` tokens dropped into the variable spots (recipient, dates, phases, investment figures, and so on). `lib/template-map.ts` resolves `(brand, language) → absolute path` against this fixed registry — no runtime template composition, no HTML step. Because the fixed text can't be swapped programmatically without risking layout breakage, each language gets its own physical template file rather than one template plus a translation layer.

The **reference** template is the untouched synthetic original, used only to regenerate the editable set (`npm run create-editable-template`); the **editable** templates are what's actually rendered at request time. In this Portfolio Edition, the original real client document has been replaced with a synthetic reference document (fictional company, no real client data), and the same pipeline runs against it unmodified — the pipeline itself is what's being demonstrated, not any specific document.

## Multilingual Flow

Brand and language are selected independently in the first form step, and every downstream decision — which template loads, which default boilerplate pre-fills unfilled fields, which section labels appear on the executive summary — reads from that pair. The supported matrix is fixed and exhaustive: 3 brands × 3 languages = 9 contract template combinations, plus one shared executive-summary template whose section labels switch per language while the document itself stays brand-agnostic. `lib/default-proposal-content.ts` holds the full boilerplate for each language, so a Quick-mode submission — which only exposes the essential fields — still produces a complete, correctly worded document.

## Document Generation Pipeline

```
Form input (React Hook Form)
  → Zod validation (client)
  → POST /api/generate-contract
  → Zod validation (server, safeParse)
  → brand/language → template path (lib/template-map.ts)
  → data normalization
      · dynamic phases → phase1..phase4 text blocks
      · currency-aware formatting (BRL/USD/EUR) on investment fields
      · language defaults merged into any empty field
  → docxtemplater render (paragraphLoop + linebreaks + nullGetter)
  → .docx buffer
  → download (Content-Disposition attachment)
```

Two behaviors in the rendering step matter for correctness. First, the number of project phases is user-defined, but the template exposes four fixed slots (`{{phase1}}`…`{{phase4}}`); a small mapping function strips the redundant `"Fase N —"` prefix from each phase name (the template already labels the slot) and joins name + description with `\n`, which `linebreaks: true` turns into a soft line break inside the same paragraph rather than a new one — keeping the surrounding formatting intact.

Second, the **executive summary** pipeline does extra XML surgery around `docxtemplater`: if the "focus result" field has no second line, the template's description paragraph is stripped from the XML *before* rendering (so no blank line survives), and *after* rendering, duplicated `w14:paraId`/`w14:textId` attributes — an artifact of looping paragraphs — are stripped from `word/document.xml`, because Word refuses to open a file with duplicate paragraph IDs and would otherwise prompt to repair it on open.

## Document Extraction

`POST /api/extract-text` accepts a single uploaded file and returns extracted plain text, dispatching by extension/MIME type:

- `.txt` — read directly, no dependency.
- `.pdf` — parsed with `pdf-parse`.
- `.docx` / `.doc` — parsed with `mammoth`'s `extractRawText`.

Any other extension returns `415`; a parse failure returns `500` with the underlying error message. This endpoint feeds the AI-assisted drafting workflow — a user can upload existing meeting notes instead of retyping them — but it's a general-purpose extraction utility, independent of the AI step.

## AI Integration

A single endpoint, `POST /api/generate-quattrus-ai`, calls the OpenAI Chat Completions API (`gpt-4o`) with a fixed system prompt constraining the model to draft **one** section of a proposal — the market scenario/opportunity narrative — from client name and meeting notes, explicitly forbidding it from naming specific products (that belongs in a different, human-written section). The response comes back as editable plain text, not injected directly into a document; a person reviews and adjusts it before it becomes part of the generated `.docx`. No fine-tuning or custom model — a scoped, single-purpose prompt against a hosted model, with the API key read from an environment variable and never exposed to the client.

## Validation

`lib/validation.ts` defines one Zod schema (`contractSchema`) covering every field the form can submit: required core fields (recipient, objective, dates, phases, investment), enum-constrained fields (`brand`, `language`, `mode`, `currency`), a `phases` array requiring at least one entry, and roughly 40 optional advanced fields that default to an empty string when omitted. Because the same schema runs through `safeParse` on the API route, a malformed or bypassed client request is rejected with a structured `400` response (`error.flatten()`) rather than reaching the document generator.

## Workflow Example

1. A salesperson opens the form, selects **Qualitin** as the brand and **en-US** as the language, and chooses **Quick** mode.
2. They fill in recipient, objective, project year, focus result, and add two project phases; investment figures are entered as plain numbers and displayed live in the selected currency (e.g., `US$ 30,000.00`).
3. On submit, the client-validated payload is re-validated server-side, merged with the English-language default boilerplate for every field left empty, and mapped into the Qualitin/`en-US` template.
4. `docxtemplater` renders the merged data into that template's XML; the response streams back as a downloadable `.docx` with a sanitized, timestamped filename.
5. Optionally, the same form data drives a second request to `/api/generate-executive-summary`, producing a shorter companion document from the shared executive-summary template.

## Project Structure

```
app/
  api/
    generate-contract/            ← main contract generation endpoint
    generate-executive-summary/   ← executive summary endpoint
    generate-quattrus-ai/         ← AI-assisted section drafting (mocked/tested, no real key needed to build)
    generate-quattrus-contract/   ← Quattrus-specific contract flow
    extract-text/                 ← PDF/DOCX/TXT text extraction
  page.tsx, layout.tsx
components/                       ← form wizard, editors, brand/language selectors
lib/
  contracts.ts                    ← brand registry (labels, contact info, template paths)
  validation.ts                   ← Zod schema (client + server)
  template-map.ts                 ← brand/language → template path resolver
  generate-docx.ts                ← docxtemplater rendering engine
  generate-executive-summary.ts   ← executive summary pipeline + XML post-processing
  default-proposal-content.ts     ← per-language boilerplate text
  utils.ts                        ← currency formatting, filename sanitization
templates/
  reference/                      ← synthetic original document (source of truth for editable set)
  editable/                       ← 9 brand/language templates + executive summary template
tests/                            ← Vitest suite (see Testing)
scripts/                          ← one-time template-authoring scripts (tsx)
```

## Running Locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Other scripts:

```bash
npm run build                      # production build
npm run type-check                 # tsc --noEmit
npm test                           # run the test suite once
npm run test:watch                 # run tests in watch mode
npm run analyze-template           # list variable text found in the reference DOCX
npm run create-editable-template   # regenerate the 9 editable templates from the reference file
```

## Environment Variables

Defined in `.env.example`:

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Used by `/api/generate-quattrus-ai` to draft the market-scenario section of a proposal from meeting notes. Not required to install, type-check, test, or build the project. |

No value is committed anywhere in this repository.

## Testing

The test suite uses **Vitest** and focuses on the logic most likely to break silently: schema validation, template resolution, document rendering, and the two external-service boundaries (document parsing and the OpenAI call), which are exercised through the real route handlers with the network call mocked.

- **25 tests across 6 files**, run against real synthetic templates (no mocked filesystem).
- Areas covered: form/API validation (required fields, invalid enums, defaults), brand/language template resolution across the full 3×3 matrix, DOCX placeholder substitution and missing-template handling, the executive-summary XML pre/post-processing (paragraph removal, duplicate paragraph-ID stripping), currency/filename utility functions, document extraction (`.txt` success, unsupported type, parse failure), and the AI endpoint's payload construction, response parsing, and error handling with OpenAI fully mocked.

```bash
npm test
```

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on every push and pull request to `main`:

```
Checkout → Setup Node 22 → npm ci → Type Check → Lint → Test → Build
```

Lint runs conditionally: this repository doesn't have an ESLint configuration file (`next lint`'s interactive setup prompt was never completed), so the workflow detects that and reports **NOT CONFIGURED** instead of hanging on a prompt, rather than inventing a lint config that wasn't part of the original project. No secrets or external API calls are required for the pipeline to pass — install, type-check, test, and build all run cleanly with `.env` fully unset.

## Security & Privacy

- All secrets are environment-variable-based (`OPENAI_API_KEY`); nothing is hardcoded, and `.env*` (except `.env.example`) is gitignored.
- Every template in this repository is synthetic — a fictional reference document, not any real client's contract.
- Internal planning/agent-assistant files (`CLAUDE.md`, `docs/superpowers/`) and deployment notes for the original production environment are excluded from version control via `.gitignore`; they're development artifacts, not part of the public engineering narrative.
- This codebase is fully decoupled from the production environment it was derived from — no shared database, credentials, or infrastructure.

## Portfolio Edition

This repository is a sanitized portfolio edition of a production application developed for a real business environment.

Real client documents, personal data, confidential commercial information and production-specific assets have been removed or replaced with synthetic examples.

The operational production repository and environment remain separate from this public version.

## About the Developer

**William de Almeida**
Full-Stack Software Developer

Portfolio: https://meu-porfolio.vercel.app/
GitHub: https://github.com/wialmeida
Repository: https://github.com/wialmeida/multilingual-contract-automation

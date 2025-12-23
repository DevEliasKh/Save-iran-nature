# Implementation Plan: Save Iran Nature – Awareness Platform MVP

**Branch**: `develop` | **Date**: 2025-12-23 | **Spec**: `specs/1-nature-education-platform/spec.md`  
**Input**: Feature specification from `specs/1-nature-education-platform/spec.md`

## Summary

Build a calm, educational web platform that presents a small, curated set of Iranian ecosystems, native species, and practical “how to help” guidance as static, trustworthy content.  
Technically, the MVP will use the existing Next.js 16 + React 19 + Tailwind CSS 4 stack in this repo, serving structured content from versioned files in the repo (no external database) with a clear content model and file layout to support incremental expansion later.

## Technical Context

**Language/Version**: TypeScript 5 with Next.js 16 (React 19)  
**Primary Dependencies**: Next.js App Router, React 19, Tailwind CSS 4  
**Storage**: Structured, curated content stored in version-controlled files (e.g., JSON/TS modules) within the repo; no external database in MVP  
**Testing**: Jest or Vitest for unit tests, React Testing Library for components, and Playwright for basic end-to-end flows (home → ecosystem → plant → guidance)  
**Target Platform**: Web (desktop and mobile browsers), deployed to a cloud front-end platform (e.g., Vercel or similar – NEEDS CLARIFICATION: final hosting provider)  
**Project Type**: Single Next.js web application (frontend + simple content “backend” in the same codebase)  
**Performance Goals**: Content pages should feel instant on modern connections; initial target is ecosystem and guidance pages loading in under 2 seconds on a typical 3G/4G connection for the first paint  
**Constraints**: Prioritize simplicity, readability, and low operational overhead over aggressive optimization; avoid introducing extra services or infra for the MVP  
**Scale/Scope**: A limited but representative set of ecosystems, species, and guidance topics (dozens of content pages rather than hundreds), with room to add more entries following the same structure later

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- The constitution file is currently a placeholder with no explicit principles filled in.  
- Provisional gates for this feature:
  - The implementation MUST keep the MVP content-focused and avoid premature complexity (no databases, queues, or microservices in the first release).
  - The implementation MUST make it straightforward to add new ecosystems, species, and guidance topics by editing or adding structured content files following a documented pattern.
  - The implementation MUST be testable at the level of key user journeys (home → ecosystem, home → plant, home → guidance).

As soon as the constitution is completed, these gates should be aligned and updated; if any implementation decision appears to violate future principles, it must be explicitly justified in the **Complexity Tracking** section.

## Project Structure

### Documentation (this feature)

```text
specs/
├── 1-nature-education-platform/
│   ├── spec.md
│   ├── plan.md          # This file (/speckit.plan logical output for this feature)
│   ├── research.md      # Phase 0 output (/speckit.plan command)
│   ├── data-model.md    # Phase 1 output (/speckit.plan command)
│   ├── quickstart.md    # Phase 1 output (/speckit.plan command)
│   └── contracts/       # Phase 1 output (/speckit.plan command)
└── develop/
    └── plan.md          # Aggregated / working plan on develop branch
```

### Source Code (repository root)

```text
app/
├── layout.tsx                 # Global layout and theming
├── page.tsx                   # Home page: project intro + featured entries
├── ecosystems/                # Ecosystem-specific routes
│   └── [ecosystem-slug]/page.tsx
├── species/                   # Native plant / species profiles
│   └── [species-slug]/page.tsx
└── guidance/                  # “How to help” and behavior-change content
    └── [topic-slug]/page.tsx

public/
├── images/                    # Photographs, illustrations, and icons
└── data/                      # Optional JSON data files if not embedding in TS

specs/                         # Specifications, plans, data models, contracts

tests/
├── unit/                      # Component and small logic tests
└── e2e/                       # Playwright tests for main user journeys
```

**Structure Decision**: Use a single Next.js App Router application with route groups for `ecosystems`, `species`, and `guidance`, backed by a small, explicit content/data layer (TS or JSON files) that mirrors the entities in the feature spec. This keeps the MVP simple to deploy and reason about while making the paths and files for adding new content obvious to future contributors.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|---------------------------------------|

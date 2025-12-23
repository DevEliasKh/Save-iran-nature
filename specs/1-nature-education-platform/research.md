# Research & Decisions: Save Iran Nature – Awareness Platform MVP

**Feature**: `specs/1-nature-education-platform/spec.md`  
**Date**: 2025-12-23

## Framework & Runtime

- **Decision**: Use the existing Next.js 16 + React 19 + TypeScript 5 stack already configured in this repository.
- **Rationale**: Next.js provides server-rendered and statically generated pages, strong SEO, good accessibility support, and fits the “single web app” architecture described in the spec. The repo is already set up with this stack, reducing setup and onboarding time.
- **Alternatives considered**:
  - Plain React SPA: simpler routing but weaker SEO and more manual work for performance and routing.
  - Static site generator (e.g., Astro, Hugo): good for content but diverges from the current repo setup and would require more restructuring.

## Styling & UI System

- **Decision**: Use Tailwind CSS 4 (already in devDependencies) for styling, combined with a small set of shared layout and typography components.
- **Rationale**: Utility-first styling supports fast iteration while maintaining a consistent, calm visual language. Tailwind is already configured via PostCSS in this repo.
- **Alternatives considered**:
  - Hand-written CSS only: possible but slower to iterate and less systematic.
  - Heavy UI frameworks (e.g., Material UI): more complex and opinionated than needed for a content-focused MVP.

## Data & Content Storage

- **Decision**: Store curated ecosystem, species, and guidance data as structured content files in the repo (e.g., TypeScript modules exporting typed objects, or JSON files loaded at build time).
- **Rationale**: The MVP requires a small, representative dataset that rarely changes and does not need user writes. In-repo data keeps everything transparent, version-controlled, and easy for contributors to review via Git.
- **Alternatives considered**:
  - Relational database: overkill for the MVP and adds operational cost.
  - Headless CMS: useful later but adds complexity and a new dependency for early stages.

## Hosting & Deployment

- **Decision**: Target a modern frontend hosting platform (e.g., Vercel or Netlify) optimized for Next.js applications.
- **Rationale**: These platforms offer straightforward deployment from Git, built-in previews, and good defaults for caching and global delivery, fitting the low-ops MVP goal.
- **Alternatives considered**:
  - Self-managed servers: more control but significantly higher operational burden.
  - Static export only: possible but would complicate future dynamic features.

## Testing Approach

- **Decision**: Use Jest or Vitest with React Testing Library for unit/component tests, plus Playwright for a small number of end-to-end user-journey tests.
- **Rationale**: This setup is common in the React/Next.js ecosystem, well-documented, and sufficient to verify the key flows described in the spec (home → ecosystem, home → species, home → guidance).
- **Alternatives considered**:
  - No automated tests: faster initially but unsafe for future refactors and contributions.
  - Only end-to-end tests: possible but slower feedback and more brittle than a layered approach.



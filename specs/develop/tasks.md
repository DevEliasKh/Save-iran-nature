# Tasks: Save Iran Nature – Awareness Platform MVP

**Input**: Design documents from `specs/1-nature-education-platform/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- All tasks include exact file paths

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Ensure the Next.js project is ready for development and follows the planned structure.

- [x] T001 Verify Next.js app runs locally and clean up unused starter code in `app/page.tsx`
- [x] T002 Create initial route folders for `ecosystems`, `species`, and `guidance` under `app/`
- [x] T003 [P] Establish base layout and typography styles to support a calm, educational feel in `app/layout.tsx` and `app/globals.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core content and data foundations that all user stories depend on.  
**⚠️ CRITICAL**: No user story work should begin until this phase is complete.

- [x] T004 Define TypeScript types/interfaces for `Ecosystem`, `Species`, and `GuidanceTopic` in a shared data module (e.g., `app/(content)/lib/types.ts`)
- [x] T005 [P] Create initial structured data files for a small set of ecosystems in `app/(content)/data/ecosystems.ts`
- [x] T006 [P] Create initial structured data files for a small set of species in `app/(content)/data/species.ts`
- [x] T007 [P] Create initial structured data files for a small set of guidance topics in `app/(content)/data/guidance-topics.ts`
- [x] T008 Add basic navigation links between home, ecosystems, species, and guidance sections in `app/page.tsx` and/or a shared header component

**Checkpoint**: Data models and core navigation exist; user stories can now be implemented independently.

---

## Phase 3: User Story 1 - Learn about Iran’s ecosystems (Priority: P1) 🎯 MVP

**Goal**: A visitor can easily browse clear, structured pages explaining key ecosystems and why they matter.  
**Independent Test**: A first-time visitor can land on the site, navigate to an ecosystem page, and understand what it is, where it is, and why it’s important, without needing any other feature.

### Implementation for User Story 1

- [x] T009 [P] [US1] Implement ecosystem list section on the home page using data from `app/(content)/data/ecosystems.ts` in `app/page.tsx`
- [x] T010 [P] [US1] Create dynamic route for ecosystem detail pages at `app/ecosystems/[slug]/page.tsx` that reads from the ecosystems data file
- [x] T011 [US1] Design and implement the ecosystem detail layout in `app/ecosystems/[slug]/page.tsx` to present summary, region, significance, and key threats
- [x] T012 [US1] Ensure ecosystem pages remain readable and uncluttered on mobile and desktop by refining styles in `app/globals.css`
- [x] T013 [US1] Add a simple “back to overview/home” navigation pattern from ecosystem detail pages in `app/ecosystems/[slug]/page.tsx`

**Checkpoint**: User Story 1 is fully functional and testable on its own (home → ecosystem → back).

---

## Phase 4: User Story 2 - Explore native plants and species (Priority: P2)

**Goal**: A visitor can discover selected native plants/species, understand what they are, where they exist, and how they relate to ecosystems.  
**Independent Test**: Even if only species profiles are implemented, a visitor can still learn meaningful, specific information about Iran’s nature.

### Implementation for User Story 2

- [x] T014 [P] [US2] Implement a species listing or entry points (e.g., from home or ecosystems) using `app/(content)/data/species.ts` in `app/page.tsx` or a dedicated list page in `app/species/page.tsx`
- [x] T015 [P] [US2] Create dynamic route for species detail pages at `app/species/[slug]/page.tsx` that reads from the species data file
- [x] T016 [US2] Implement species detail layout in `app/species/[slug]/page.tsx` to show description, habitat, and basic location context
- [x] T017 [US2] Show connections between species and ecosystems (e.g., links to related ecosystems) using `ecosystemIds` references in `app/species/[slug]/page.tsx`
- [x] T018 [US2] Ensure species content remains accessible and readable on small screens with appropriate typography and spacing in `app/globals.css`

**Checkpoint**: User Stories 1 and 2 both work independently; visitors can move between ecosystems and species.

---

## Phase 5: User Story 3 - Learn how to help and change behavior (Priority: P3)

**Goal**: A visitor can find simple, practical guidance on how to reduce environmental harm and act more responsibly.  
**Independent Test**: With only the “how to help” section live, users can still gain concrete actions to reduce impact (e.g., waste reduction, respectful hiking).

### Implementation for User Story 3

- [x] T019 [P] [US3] Implement an entry point to guidance content (e.g., section on home or dedicated index page) using `app/(content)/data/guidance-topics.ts` in `app/page.tsx` or `app/guidance/page.tsx`
- [x] T020 [P] [US3] Create dynamic route for guidance topic pages at `app/guidance/[slug]/page.tsx` that reads from the guidance topics data file
- [x] T021 [US3] Implement guidance topic layout in `app/guidance/[slug]/page.tsx` to show the problem summary and a clear list of practical actions
- [x] T022 [US3] Link guidance topics to relevant ecosystems (if provided via `relatedEcosystemIds`) by adding navigation back to ecosystem pages
- [x] T023 [US3] Review and adjust copy and styles across guidance pages to ensure tone is calm, educational, and non-alarmist

**Checkpoint**: All three user stories are independently functional and aligned with the educational, non-alarmist tone.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories.

- [x] T024 [P] Add a simple global navigation/header component reused across `app/layout.tsx`
- [x] T025 [P] Create a basic test setup (e.g., Playwright or React Testing Library) and add smoke tests for the main journeys in `tests/e2e/`
- [x] T026 Review accessibility basics (headings, landmarks, contrast) across key pages and adjust components/styles in `app/` and `app/globals.css`
- [x] T027 Add brief inline documentation/comments in the data files under `app/(content)/data/` to guide future contributors
- [x] T028 Prepare a short “content contribution” section in `README.md` pointing to `specs/1-nature-education-platform/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies – can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion – blocks all user stories.
- **User Stories (Phases 3–5)**: All depend on Foundational phase completion.
  - User Story 1 (P1) should be implemented first as the MVP core.
  - User Stories 2 and 3 can follow in any order after Story 1, or be developed in parallel if team capacity allows.
- **Polish (Phase 6)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Depends on Phases 1–2 only; does not require Stories 2 or 3.
- **User Story 2 (P2)**: Depends on Phases 1–2; can optionally link to ecosystems from Story 1 but should still make sense on its own.
- **User Story 3 (P3)**: Depends on Phases 1–2; benefits from ecosystems and species but remains independently valuable.

### Parallel Opportunities

- Tasks marked **[P]** within a phase can be done in parallel (different files, no ordering constraints).
- Ecosystem, species, and guidance data file population tasks (T005–T007) can run in parallel.
- Once Phase 2 is complete, User Stories 2 and 3 tasks can proceed in parallel with each other, after Story 1 is in a working state.

# Data Model: Save Iran Nature – Awareness Platform MVP

**Feature**: `specs/1-nature-education-platform/spec.md`  
**Date**: 2025-12-23

## Overview

The MVP focuses on three main entity types:

- `Ecosystem`
- `Species` (or `Plant`)
- `GuidanceTopic`

These entities are represented as structured, version-controlled data to support clear content relationships and future expansion.

## Entities

### Ecosystem

- **Description**: A natural system or region in Iran (e.g., Hyrcanian forests, Zagros oak woodlands, key river basins).
- **Fields**:
  - `id` (string, required): Unique identifier (slug-safe).
  - `name` (string, required): Human-readable name.
  - `region` (string, required): Short text describing where in Iran (e.g., “northern Caspian region”).
  - `summary` (string, required): 1–3 sentence plain-language explanation of the ecosystem.
  - `environmentalSignificance` (string, required): Why it matters, in accessible language.
  - `keyThreats` (string[] or paragraph, optional): Main pressures (e.g., deforestation, pollution).
  - `relatedSpeciesIds` (string[], optional): References to `Species.id` entries associated with this ecosystem.
  - `image` (string, optional): Path to representative image in `public/`.
  - `sources` (string[], optional): Short citations or source notes.

### Species (Plant)

- **Description**: A native plant or notable species connected to one or more ecosystems.
- **Fields**:
  - `id` (string, required): Unique identifier (slug-safe).
  - `commonName` (string, optional): Common name, if available.
  - `scientificName` (string, optional): Scientific name, when useful.
  - `description` (string, required): Short description in plain language.
  - `habitat` (string, required): Where it typically grows or lives (text, not precise mapping).
  - `ecosystemIds` (string[], optional): References to `Ecosystem.id` values where this species is found.
  - `roleInEcosystem` (string, optional): Explanation of ecological role (e.g., “key canopy species”).
  - `image` (string, optional): Path to image in `public/`.
  - `sources` (string[], optional): Source notes.

### GuidanceTopic

- **Description**: A focused subject explaining what individuals can do to reduce environmental harm (e.g., “Respectful hiking”, “Reducing plastic waste in rivers”).
- **Fields**:
  - `id` (string, required): Unique identifier (slug-safe).
  - `title` (string, required): Human-readable title.
  - `problemSummary` (string, required): Brief description of the environmental issue.
  - `actions` (string[], required): Practical steps individuals can take.
  - `relatedEcosystemIds` (string[], optional): Links to `Ecosystem.id` entries most affected by this issue.
  - `toneNotes` (string, optional): Internal note to keep content calm, educational, and non-alarmist.
  - `sources` (string[], optional): Optional links or references for more information.

## Relationships

- An `Ecosystem` can reference many `Species` via `relatedSpeciesIds`.
- A `Species` can belong to multiple `Ecosystem` entries via `ecosystemIds`.
- A `GuidanceTopic` can be associated with multiple `Ecosystem` entries via `relatedEcosystemIds`.

## Validation Rules

- All `id` fields must be unique within their respective entity type and stable over time.
- `name`/`title` fields must be present and suitable for use in page headings and navigation.
- Text fields should be written in accessible, non-technical language and reviewed for tone (calm, educational, non-alarmist).
- Cross-references (`relatedSpeciesIds`, `ecosystemIds`, `relatedEcosystemIds`) must point only to existing `id` values; broken references should be caught in tests or build checks.



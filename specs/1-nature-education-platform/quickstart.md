# Quickstart: Save Iran Nature – Awareness Platform MVP

**Purpose**: Help new contributors understand the project goals, structure, and how to add or edit content for Iran’s ecosystems, species, and guidance topics.

## 1. Project Goals (from Spec)

- Provide a calm, educational platform about Iran’s natural environment.
- Focus on a limited, curated set of ecosystems, species, and guidance topics.
- Emphasize clarity, accessibility, and behavior change over technical complexity.

## 2. Running the Project

From the repository root:

1. Install dependencies:
   - `pnpm install` (or `npm install` / `yarn install`, depending on your setup).
2. Start the development server:
   - `pnpm dev`
3. Open the app in your browser (typically `http://localhost:3000`).

## 3. Where Things Live

- **Next.js app routes**:
  - `app/page.tsx`: Home page, introducing the project and highlighting featured content.
  - `app/ecosystems/[slug]/page.tsx`: Ecosystem detail pages.
  - `app/species/[slug]/page.tsx`: Species/plant detail pages.
  - `app/guidance/[slug]/page.tsx`: “How to help” topics.
- **Styling**:
  - Global styles and Tailwind setup (see `app/globals.css` and Tailwind config).
- **Data & content (planned)**:
  - Structured data files (e.g., TS or JSON) representing:
    - `Ecosystem`
    - `Species`
    - `GuidanceTopic`

## 4. Adding a New Ecosystem

1. Add an entry to the ecosystems data file (once created), including:
   - `id`, `name`, `region`, `summary`, `environmentalSignificance`, optional `keyThreats` and `relatedSpeciesIds`.
2. Create a corresponding route at `app/ecosystems/[id]/page.tsx` (or ensure the route loader reads from the data file).
3. Write content that:
   - Explains what the ecosystem is.
   - Gives basic geographic context.
   - Describes why it matters and key risks, in accessible language.

## 5. Adding a New Species (Plant)

1. Add an entry to the species data file:
   - `id`, optional `commonName`/`scientificName`, `description`, `habitat`, `ecosystemIds`, optional `roleInEcosystem`, `image`.
2. Create or ensure a route at `app/species/[id]/page.tsx`.
3. Link the species to one or more ecosystems via `ecosystemIds`.

## 6. Adding a New Guidance Topic

1. Add an entry to the guidance topics data file:
   - `id`, `title`, `problemSummary`, `actions`, optional `relatedEcosystemIds`.
2. Create or ensure a route at `app/guidance/[id]/page.tsx`.
3. Make sure the tone is calm, educational, and focused on practical steps.

## 7. Testing Key Flows

At minimum, keep tests (once added) covering:

- Home → ecosystem page → back/home.
- Home → species page → related ecosystem.
- Home → “how to help” page.

## 8. Before You Commit

- Check that new content follows the data model in `data-model.md`.
- Ensure navigation to new entries is obvious (from home or relevant pages).
- Keep language understandable to non-specialists.



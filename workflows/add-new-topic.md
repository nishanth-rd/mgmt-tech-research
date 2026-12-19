# Workflow: Add or Reorganize a Topic / Sub-Topic

Use this runbook whenever adding a new broad topic or splitting/merging dynamic sub-topics.

## Adding a Dynamic Sub-Topic Inside an Existing Topic

1. Check the highest `NN_` prefix currently inside `src/topics/<NN>_<topic>/`.
2. Create the next sequential file: `<NEXT_NN>_<kebab-case-slug>.md` (zero-padded, lowercase, hyphens only).
3. Add a title (`# <Sub-Topic Title>`), a 1–2 sentence intro, and a `<div class="tile-grid">...</div>` containing `<article class="tile">` entries (2–5 sentences + keyword pills + HTTPS link).
4. Add the link to:
   - `src/topics/<NN>_<topic>/01_index.md` under `## Sub-Topics`
   - `src/01_index.md` under that topic's entry
   *(The VitePress sidebar updates automatically from `src/topics/`.)*
5. Run `node validate.js` and `npm run docs:build`.

## Adding a New Broad Topic

1. Check the highest `NN_` folder inside `src/topics/`.
2. Create `src/topics/<NEXT_NN>_<kebab-case-slug>/01_index.md` containing:
   - `# <Topic Title>`
   - `` `Verified: YYYY-MM-DD` ``
   - `## Topic Summary` (one short paragraph)
   - `## Macro Trends (Last 5 Years)` (bullet points)
   - `## General Summary` (one closing paragraph)
   - `## Sub-Topics` (bulleted links to `02_*.md` onward)
3. Derive initial sub-topic pages (`02_<slug>.md`, …) directly from the topic summary and 5-year macro trends.
4. Register the topic and its sub-topics in `src/01_index.md`.
5. Run `node validate.js` and `npm run docs:build`.

## Merging or Retiring a Sub-Topic

1. Move still-relevant `<article class="tile">` cards into the closest active sub-topic page.
2. Delete the retired file.
3. Update links in `01_index.md` and `src/01_index.md`.
4. Run `node validate.js` and `npm run docs:build`.

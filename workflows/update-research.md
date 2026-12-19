# Workflow: Update Research Library

Use this runbook when updating topics, refreshing 5-year macro trends, or adding new tiles.

## 1. Sync UTC Timestamp (When Online)

Run:

```bash
node scripts/get_remote_time.js
```

Use the returned UTC timestamp for `Published:` in `src/01_index.md`. Only update `Verified:` in a topic's `01_index.md` when you actually reviewed that topic's claims and links.

## 2. Review Broad Topic First (`src/topics/<NN>_<topic>/01_index.md`)

- Keep the **Topic Summary** to one short paragraph describing scope and purpose.
- Update **Macro Trends (Last 5 Years)** as concise bullet points reflecting the rolling 5-year window.
- Keep **General Summary** to one closing paragraph summarizing where the field stands today.
- Do not use tables unless strictly necessary.

## 3. Re-evaluate Dynamic Sub-Topics

Sub-topics are **not fixed**—they follow the themes in `01_index.md`:

1. Compare the current `02_*.md`, `03_*.md`, … files against the updated Topic Summary and 5-year Macro Trends.
2. **Add** a new `NN_<subtopic>.md` when a durable theme appears in the macro trends and has at least 3 high-signal tiles.
3. **Merge or rename** sub-topics if two pages heavily overlap or a page drops below 2 relevant tiles.
4. Keep filenames zero-padded (`02_`, `03_`, …) in logical reading order.
5. Keep `01_index.md` sub-topic links and `src/01_index.md` synchronized (the VitePress sidebar updates automatically from `src/topics/`).

## 4. Add or Update Tile Cards

On the matching sub-topic page, place each entry inside `<div class="tile-grid">`:

```html
<article class="tile">
  <h3>Title of Paper, Framework, Report, Tool, or Concept</h3>
  <div class="pills">
    <span class="pill">Peer-Reviewed</span>
    <span class="pill">Keyword 2</span>
    <span class="pill">Keyword 3</span>
  </div>
  <p>Two to five clear sentences explaining what it is, why it matters, and the key result or caveat. Keep jargon light and avoid duplicating links or bullet lists inside the tile.</p>
  <a class="tile-link" href="https://example.org/primary-source">Read source →</a>
</article>
```

Rules for every tile:

- **2 to 5 sentences** in the `<p>` summary.
- **3 to 5 keyword pills** (include `Peer-Reviewed` or `Non-Peer-Reviewed` when relevant for literature domains).
- **One HTTPS link** at the end pointing to a primary source.
- Check for duplicates by title and URL inside the topic before adding a new tile.

## 5. Validate & Build

```bash
node validate.js --check-commit "feat(docs): update management research topics and tiles"
npm run docs:build
```

When online, also run:

```bash
node validate.js --check-links
```

Do not commit if `validate.js` or `npm run docs:build` fails.

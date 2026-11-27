# CLAUDE.md

Guidance for coding agents working in this repo. Read `docs/HANDOVER.md` for the full background before making changes.

## What this is

A scale floor planner for one awkward room: George and Emily's TV room in a Federation house in Turramurra, Sydney. It's used to decide which sofa layout physically fits. You drag furniture around a to-scale plan. The planner checks walls, the door swing, the fireplace mantel, overlaps, recliner footrests and King Living's own module rules, and marks anything that breaks a check in red.

It is a plain HTML/CSS/JS page with no framework, no build dependencies and no runtime dependencies. The published version is a single self-contained HTML file.

## Commands

```bash
npm test          # Node's built-in test runner; loads src/app.js against a DOM stub
npm run build     # inlines src/ into dist/index.html (the single-file version to publish)
npm run format    # prettier, print width 110 (fetches prettier via npx)
```

You can also open `src/index.html` straight in a browser; it loads `styles.css` and `app.js` relatively. You need Node 20 or later. There is no `npm install` step.

## Layout

```
src/index.html   markup: plan SVG, docked selected-piece bar, sidebar (library, fit check, seats, layouts, notes)
src/styles.css   all styles; light/dark via light-dark(); phone layout under 900px
src/app.js       everything else, in one block scope (see "Code map" in docs/HANDOVER.md)
scripts/build.mjs  builds dist/index.html
tests/           harness.mjs (DOM stub + loader) and planner.test.mjs
docs/            HANDOVER.md, room.md (measurements), product-rules.md (manufacturer rules + sources)
```

## Conventions that matter

- **Units are millimetres.** Room coordinates: origin at top-left, x to the right, y down. The window wall is the top edge (y = 0) and the TV wall is the left edge (x = 0).
- **Pieces** are `{id, type, name, x, y, rot, flip, w, d}`. `x, y` is the centre and `rot` is in degrees, clockwise on screen. Presets are lists of `[type, x, y, rot, flip?, {w, d}?]` passed to `preset()`.
- **Library entries (`LIB`)**: either `w`/`d` (a rectangle) or `poly` (outline points, re-centred on load into `t.c`). The back is drawn along `back` edges (default: the edge at −d/2). `face` is the seating direction (default `[0, 1]`). See the schema table in `docs/HANDOVER.md`.
- **Don't invent dimensions or rules.** Every size and every manufacturer rule must come from a product card, a spec sheet or a measurement George gave. Record the source in `docs/product-rules.md`, and in the room notes in `src/index.html` if users need to see it. If something is an inference, label it as one, and don't enforce it as a rule.
- **Rules are enforced in `check()`.** A breach adds the piece IDs to `bad` (drawn red) and pushes a plain-English message. King rules begin "King rule:" so users can tell them apart from geometry clashes.
- **Saved data lives in localStorage** under `george-tvroom-planner-v1` (current layout) and `george-tvroom-saved-v1` (named layouts). Don't rename keys or change the piece shape without a migration, or George loses his saved layouts.
- **Library keys are part of saved data too.** A saved layout refers to pieces by `type`, so renaming or removing a `LIB` key breaks old layouts. Hide a piece with `hide: true` instead of deleting it.
- **Australian English** in all user-facing text. Keep copy short and plain.
- **Keep it dependency-free.** No frameworks, bundlers or CDNs beyond the existing Google Fonts link. The output must stay one HTML file.

## Before you finish a change

1. `npm test`: all tests pass. Add a test for any new rule or preset.
2. `npm run build`, then open `dist/index.html`. Check the plan, the docked bar (desktop and a narrow phone width) and the fit messages.
3. If you added a piece or rule, update `docs/product-rules.md` with its source. If the room changed, update `docs/room.md`.

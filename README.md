# Couch planner

A to-scale planner for the TV room. Drag sofa modules around the room and the planner tells you, in red, whether they fit. It checks:

- walls, the door swing, the fireplace mantel and overlaps between pieces
- recliner footrests when they're open
- King Living's own module rules (for example, a corner can't be attached to an arm or a media console)

It also shows how many seats a layout gives and the angle of each seat to the TV.

## Use it

- **Quickest:** open `src/index.html` in a browser.
- **Single file to share or publish:** run `npm run build`, then use `dist/index.html`.

Click a piece to edit it in the bar under the plan:

- rotate it, nudge it, flip it, duplicate it or remove it
- type a size or angle
- read how far it is from the nearest wall and the nearest piece

Layouts save in your browser automatically. Use **Copy layout** to keep one anywhere else.

## Develop

```bash
npm test        # runs the fit and rule tests (Node 20+, no install needed)
npm run build   # writes dist/index.html
```

See `CLAUDE.md` for conventions, and `docs/HANDOVER.md` for how it works and what's still open.

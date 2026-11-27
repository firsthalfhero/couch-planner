# Handover: TV room couch planner

This is for a coding agent picking the project up cold. Read `CLAUDE.md` first for the commands and the rules. This file explains why the planner exists, how the code works, and what is still open.

## 1. Why it exists

George and Emily are replacing the sofa in their TV room, an old Federation house in Turramurra (Sydney). The room is a rectangle with three corners cut off at about 45°. Two of those angled walls form a window bay, and the third holds the fireplace. There's also a door near the long wall and low window sills. Most sofas leave dead triangles in the angled corners, block the door, or have backs taller than the sills.

The planner draws the room to scale from George's measurements. It lets him test real products (King Living Zaza, Nimbus, Cloud, Haven and Quantum; RJ Living; Koskela; La-Z-Boy) against the walls, the door swing, the mantel and the manufacturers' own module rules.

### Where the decision stands (28 Nov 2026)

Two options are being compared. Both are presets in the planner, and both pass every check.

| | Option A: King Zaza (`OPTA`) | Option B: King Nimbus 800 (`OPTB`) |
|---|---|---|
| Pieces | Angled chaise (left window corner), 2-seater under the window, 2.5-seater Deep with fixed arms on the long wall | Curved corner wide, one 800 recliner and a compact arm under the window, two 800 recliners and an arm on the long wall |
| Seats | About 5–6 | 4 |
| Arm under the window | Yes | Yes (Emily asked for one) |
| Recline | None: the arms and backs adjust | Power recline at every seat |

King's own Zaza drawing used flex arms on the long-wall sofa (2700 mm wide), which run into the door swing. The fixed-arm version (2080 mm) clears it. The earlier 5-seat Nimbus (`NIML`: two 700s under the window, no arm) was dropped because Emily wants an arm on the window seat.

## 2. How it's built

- `src/index.html` holds the markup:
  - a `.plan` column containing the SVG and the docked selected-piece bar (`#dock`)
  - a `.side` column with five boxes: Add a piece (`#lib`), Does it fit? (`#issues`), Seats and view, Layouts (preset buttons and saved layouts), Room notes
- `src/styles.css` handles layout and theming:
  - light/dark through `light-dark()`
  - under 900 px wide the plan becomes sticky at the top and the dock becomes a fixed bottom sheet that only shows when a piece is selected
- `src/app.js` is one block scope (`{ ... }`), so nothing leaks into globals. Prettier formats it at print width 110. It was originally written minified-style inside a single-file artifact.
- `scripts/build.mjs` inlines the CSS and JS into `dist/index.html`. That file is what gets published. The live copy is a claude.ai artifact titled "TV room planner".

### Code map (`src/app.js`, top to bottom)

| Section | What it does |
|---|---|
| `ROOM`, `WALLS` | Room outline (mm, clockwise from the window wall's left end) and the wall labels drawn on the plan |
| `TOL`, `VBW`, `KEY` | Collision tolerance (3 mm), SVG viewBox width, localStorage key |
| `LIB` | The furniture library (see the schema below). After it, a loop re-centres any `poly` into `t.c` |
| `HINGE`, `DR`, `DOOR`, `MID`, `MANTEL` | Door hinge (3115, 4677), radius 865 and swing polygon; the mantel rectangle on the fireplace diagonal |
| `sd`, `wallDist`, `inRoom` | Signed distance to the walls; is a polygon inside the room |
| `mkp`, `verts`, `facing`, `xform` | Make a piece; its world-space outline; which way it faces; transform local points to world |
| `grow`, `sep`, `segD`, `pdist`, `cen` | Polygon helpers. `sep` is a separating-axis overlap test (true means apart) |
| Presets (`KING` … `OPTA`, `OPTB`, `EMPTY`) | Each one returns `preset([[type, x, y, rot, flip?, {w,d}?], ...])` |
| `S`, `sel`, `drag`, `hist` | State: the layout, the selected ID, the current drag, the undo stack. Restored from localStorage on load |
| `save`, `change(fn)` | Every edit goes through `change()`: it pushes undo, applies `fn`, saves and re-renders |
| `legVerts` | Footrest rectangles for recliners (`rx` mm in front, across the `legs` spans) |
| `check()` | All fit and rule checks; returns `{W, bad, msgs}`. Also fills `RB` (recliners whose footrests hit something) |
| `planSVG`, `render()` | Draws the plan, the dock fields, the issues list and the seats table |
| Pointer handlers | Drag to move (snapshot taken for undo); tap empty space to deselect |
| Dock handlers | Rotate (`data-rot`), nudge (`data-mv`), angle input, size inputs, flip, duplicate, remove, deselect |
| Saved layouts | `SKEY` in localStorage; save, load and delete by name |
| `exportSVG()`, PNG download | A light-theme plan with a pieces list and the fit check, for printing and sharing |
| Keyboard | Arrows nudge 10 mm (Shift: 100 mm); `[`/`]` rotate 1°; R/Shift+R rotate 15°; Delete removes; Ctrl/Cmd+Z undoes |
| Test hook | When `globalThis.__PLANNER_TEST__ === true`, it exposes `{LIB, ROOM, preset, check, verts, exportSVG, presets, load, state}` |

### `LIB` entry schema

| Key | Meaning |
|---|---|
| `g` | Group heading in the library (for example `'King Cloud / Nimbus'`) |
| `name`, `short` | Full name (lists and messages); short label drawn on the plan |
| `w`, `d` | Rectangle width and depth in mm. Users can resize these per piece |
| `poly` | Outline points for non-rectangular pieces. Re-centred into `c`; can't be resized |
| `back` | Vertex index pairs where the back is drawn. Default `[[0,1]]`, the −d/2 edge |
| `face` | Unit vector for the seating direction. Default `[0,1]` |
| `seats` | Seat count (fractions allowed, for example 2.5) |
| `rx`, `legs` | Recliner footrest reach in mm, and the spans across the front it covers |
| `tv` | The TV: excluded from clashes, and it's the target for seat angles |
| `hide` | Not shown in the library (kept so saved layouts still load) |
| `corner` | King Cloud/Nimbus corner module (the corner rules apply) |
| `nc` | An arm or media console (can't attach to a corner) |
| `fixside` | Curved corner (90°): needs a fixed chair on at least one side |
| `dims` | Label text for `poly` pieces that are exact rather than traced (the wedges) |

### What `check()` tests

1. **Walls.** Each piece must be inside `ROOM`, within `TOL`.
2. **Door swing.** No piece except the TV may enter the door's quarter-circle.
3. **Mantel.** Nothing may overlap the mantel rectangle.
4. **Overlaps** between pieces.
5. **King corner rules** (see `docs/product-rules.md`):
   - Any `nc` piece within 40 mm of a `corner` piece breaks the rule, and both go red.
   - A `fixside` corner with attached Cloud/Nimbus seats, all of them recliners, breaks the rule; the corner and those seats go red.
   - The 90° fixed-chair rule only applies once at least one seat is attached, so a corner on its own while you're still building isn't flagged.
6. **Footrests.** Each recliner's open footrest must clear the walls, the door, the mantel and other pieces. A clash turns the dashed footrest red.

## 3. Tests

`tests/harness.mjs` runs `src/app.js` in a Node `vm` context with a small DOM stub and returns the test hook. `tests/planner.test.mjs` covers:

- every library piece has a footprint
- every preset that should fit, fits (including options A and B)
- `KING` hits the door swing (a known result, kept as a regression check)
- each King rule fires, and doesn't fire when the rule is met
- a media console between two seats is allowed
- wedge geometry
- SVG export

For anything visual (dock behaviour, phone layout), build and open `dist/index.html`. There are no browser tests in the repo. Playwright was used ad hoc during development.

## 4. Known limitations

- **Traced outlines are approximate.** These are the Zaza angle chaise, the Haven keystone, the Stretch module and the King curved corners; their labels say "approx shape".
- **Wedge direction is a reading of King's drawing,** not a stated rule. The wide end is drawn at the back. Rotating a wedge 180° also moves its drawn back. If King confirms the other way round, change the `poly` and `back` for `cwc`, `cww` and `cwwc`.
- **"Arms only at the end of a run" is not enforced.** The King Cloud card sells arms as left- or right-handed, which strongly suggests end pieces, but the card never says so. Keep it as a note unless King confirms it in writing.
- **Zaza arms and backs aren't separate pieces.** The Zaza card's arm/back compatibility rules (AB770, AB940, AB1155) can't be checked until they are.
- **Labels on narrow pieces overlap** their neighbours (for example "Nimbus arm" next to "800R"). This is cosmetic.
- **Attachment is judged by distance (40 mm),** not by actual joins, so a piece sitting close but not joined can still trigger a corner rule.

## 5. Open items and next steps

- **Measurements:** re-measure the long (east) wall and the window wall (see `docs/room.md`). Update `ROOM` and `WALLS` when the numbers come in, then re-run the tests; the preset coordinates may need nudging.
- **Nimbus product card:** George may supply one. Check it for rules beyond Cloud's (its arms differ: compact 200, wide 280) and add any to `check()` with tests.
- **Zaza back height:** about 740 mm from the Zaza card (arm/back 580 on 160 legs). The drawing is hard to read, so confirm it in the showroom against the 840 mm sill.
- **Two more rooms (planned, not started):**
  - George wants to plan the office, which is becoming the piano room, and the piano room, which is becoming the office.
  - He needs to supply the measurements, furniture lists (including the piano model), and any rules (clearances, power points).
  - The clean way to do it: move the room-specific constants (`ROOM`, `WALLS`, `HINGE`/`DOOR`, `MANTEL`, sill notes, presets) into a `rooms` table, add a room switcher, and namespace the localStorage keys per room. Keep a migration so the TV room's saved layouts still load.
- **Optional:** a "rules" panel listing every King rule and whether the current layout meets it, and browser tests for the dock.

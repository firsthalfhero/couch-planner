# Product dimensions and manufacturer rules

Every size and rule in `LIB` and `check()` should trace back to a row here. Product cards are kept locally in `reference/`, which is git-ignored; don't commit them.

## King Cloud (and Nimbus, which uses the same modules)

Source: the **King Cloud product card**, DT2026048-V3, published September 2026.

### Modules

| Piece | Size | Notes |
|---|---|---|
| Chair 700 / 800 / 900, R (recliner) or F (fixed) | 705 / 800 / 900 wide × 1040 deep | Back 800 high, seat 450. Reclined depth 1500, so the footrest reaches 460 in front (`rx: 460`) |
| Chaise 700F / 800F / 900F | × 1585 deep | Fixed |
| 45 Degree Corner | 1160 × 1200 box, 480 front edge | Traced outline |
| Curved Corner (90°) | 1265 × 1265 | Traced outline |
| Curved Corner Wide (90°) | 1655 × 1655 | Traced outline. In the room it must sit about 97 mm off both walls so its round back clears the 134° wall |
| Arm Compact / Wide (Cloud) | 190 / 270 × 1000 | Sold left- or right-handed (LH/RH); SMART versions are the same size |
| Arm Compact / Wide (Nimbus) | 200 / 280 × 1000 | From King's Nimbus drawings |
| Media Console Compact (+ SMART) | 160 × 1000, 500 high | |
| Media Console Wide (+ SMART) | 240 × 1000, 500 high | |
| Media Console Storage XW SMART (+ Charge) | 330 × 1000, 500 high | Tray top; storage 220 × 832 × 440 |
| Media Console Wedge S Compact SMART | 338 / 160 × 996 | Tapered; turns the run about 10° |
| Media Console Wedge S Wide SMART (+ Charge) | 418 / 240 × 996 | Tapered; turns the run about 10° |

### Rules the card states (enforced in `check()`)

| Card text | Applies to | Planner behaviour |
|---|---|---|
| "Cannot be attached to Arm or Media Console." | 45 Degree Corner, Curved Corner, Curved Corner Wide | An arm or console within 40 mm of a corner: both go red |
| "Must have fixed chair on at least one side to avoid footrest collision." | Curved Corner (90°) | Attached Cloud/Nimbus seats that are all recliners: the corner and those seats go red |
| "Compatible with Recliners on either side." | 45 Degree Corner, Curved Corner Wide | Permissive; nothing to check |

### Inferences (not enforced)

- **Arms go only at the ends of a run.** Suggested by the LH/RH handing and by every King package putting its arms at the outer ends. Media consoles are described on King's cards as "for in between modules".
- **Wedge direction:** drawn wide end at the back, which is our reading of the card's top view.

## King Zaza

Source: the **Zaza product card**, DT2022031-V3, effective May/June 2026.

- Sofas (overall, with fixed arms):
  - 2-seater: 1740
  - 2.5-seater: 2080
  - 3-seater: 2510
- Depth: standard 870 overall; Deep 1040 (seat 615 / 785).
- Arms and backs: 580 high on 160 legs, so about 740 overall. Flex arms add 310 each when reclined (King's 2.5 Deep with flex arms is 2700 wide).
- Arm/back compatibility codes (AB770, AB940, AB1155) are listed on the card. They're not modelled.
- The angle chaise outline is traced from King's layout drawing (approximate).

## Others

| Product | Source | Notes |
|---|---|---|
| King Haven | Haven product card V4 | Sizes are with the low upright arms and backs; the keystone chaise outline is traced |
| King Quantum | King's product card | Curved corner 1300 × 1300 (a 90° turn); needs about 230 mm clear of both walls on the 134° wall |
| RJ Living Stretch | RJ Living drawing | Angled module 1150 × 1020, sides 45° apart (traced) |
| Koskela Quadrant | Koskela listing | Drawn as a true 45° sector, 800 inner radius, 900 deep; Koskela lists 1077 outer and 631 inner. Confirm the back length |
| La-Z-Boy Dallas | La-Z-Boy spec sheet | 875 × 1040 × 1065 high. Reclined reach of about 660 is assumed (not published) |

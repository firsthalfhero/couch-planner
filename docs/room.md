# The TV room: measurements and assumptions

All measurements are in mm. The plan's origin is the top-left; x runs right and y runs down. The window wall is at the top and the TV wall is on the left.

## Outline (`ROOM` in `src/app.js`)

`[[1170,0],[3054,0],[4240,1162],[4240,4677],[990,4677],[0,3687],[0,1167]]`: seven walls, clockwise from the left end of the window wall.

| Wall | Drawn as | Measured / note |
|---|---|---|
| Window wall (double window) | 1884 | Measured 1955. Drawn shorter so the outline closes. **Re-measure** |
| Right bay wall (angled) | 1660 | 134.4° to the east wall (the only angle actually measured) |
| East (long) wall | ≈3515 | Measured 3365. The other walls imply about 3515. **Re-measure** |
| South wall | 2125, then the door (865), then 257 | Door hinge at (3115, 4677). The swing is drawn as a quarter-circle, radius 865 |
| Fireplace wall (angled) | 1400 | Mantel 1540 wide × 250 deep, centred at (495, 4182) on the diagonal |
| TV wall | 2520 | 85" TV drawn as 1900 × 80 at (60, 2427) |
| Left bay wall (angled) | 1650 | Drawn at 45° until measured |

## Other constraints

- **Window sills:** double window 915; sash ledges 840. A sofa back below about 830 slides under them.
- **Seat angle to the TV:** the seats table bands it as facing (under 25°), angled (25–55°) or side-on (over 55°).

## To do

1. Measure the window wall to the door wall (expect about 4677, possibly about 4527).
2. Measure the TV wall to the long wall (expect 4237–4308).
3. Measure the left bay wall's angle.
4. Update `ROOM` and `WALLS`, then re-run `npm test`. Presets sit close to the walls, so a small change can turn them red.

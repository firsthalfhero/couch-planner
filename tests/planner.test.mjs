import { test } from "node:test";
import assert from "node:assert/strict";
import { loadPlanner } from "./harness.mjs";

const P = loadPlanner();
const fit = (state) => P.load(state);

test("library pieces all have a footprint", () => {
  for (const [key, t] of Object.entries(P.LIB)) {
    assert.ok(t.name, `${key} has a name`);
    assert.ok(t.poly || (t.w > 0 && t.d > 0), `${key} has w/d or poly`);
  }
});

test("presets that should fit report no problems", () => {
  for (const name of ["NIMB", "CL45", "CLK7", "CLK8", "NIML", "HAVEN", "QUANT", "STRETCH", "KOSK", "EMPTY"]) {
    const r = fit(P.presets[name]());
    assert.deepEqual([...r.msgs], [], `${name}: ${[...r.msgs].join("; ")}`);
  }
});

test("King's original Zaza layout hits the door swing with flex arms", () => {
  const r = fit(P.presets.KING());
  assert.ok(r.msgs.some((m) => /door swing/.test(m)));
});

test("option A (Zaza, fixed-arm 2.5-seater) fits", () => {
  assert.deepEqual([...fit(P.presets.OPTA()).msgs], []);
});

test("option B (Nimbus, one 800 and an arm under the window) fits", () => {
  assert.deepEqual([...fit(P.presets.OPTB()).msgs], []);
});

test("King rule: a corner cannot be attached to a media console", () => {
  const r = fit(
    P.preset([
      ["ccw", 3295.5, 944.5, 0],
      ["cmc", 2387.5, 617, 0],
    ]),
  );
  assert.ok(r.msgs.some((m) => /King rule: corners cannot be attached/.test(m)));
  assert.equal(r.bad.size, 2, "corner and console both marked red");
});

test("King rule: a corner cannot be attached to an arm", () => {
  const r = fit(
    P.preset([
      ["c45", 3725.4, 1533.8, 45],
      ["nac", 3720, 1960.8, 90],
    ]),
  );
  assert.ok(
    r.msgs.some((m) => /King rule: corners cannot be attached/.test(m)),
    [...r.msgs].join("; "),
  );
});

test("King rule: curved corner (90°) needs a fixed chair on one side", () => {
  const twoRecliners = fit(
    P.preset([
      ["ccc", 2500, 2500, 0],
      ["c8r", 1467.5, 2152, 0],
      ["c8r", 2652, 3532.5, 90],
    ]),
  );
  assert.ok(twoRecliners.msgs.some((m) => /fixed chair on at least one side/.test(m)));
  const oneFixed = fit(
    P.preset([
      ["ccc", 2500, 2500, 0],
      ["c8f", 1467.5, 2152, 0],
      ["c8r", 2652, 3532.5, 90],
    ]),
  );
  assert.ok(!oneFixed.msgs.some((m) => /fixed chair/.test(m)));
});

test("media console between two seats is allowed", () => {
  const r = fit(
    P.preset([
      ["c7r", 2000, 2000, 0],
      ["cmc", 2432.5, 1980, 0],
      ["c7r", 2865, 2000, 0],
    ]),
  );
  assert.deepEqual([...r.msgs], []);
});

test("wedge console is wide at the back (338/418) and narrow at the front (160/240)", () => {
  const xs = (k) => P.LIB[k].poly.map((p) => p[0]);
  assert.equal(Math.max(...xs("cwc")) - Math.min(...xs("cwc")), 338);
  assert.equal(Math.max(...xs("cww")) - Math.min(...xs("cww")), 418);
  const front = P.LIB.cww.poly.filter((p) => p[1] === 996).map((p) => p[0]);
  assert.equal(Math.abs(front[0] - front[1]), 240);
});

test("SVG export renders", () => {
  fit(P.presets.NIML());
  const out = P.exportSVG();
  assert.match(out.svg, /^<svg[\s>]/);
});

// Loads src/app.js in Node with a minimal DOM stub and returns the planner's test API
// (see the test hook at the end of app.js). No browser or dependencies needed.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const appPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "app.js");

export function loadPlanner() {
  const els = {};
  const el = (id) =>
    (els[id] ??= {
      id,
      value: "",
      innerHTML: "",
      textContent: "",
      hidden: false,
      disabled: false,
      clientWidth: 700,
      classList: { toggle() {}, add() {}, remove() {}, contains: () => false },
      style: {},
      dataset: {},
      addEventListener() {},
      setPointerCapture() {},
      getScreenCTM: () => null,
      closest: () => ({ open: false }),
      querySelectorAll: () => [],
      get tagName() {
        return "DIV";
      },
    });
  const store = {};
  const context = vm.createContext({
    console,
    Math,
    JSON,
    Object,
    Array,
    Number,
    String,
    Set,
    Map,
    Promise,
    Date,
    isFinite,
    parseFloat,
    parseInt,
    document: {
      getElementById: el,
      querySelectorAll: () => [],
      querySelector: () => null,
      addEventListener() {},
      activeElement: null,
      documentElement: { dataset: {} },
      body: { classList: { toggle() {}, add() {}, remove() {} } },
    },
    localStorage: {
      getItem: (k) => store[k] ?? null,
      setItem: (k, v) => {
        store[k] = String(v);
      },
    },
    ResizeObserver: class {
      observe() {}
    },
    navigator: {},
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    __PLANNER_TEST__: true,
  });
  context.globalThis = context;
  vm.runInContext(readFileSync(appPath, "utf8"), context, { filename: "app.js" });
  const api = context.__PLANNER_TEST__;
  if (!api || api === true) throw new Error("app.js did not expose the test hook");
  return api;
}

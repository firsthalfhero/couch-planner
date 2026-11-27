// Builds dist/index.html: one self-contained file (CSS and JS inlined) that can be
// opened straight from disk or published as a single-page artifact.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = (f) => path.join(root, "src", f);

const [html, css, js] = await Promise.all([
  readFile(src("index.html"), "utf8"),
  readFile(src("styles.css"), "utf8"),
  readFile(src("app.js"), "utf8"),
]);

if (js.includes("</script")) throw new Error("app.js contains '</script', which would break inlining");

const linkTag = /<link rel="stylesheet" href="styles\.css"\s*\/?>/;
const scriptTag = /<script src="app\.js"><\/script>/;
if (!linkTag.test(html) || !scriptTag.test(html))
  throw new Error("src/index.html must reference styles.css and app.js");

const out = html
  .replace(linkTag, () => `<style>\n${css}</style>`)
  .replace(scriptTag, () => `<script>\n${js}</script>`);

await mkdir(path.join(root, "dist"), { recursive: true });
await writeFile(path.join(root, "dist", "index.html"), out);
console.log(`dist/index.html written (${(out.length / 1024).toFixed(1)} KB)`);

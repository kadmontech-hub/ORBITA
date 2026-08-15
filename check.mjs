import { readFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

const root = process.cwd();
const required = [
  "src/index.html",
  "src/styles.css",
  "src/app.js",
  "src/data.js",
  "src/assets/orbita-mark.svg",
  "vercel.json",
  "package.json",
  "PROJECT_STATUS.md",
  "docs/ORBITA_CANON_V0.1.md",
  ".github/workflows/validate.yml"
];

for (const file of required) {
  await access(path.join(root, file), constants.R_OK);
}

const html = await readFile(path.join(root, "src/index.html"), "utf8");
const css = await readFile(path.join(root, "src/styles.css"), "utf8");
const js = await readFile(path.join(root, "src/app.js"), "utf8");

const checks = [
  [html.includes('name="viewport"'), "viewport meta"],
  [html.includes('id="app"'), "app root"],
  [css.includes("@media"), "responsive CSS"],
  [css.includes(":focus-visible"), "keyboard focus styles"],
  [js.includes("renderView"), "view router"],
  [js.includes("openCommandPalette"), "command palette"],
  [js.includes("openPersonDrawer"), "person detail drawer"]
];

for (const [ok, label] of checks) {
  if (!ok) throw new Error(`Check failed: ${label}`);
}

console.log(`Checks passed (${checks.length + required.length} assertions).`);

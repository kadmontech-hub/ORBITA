import { readFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

const root = process.cwd();
const required = [
  "index.html",
  "styles.css",
  "app.js",
  "data.js",
  "404.html",
  "orbita-mark.svg",
  "vercel.json",
  "package.json",
  "PROJECT_STATUS.md",
  "ORBITA_CANON_V0.1.md"
];

for (const file of required) {
  await access(path.join(root, file), constants.R_OK);
}

const html = await readFile(path.join(root, "index.html"), "utf8");
const css = await readFile(path.join(root, "styles.css"), "utf8");
const js = await readFile(path.join(root, "app.js"), "utf8");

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

import { cp, mkdir, rm, access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "dist");
const sourceFiles = ["index.html", "styles.css", "app.js", "data.js", "404.html", "orbita-mark.svg"];

async function ensure(file) {
  try {
    await access(path.join(root, file), constants.R_OK);
  } catch {
    throw new Error(`Missing required source file: ${file}`);
  }
}

for (const file of sourceFiles) await ensure(file);

await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, "assets"), { recursive: true });

for (const file of ["index.html", "styles.css", "app.js", "data.js", "404.html"]) {
  await cp(path.join(root, file), path.join(output, file));
}
await cp(path.join(root, "orbita-mark.svg"), path.join(output, "assets", "orbita-mark.svg"));

const html = await readFile(path.join(output, "index.html"), "utf8");
if (!html.includes("ORBITA") || !html.includes('id="app"')) {
  throw new Error("Build sanity check failed: index.html is incomplete.");
}

console.log(`ORBITA build complete → ${output}`);

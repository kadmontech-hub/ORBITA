import { cp, mkdir, rm, access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

const root = process.cwd();
const source = path.join(root, "src");
const output = path.join(root, "dist");

async function ensure(file) {
  try {
    await access(path.join(source, file), constants.R_OK);
  } catch {
    throw new Error(`Missing required source file: src/${file}`);
  }
}

for (const file of ["index.html", "styles.css", "app.js", "data.js"]) {
  await ensure(file);
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });

const html = await readFile(path.join(output, "index.html"), "utf8");
if (!html.includes("ORBITA") || !html.includes('id="app"')) {
  throw new Error("Build sanity check failed: index.html is incomplete.");
}

console.log(`ORBITA build complete → ${output}`);

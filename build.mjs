import { access, cp, mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "dist");
const publicFiles = ["index.html", "styles.css", "app.js", "core.js", "seed.js", "404.html"];

for (const file of [...publicFiles, "orbita-mark.svg"]) await access(path.join(root, file));
await rm(out, { recursive: true, force: true });
await mkdir(path.join(out, "assets"), { recursive: true });
for (const file of publicFiles) await cp(path.join(root, file), path.join(out, file));
await cp(path.join(root, "orbita-mark.svg"), path.join(out, "assets", "orbita-mark.svg"));
const html = await readFile(path.join(out, "index.html"), "utf8");
if (!html.includes("ORBITA") || !html.includes('id="view-root"')) throw new Error("Build sanity check failed.");
console.log(`ORBITA build complete → ${out}`);

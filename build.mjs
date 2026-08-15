import { access, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "dist");
const publicFiles = ["index.html", "styles.css", "app.js", "core.js", "seed.js", "auth.js", "cloud.js", "config.js", "404.html"];

for (const file of [...publicFiles, "orbita-mark.svg"]) await access(path.join(root, file));
await rm(out, { recursive: true, force: true });
await mkdir(path.join(out, "assets"), { recursive: true });
for (const file of publicFiles) await cp(path.join(root, file), path.join(out, file));
await cp(path.join(root, "orbita-mark.svg"), path.join(out, "assets", "orbita-mark.svg"));

const replacements = {
  "__ORBITA_SUPABASE_URL__": process.env.ORBITA_SUPABASE_URL || "__ORBITA_SUPABASE_URL__",
  "__ORBITA_SUPABASE_PUBLISHABLE_KEY__": process.env.ORBITA_SUPABASE_PUBLISHABLE_KEY || "__ORBITA_SUPABASE_PUBLISHABLE_KEY__",
  "__ORBITA_APP_URL__": process.env.ORBITA_APP_URL || "__ORBITA_APP_URL__"
};
let config = await readFile(path.join(out, "config.js"), "utf8");
for (const [placeholder, value] of Object.entries(replacements)) config = config.replaceAll(placeholder, String(value).replaceAll("\\", "\\\\").replaceAll('"', '\\"'));
await writeFile(path.join(out, "config.js"), config);

const html = await readFile(path.join(out, "index.html"), "utf8");
if (!html.includes("ORBITA") || !html.includes('id="view-root"') || !html.includes('id="auth-shell"')) throw new Error("Build sanity check failed.");
console.log(`ORBITA build complete → ${out}`);
console.log(process.env.ORBITA_SUPABASE_URL && process.env.ORBITA_SUPABASE_PUBLISHABLE_KEY ? "Cloud auth config: injected" : "Cloud auth config: not set (local mode remains available)");

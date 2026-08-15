import { access, cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "dist");
const publicFiles = ["index.html", "styles.css", "app.js", "core.js", "seed.js", "auth.js", "cloud.js", "config.js", "404.html"];

for (const file of [...publicFiles, "orbita-mark.svg"]) await access(path.join(root, file));

function validateCloudEnv() {
  const url = process.env.ORBITA_SUPABASE_URL || "";
  const key = process.env.ORBITA_SUPABASE_PUBLISHABLE_KEY || "";
  const appUrl = process.env.ORBITA_APP_URL || "";
  const supplied = [url, key, appUrl].filter(Boolean).length;
  if (supplied === 0) return { configured: false, url: "", key: "", appUrl: "" };
  if (supplied !== 3) throw new Error("Cloud build config is partial. Set ORBITA_SUPABASE_URL, ORBITA_SUPABASE_PUBLISHABLE_KEY and ORBITA_APP_URL together.");
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)) throw new Error("ORBITA_SUPABASE_URL is invalid.");
  if (!key.startsWith("sb_publishable_")) throw new Error("ORBITA_SUPABASE_PUBLISHABLE_KEY must be a modern sb_publishable_ key. Secret/service/legacy keys are rejected from browser builds.");
  let parsed;
  try { parsed = new URL(appUrl); } catch { throw new Error("ORBITA_APP_URL is invalid."); }
  if (parsed.protocol !== "https:" && parsed.hostname !== "localhost") throw new Error("ORBITA_APP_URL must use HTTPS (localhost excepted for development).");
  return { configured: true, url, key, appUrl: appUrl.replace(/\/$/, "") };
}

const cloud = validateCloudEnv();

await rm(out, { recursive: true, force: true });
await mkdir(path.join(out, "assets"), { recursive: true });
for (const file of publicFiles) await cp(path.join(root, file), path.join(out, file));
await cp(path.join(root, "orbita-mark.svg"), path.join(out, "assets", "orbita-mark.svg"));

const replacements = {
  "__ORBITA_SUPABASE_URL__": cloud.url || "__ORBITA_SUPABASE_URL__",
  "__ORBITA_SUPABASE_PUBLISHABLE_KEY__": cloud.key || "__ORBITA_SUPABASE_PUBLISHABLE_KEY__",
  "__ORBITA_APP_URL__": cloud.appUrl || "__ORBITA_APP_URL__"
};
let config = await readFile(path.join(out, "config.js"), "utf8");
for (const [placeholder, value] of Object.entries(replacements)) {
  config = config.replaceAll(placeholder, String(value).replaceAll("\\", "\\\\").replaceAll('"', '\\"'));
}
await writeFile(path.join(out, "config.js"), config);

const html = await readFile(path.join(out, "index.html"), "utf8");
if (!html.includes("ORBITA") || !html.includes('id="view-root"') || !html.includes('id="auth-shell"')) {
  throw new Error("Build sanity check failed.");
}

console.log(`ORBITA build complete → ${out}`);
console.log(cloud.configured ? "Cloud auth config: validated + injected" : "Cloud auth config: not set (local mode remains available)");

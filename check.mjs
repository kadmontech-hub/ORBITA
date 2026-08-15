import { access, readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const required = [
  "index.html","styles.css","app.js","core.js","seed.js","auth.js","cloud.js","config.js","orbita-mark.svg",
  "vercel.json","package.json","README.md","PROJECT_STATUS.md","QA-REPORT.md","ORBITA_CANON_V0.5.md",
  "AUTH-SETUP.md","SECURITY.md","AUDIT-REPORT-V0.5.md",".env.example","SUPABASE-SCHEMA.sql"
];
for (const file of required) await access(path.join(root, file));

const html = await readFile(path.join(root,"index.html"),"utf8");
const css = await readFile(path.join(root,"styles.css"),"utf8");
const app = await readFile(path.join(root,"app.js"),"utf8");
const core = await readFile(path.join(root,"core.js"),"utf8");
const auth = await readFile(path.join(root,"auth.js"),"utf8");
const cloud = await readFile(path.join(root,"cloud.js"),"utf8");
const sql = await readFile(path.join(root,"supabase/schema.sql"),"utf8");

const checks = [
  [html.includes('id="view-root"'),"view root"],
  [html.includes('id="auth-shell"'),"auth shell"],
  [html.includes('id="onboarding-shell"'),"onboarding shell"],
  [html.includes('id="sync-chip"'),"sync status"],
  [html.includes('id="import-csv-file"'),"CSV input"],
  [css.includes("--acid:#dcff00"),"acid palette"],
  [css.includes("--blue:#2747ff"),"blue palette"],
  [css.includes("ORBITA V0.5"),"V0.5 UX layer"],
  [css.includes(":focus-visible"),"keyboard focus"],
  [app.includes("function todayView"),"today route"],
  [app.includes("function peopleView"),"people route"],
  [app.includes("function networkView"),"network route"],
  [app.includes("function agendaView"),"agenda route"],
  [app.includes("function dataView"),"data route"],
  [app.includes("function showAuth"),"auth UI"],
  [app.includes("function showOnboarding"),"onboarding UI"],
  [app.includes("function openHelp"),"help center"],
  [app.includes("function openAuditDrawer"),"workspace audit UI"],
  [app.includes("function donutBackground"),"data-driven network distribution"],
  [app.includes("EN CADENCIA"),"factual relationship pulse"],
  [!app.includes("información recuperable"),"no fabricated recoverable-hours metric"],
  [app.includes("scheduleCloudSync"),"cloud sync"],
  [app.includes("submitEntityForm"),"CRUD"],
  [app.includes("openMeetingBrief"),"meeting brief"],
  [core.includes("computeSignals"),"signal engine"],
  [core.includes("parseContactsCSV"),"CSV parser"],
  [core.includes("auditStore"),"data audit"],
  [core.includes("repairStore"),"data repair"],
  [auth.includes('/token?grant_type=password'),"password auth"],
  [auth.includes('/recover'),"password recovery"],
  [cloud.includes('orbita_workspaces'),"cloud workspace API"],
  [sql.includes('enable row level security'),"RLS enabled"],
  [sql.includes('auth.uid()'),"user isolation policy"]
];
for (const [ok,label] of checks) if (!ok) throw new Error(`Check failed: ${label}`);

for (const file of ["app.js","core.js","seed.js","auth.js","cloud.js","config.js","build.mjs","dev.mjs"]) {
  const result = spawnSync(process.execPath,["--check",path.join(root,file)],{encoding:"utf8"});
  if (result.status !== 0) throw new Error(`${file} syntax failed:\n${result.stderr}`);
}

const declaredActions = [...new Set((html+app).match(/data-action=\\?"([a-z0-9-]+)/g)?.map(x=>x.match(/data-action=\\?"([a-z0-9-]+)/)[1])||[])];
const handledActions = new Set([...app.matchAll(/action === "([a-z0-9-]+)"/g)].map(m=>m[1]));
const missingActions = declaredActions.filter(action=>!handledActions.has(action));
if (missingActions.length) throw new Error(`Unimplemented UI actions: ${missingActions.join(", ")}`);

const routes = [...new Set((html+app).match(/data-route=\\?"([a-z0-9-]+)/g)?.map(x=>x.match(/data-route=\\?"([a-z0-9-]+)/)[1])||[])];
const allowedRoutes = new Set(["today","people","network","agenda","data"]);
const invalidRoutes = routes.filter(route=>!allowedRoutes.has(route));
if (invalidRoutes.length) throw new Error(`Invalid routes: ${invalidRoutes.join(", ")}`);

if (/sb_secret_|service_role/i.test(app+auth+cloud+(await readFile(path.join(root,"config.js"),"utf8")))) {
  throw new Error("Security check failed: browser bundle mentions a secret/service-role key.");
}

console.log(`Checks passed (${required.length + checks.length + 10} assertions; ${declaredActions.length} UI actions covered).`);

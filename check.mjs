import { access, readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const required = ["index.html","styles.css","app.js","core.js","seed.js","orbita-mark.svg","vercel.json","package.json","README.md","PROJECT_STATUS.md","QA-REPORT.md"];
for (const file of required) await access(path.join(root,file));
const html = await readFile(path.join(root,"index.html"),"utf8");
const css = await readFile(path.join(root,"styles.css"),"utf8");
const app = await readFile(path.join(root,"app.js"),"utf8");
const core = await readFile(path.join(root,"core.js"),"utf8");
const checks = [
  [html.includes('id="view-root"'),"view root"],
  [html.includes('data-action="open-capture"'),"global capture"],
  [css.includes("@media(max-width:720px)"),"mobile breakpoint"],
  [css.includes(":focus-visible"),"keyboard focus"],
  [app.includes("localStorage"),"local persistence"],
  [app.includes("submitEntityForm"),"CRUD forms"],
  [app.includes("export-json"),"JSON export"],
  [app.includes("import-json"),"JSON import"],
  [app.includes("openMeetingBrief"),"meeting brief"],
  [core.includes("computeSignals"),"signal engine"]
];
for (const [ok,label] of checks) if (!ok) throw new Error(`Check failed: ${label}`);
for (const file of ["app.js","core.js","seed.js","build.mjs","dev.mjs"]) {
  const result = spawnSync(process.execPath,["--check",path.join(root,file)],{encoding:"utf8"});
  if (result.status !== 0) throw new Error(`${file} syntax failed:\n${result.stderr}`);
}
console.log(`Checks passed (${required.length + checks.length + 5} assertions).`);

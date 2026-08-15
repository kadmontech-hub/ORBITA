import { access, readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
const root=process.cwd();
const required=["index.html","styles.css","app.js","core.js","seed.js","orbita-mark.svg","vercel.json","package.json","README.md","PROJECT_STATUS.md","QA-REPORT.md"];
for(const f of required) await access(path.join(root,f));
const html=await readFile(path.join(root,"index.html"),"utf8"),css=await readFile(path.join(root,"styles.css"),"utf8"),app=await readFile(path.join(root,"app.js"),"utf8"),core=await readFile(path.join(root,"core.js"),"utf8");
const checks=[
[html.includes('id="view-root"'),"view root"],[html.includes('id="import-csv-file"'),"CSV input"],[css.includes("--acid:#dcff00"),"acid palette"],[css.includes("--blue:#2747ff"),"blue palette"],[css.includes("@media(max-width:620px)"),"mobile"],[css.includes(":focus-visible"),"keyboard focus"],[css.includes("ORBITA V0.4 — READABILITY"),"V0.4 readability layer"],[app.includes("function todayView"),"today route"],[app.includes("function peopleView"),"people route"],[app.includes("function networkView"),"network route"],[app.includes("function agendaView"),"agenda route"],[app.includes("function dataView"),"data route"],[app.includes("calendarWeekView"),"week agenda"],[app.includes("meetingRow"),"day agenda renderer"],[app.includes("agenda-select-date"),"agenda date drilldown"],[app.includes("submitEntityForm"),"CRUD"],[app.includes("openMeetingBrief"),"meeting brief"],[app.includes("importCsvFile"),"CSV import"],[app.includes("export-report"),"report export"],[core.includes("computeSignals"),"signal engine"],[core.includes("parseContactsCSV"),"CSV parser"]];
for(const [ok,label] of checks) if(!ok) throw new Error(`Check failed: ${label}`);
for(const f of ["app.js","core.js","seed.js","build.mjs","dev.mjs"]){const r=spawnSync(process.execPath,["--check",path.join(root,f)],{encoding:"utf8"});if(r.status!==0)throw new Error(`${f} syntax failed:\n${r.stderr}`)}

const declaredActions=[...new Set((html+app).match(/data-action=\\?"([a-z0-9-]+)/g)?.map(x=>x.match(/data-action=\\?"([a-z0-9-]+)/)[1])||[])];
const handledActions=new Set([...app.matchAll(/action === "([a-z0-9-]+)"/g)].map(m=>m[1]));
const missingActions=declaredActions.filter(a=>!handledActions.has(a));
if(missingActions.length) throw new Error(`Unimplemented UI actions: ${missingActions.join(", ")}`);
const routes=[...new Set((html+app).match(/data-route=\\?"([a-z0-9-]+)/g)?.map(x=>x.match(/data-route=\\?"([a-z0-9-]+)/)[1])||[])];
const allowedRoutes=new Set(["today","people","network","agenda","data"]);
const invalidRoutes=routes.filter(r=>!allowedRoutes.has(r));
if(invalidRoutes.length) throw new Error(`Invalid routes: ${invalidRoutes.join(", ")}`);
console.log(`Checks passed (${required.length+checks.length+7} assertions; ${declaredActions.length} UI actions covered).`);

import { people, signals, meetings, connections, memoryEvents } from "./data.js";

const state = {
  view: "today",
  personFilter: "Todos",
  graphFilter: "Todas",
  resolvedSignals: new Set()
};

const viewRoot = document.querySelector("#view-root");
const pageTitle = document.querySelector("#page-title");
const drawerShell = document.querySelector("#drawer-shell");
const drawerContent = document.querySelector("#drawer-content");
const commandShell = document.querySelector("#command-shell");
const commandInput = document.querySelector("#command-input");
const commandResults = document.querySelector("#command-results");
const sidebar = document.querySelector("#sidebar");
const mobileScrim = document.querySelector("#mobile-scrim");
const toastStack = document.querySelector("#toast-stack");

const iconPaths = {
  spark: '<path d="M12 3l1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z"/><path d="M5 14l.8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14Z"/>',
  network: '<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.3 8.1l2.8 7.4M15.8 8l-2.6 7.5M8.4 7.2l7.1-.8"/>',
  people: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/><circle cx="15.8" cy="8.2" r="1.2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1"/>',
  memory: '<path d="M9 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M10.3 4.6 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 4.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  trend: '<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v5h5M8 12h8M8 16h6"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  command: '<path d="M9 6H6a3 3 0 1 1 3-3v18a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V3a3 3 0 1 1 3 3H6"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  external: '<path d="M14 3h7v7M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
};

function icon(name, size = 18) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.spark}</svg>`;
}

function hydrateIcons(scope = document) {
  scope.querySelectorAll("[data-icon]").forEach(el => {
    el.innerHTML = icon(el.dataset.icon);
  });
}

const getPerson = id => people.find(p => p.id === id);

function avatar(p, cls = "") {
  return `<div class="avatar ${cls}" aria-hidden="true">${p.initials}</div>`;
}

function personCell(p) {
  return `<div class="person-cell">${avatar(p)}<div><strong>${p.name}</strong><span>${p.role} · ${p.company}</span></div></div>`;
}

function pageHead(kicker, title, description, actions = "") {
  return `
    <div class="page-head">
      <div>
        <div class="eyebrow">${kicker}</div>
        <h1>${title}</h1>
        ${description ? `<p>${description}</p>` : ""}
      </div>
      ${actions ? `<div class="page-actions">${actions}</div>` : ""}
    </div>`;
}

function metric(label, value, meta, iconName, metaClass = "") {
  return `
    <div class="card metric-card">
      <div class="metric-label"><span>${label}</span>${icon(iconName)}</div>
      <div class="metric-value">${value}</div>
      <div class="metric-meta ${metaClass}">${meta}</div>
    </div>`;
}

function todayView() {
  const sofia = getPerson("sofia");
  const openSignals = signals.filter((_, i) => !state.resolvedSignals.has(i)).slice(0, 4);
  return `
    ${pageHead("INTELIGENCIA RELACIONAL", "Tu red, con contexto.", "ORBITA prioriza las relaciones, compromisos y oportunidades que merecen tu atención hoy.",
      `<button class="btn" data-action="add-person">${icon("plus")} Agregar persona</button>
       <button class="btn btn-primary" data-action="ask-orbita">${icon("spark")} Preguntar a ORBITA</button>`)}
    <div class="grid dashboard-grid">
      <div class="grid">
        <section class="card hero-orbit">
          <div class="hero-copy">
            <div class="eyebrow">PULSO DE HOY</div>
            <h2>Hay <span>3 relaciones</span> que pueden mover tu semana.</h2>
            <p>Una reunión próxima, un vínculo que se está enfriando y una conexión de alto valor. ORBITA ya ordenó el contexto.</p>
            <div class="hero-actions">
              <button class="btn btn-primary" data-view-jump="radar">${icon("radar")} Ver prioridades</button>
              <button class="btn btn-ghost" data-view-jump="network">${icon("network")} Explorar mi red</button>
            </div>
          </div>
          <div class="hero-orbit-visual" aria-hidden="true">
            <div class="orbit-ring r1"></div><div class="orbit-ring r2"></div><div class="orbit-ring r3"></div>
            <div class="orbit-core"></div>
            <div class="orbit-node n1">SM</div><div class="orbit-node n2">MF</div><div class="orbit-node n3">VR</div><div class="orbit-node n4">TA</div>
          </div>
        </section>

        <div class="grid grid-4">
          ${metric("Relaciones activas", "8", `${icon("trend", 11)} +2 este mes`, "people", "up")}
          ${metric("Señales abiertas", `${signals.length - state.resolvedSignals.size}`, "2 requieren atención", "radar", "warn")}
          ${metric("Compromisos", "4", "1 vencido", "check", "warn")}
          ${metric("Conexiones sugeridas", "3", "91% mejor match", "link", "up")}
        </div>

        <section class="card">
          <div class="card-head">
            <div class="card-title">${icon("radar")}<strong>Prioridades relacionales</strong><span>Ordenadas por contexto, no por ruido.</span></div>
            <button class="card-head-action" data-view-jump="radar">Ver radar completo →</button>
          </div>
          <div class="signal-list">
            ${openSignals.map((s, idx) => signalRow(s, signals.indexOf(s))).join("")}
          </div>
        </section>
      </div>

      <div class="grid">
        <section class="card meeting-preview">
          <div class="meeting-time-row">
            <div>
              <div class="meeting-date">PRÓXIMA REUNIÓN · HOY</div>
              <div class="meeting-time">10:30</div>
            </div>
            <span class="soft-pill">en 42 min</span>
          </div>
          <div class="person-line">
            ${avatar(sofia)}
            <div><strong>${sofia.name}</strong><span>${sofia.role} · ${sofia.company}</span></div>
          </div>
          <div class="divider"></div>
          <dl>
            <div class="mini-fact"><dt>Objetivo</dt><dd>Mostrar dirección de ORBITA y obtener feedback.</dd></div>
            <div class="mini-fact"><dt>Recordá</dt><dd>Debés enviar una intro con Mateo.</dd></div>
            <div class="mini-fact"><dt>Señal</dt><dd>Interés alto en comunidad y onboarding.</dd></div>
          </dl>
          <button class="btn full-width" data-meeting="m1">${icon("spark")} Abrir meeting brief</button>
        </section>

        <section class="card agent-card">
          <div class="agent-top">
            <div class="agent-orb"></div>
            <div><strong>ORBITA</strong><span>Agente relacional · Demo</span></div>
          </div>
          <blockquote>“Antes de hablar con Sofía, resolvería la intro pendiente. Es una acción pequeña con impacto directo en confianza.”</blockquote>
          <div class="agent-input" data-action="ask-orbita">
            <span>Preguntame sobre tu red…</span>
            <button aria-label="Enviar">${icon("arrow")}</button>
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <div class="card-title">${icon("link")}<strong>Conexión destacada</strong></div>
            <span class="connection-score">91% match</span>
          </div>
          <div class="connection-card">
            <div class="connection-people">
              <div class="connection-pair">${avatar(getPerson("sofia"))}${avatar(getPerson("mateo"))}</div>
              <div><strong style="font-size:11px">${getPerson("sofia").name} ↔ ${getPerson("mateo").name}</strong><div class="muted" style="font-size:9px;margin-top:3px">SaaS B2B · IA · Early stage</div></div>
            </div>
            <p style="margin-top:12px">Hay una razón concreta para presentarlos: Sofía está explorando capital inteligente y Mateo busca founders con producto sólido.</p>
            <button class="btn btn-small" data-view-jump="connect">Evaluar conexión</button>
          </div>
        </section>
      </div>
    </div>`;
}

function signalIcon(type) {
  const map = {
    followup: ["clock", "warn"],
    meeting: ["calendar", ""],
    intro: ["link", ""],
    decay: ["alert", "rose"],
    opportunity: ["trend", ""],
    memory: ["memory", ""]
  };
  return map[type] || ["spark", ""];
}

function signalRow(s, index) {
  const p = getPerson(s.personId);
  const [i, cls] = signalIcon(s.type);
  const priorityClass = s.priority === "Alta" ? "high" : s.priority === "Media" ? "medium" : "";
  return `
    <div class="signal-row" data-signal-index="${index}">
      <div class="signal-icon ${cls}">${icon(i)}</div>
      <div class="signal-main">
        <strong>${s.title}</strong>
        <p>${s.body}</p>
        <div class="signal-meta">
          <span class="priority-pill ${priorityClass}">${s.priority}</span>
          <button class="soft-pill" style="background:transparent;cursor:pointer" data-person="${p.id}">${p.name}</button>
        </div>
      </div>
      <div class="signal-actions">
        <div>
          <div class="signal-time">${s.time}</div>
          <button class="btn btn-small" data-signal-action="${index}">${s.action}</button>
        </div>
      </div>
    </div>`;
}

function networkView() {
  return `
    ${pageHead("MAPA RELACIONAL", "Tu red no es una lista.", "Explorá cercanía, momentum y contexto. El mapa es una representación conceptual del futuro grafo relacional de ORBITA.",
      `<button class="btn">${icon("filter")} Filtros</button><button class="btn btn-primary" data-action="ask-network">${icon("spark")} Analizar mi red</button>`)}
    <div class="filters">
      ${["Todas", "Círculo cercano", "Estratégica", "En riesgo"].map(f => `<button class="filter ${state.graphFilter === f ? "active" : ""}" data-graph-filter="${f}">${f}</button>`).join("")}
    </div>
    <section class="card graph-card">
      <div class="graph-toolbar">
        <button class="btn btn-small" data-toast="Zoom del mapa: placeholder.">${icon("plus")}</button>
        <button class="btn btn-small" data-toast="Centrado en tu nodo.">${icon("person")}</button>
      </div>
      <div class="graph-legend">
        <span class="legend-item"><span class="legend-dot green"></span>Cercana</span>
        <span class="legend-item"><span class="legend-dot"></span>Activa</span>
        <span class="legend-item"><span class="legend-dot violet"></span>Estratégica</span>
      </div>
      <div class="relationship-graph">${graphSvg()}</div>
    </section>`;
}

function graphSvg() {
  const filter = state.graphFilter;
  const visible = people.filter(p => {
    if (filter === "Todas") return true;
    if (filter === "En riesgo") return p.momentum === "En riesgo";
    return p.tier === filter;
  });

  const coords = {
    sofia: [31, 27],
    mateo: [70, 24],
    valentina: [76, 58],
    tomas: [61, 77],
    julieta: [26, 72],
    nicolas: [17, 48],
    camila: [43, 16],
    bruno: [84, 39]
  };
  const cx = 50, cy = 49;
  const edgeHtml = visible.map(p => {
    const [x,y] = coords[p.id];
    return `<line class="graph-edge ${p.strength > 80 ? "strong" : ""}" x1="${cx}%" y1="${cy}%" x2="${x}%" y2="${y}%"/>`;
  }).join("");

  const nodeHtml = visible.map(p => {
    const [x,y] = coords[p.id];
    const r = p.strength > 84 ? 25 : p.strength > 70 ? 22 : 19;
    return `<g class="graph-node" data-graph-person="${p.id}" transform="translate(${x} ${y})">
      <circle r="${r / 5.5}"/>
      <text y="1.1">${p.initials}</text>
      <text class="graph-name" y="${r/5.5 + 3.5}">${p.name.split(" ")[0]}</text>
    </g>`;
  }).join("");

  return `
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-label="Mapa demo de relaciones">
      <defs>
        <radialGradient id="userGradient"><stop offset="0%" stop-color="#8ea9ff"/><stop offset="100%" stop-color="#383a79"/></radialGradient>
      </defs>
      <circle class="graph-ring" cx="50" cy="49" r="14"/>
      <circle class="graph-ring" cx="50" cy="49" r="27"/>
      <circle class="graph-ring" cx="50" cy="49" r="39"/>
      ${edgeHtml}
      <g class="graph-node user-node" transform="translate(50 49)">
        <circle r="5.8"/><text y="1.1">IG</text><text class="graph-name" y="10">Vos</text>
      </g>
      ${nodeHtml}
    </svg>`;
}

function peopleView() {
  const filters = ["Todos", "Círculo cercano", "Estratégica", "Activa", "En riesgo"];
  const filtered = people.filter(p => {
    if (state.personFilter === "Todos") return true;
    if (state.personFilter === "En riesgo") return p.momentum === "En riesgo";
    return p.tier === state.personFilter;
  });
  return `
    ${pageHead("RELACIONES", "Personas con historia.", "Cada perfil reúne contexto, señales, compromisos e historia relacional. Los datos actuales son ficticios y funcionan como placeholder.",
      `<button class="btn">${icon("external")} Importar</button><button class="btn btn-primary" data-action="add-person">${icon("plus")} Nueva persona</button>`)}
    <div class="filters">
      ${filters.map(f => `<button class="filter ${state.personFilter === f ? "active" : ""}" data-person-filter="${f}">${f}</button>`).join("")}
    </div>
    <section class="card table-shell">
      <table class="data-table">
        <thead><tr><th>PERSONA</th><th>RELACIÓN</th><th>ÚLTIMO CONTACTO</th><th>FUERZA</th><th>MOMENTUM</th><th>PRÓXIMO</th></tr></thead>
        <tbody>
          ${filtered.map(p => `
            <tr data-person="${p.id}">
              <td>${personCell(p)}</td>
              <td><span class="soft-pill">${p.tier}</span></td>
              <td>${p.lastTouch}</td>
              <td><div class="strength"><div class="strength-bar"><span style="width:${p.strength}%"></span></div><strong>${p.strength}</strong></div></td>
              <td><span class="momentum ${p.momentum === "Subiendo" ? "up" : p.momentum === "En riesgo" ? "risk" : ""}">${p.momentum}</span></td>
              <td>${p.nextTouch}</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </section>`;
}

function radarView() {
  const openSignals = signals.filter((_, i) => !state.resolvedSignals.has(i));
  return `
    ${pageHead("RADAR", "Lo importante antes de que sea tarde.", "ORBITA detecta cambios de momentum, compromisos, oportunidades y relaciones que requieren atención.",
      `<button class="btn" data-toast="Preferencias del radar: placeholder.">${icon("settings")} Configurar radar</button>`)}
    <section class="card radar-summary">
      <div>
        <div class="eyebrow">LECTURA ACTUAL</div>
        <h2>${openSignals.length} señales merecen contexto.</h2>
        <p>Dos son urgentes: una relación estratégica con 18 días sin contacto y una reunión próxima con compromisos abiertos.</p>
      </div>
      <div class="radar-visual" aria-hidden="true">
        <div class="radar-sweep"></div>
        <span class="radar-point" style="left:27px;top:37px"></span>
        <span class="radar-point" style="right:22px;top:61px"></span>
        <span class="radar-point" style="left:57px;bottom:19px"></span>
      </div>
    </section>
    <section class="card space-top">
      <div class="card-head"><div class="card-title">${icon("radar")}<strong>Señales abiertas</strong><span>${openSignals.length} activas</span></div></div>
      <div class="signal-list">
        ${openSignals.length ? openSignals.map(s => signalRow(s, signals.indexOf(s))).join("") : `<div class="empty-state"><div><div class="empty-orbit"></div><h3>Radar limpio</h3><p>Marcaste todas las señales demo como atendidas.</p></div></div>`}
      </div>
    </section>`;
}

function meetingsView() {
  return `
    ${pageHead("MEETING BRIEF", "Entrá a cada conversación con memoria.", "Antes de una reunión, ORBITA resume historia, pendientes, señales y oportunidades para que no empieces desde cero.",
      `<button class="btn" data-toast="Sincronización de calendario: placeholder.">${icon("calendar")} Sincronizar calendario</button>`)}
    <div class="grid grid-2">
      ${meetings.map(m => {
        const p = getPerson(m.personId);
        return `
          <article class="card meeting-card">
            <div class="meeting-card-top">
              <div class="meeting-card-time"><strong>${m.time}</strong><span>${m.date} · ${m.duration}</span></div>
              <div class="meeting-card-info">${personCell(p)}<p>${m.mode}</p></div>
              <button class="btn btn-small" data-meeting="${m.id}">${icon("spark")} Abrir brief</button>
            </div>
            <div class="meeting-card-body">
              <div class="section-label" style="margin-top:0">OBJETIVO</div>
              <p class="meeting-objective">${m.objective}</p>
              <div class="section-label">ORBITA SUGIERE</div>
              <ul class="bullet-list">${m.suggested.slice(0,2).map(x => `<li>${x}</li>`).join("")}</ul>
            </div>
          </article>`;
      }).join("")}
      <article class="card empty-state">
        <div>
          <div class="empty-orbit"></div>
          <h3>Los próximos briefs aparecerán solos.</h3>
          <p>En el producto real, ORBITA observará el calendario y preparará contexto antes de cada reunión.</p>
          <button class="btn" data-toast="Google Calendar es una integración placeholder.">Conectar calendario</button>
        </div>
      </article>
    </div>`;
}

function connectView() {
  return `
    ${pageHead("CONEXIONES", "Presentaciones con una razón real.", "ORBITA no conecta personas por similitud superficial. Busca intención, timing, reciprocidad y valor para ambas partes.",
      `<button class="btn" data-toast="Reglas de conexión: placeholder.">${icon("settings")} Reglas</button>`)}
    <div class="grid grid-3">
      ${connections.map(c => {
        const a = getPerson(c.a), b = getPerson(c.b);
        return `
          <article class="card connection-card">
            <div class="connection-people">
              <div class="connection-pair">${avatar(a)}${avatar(b)}</div>
              <span class="connection-score">${c.score}%</span>
            </div>
            <h3>${a.name.split(" ")[0]} ↔ ${b.name.split(" ")[0]}</h3>
            <p>${c.reason}</p>
            <div class="tag-row">${c.common.map(t => `<span class="tag">${t}</span>`).join("")}</div>
            <div class="connection-actions">
              <button class="btn btn-small" data-connect="${c.a}|${c.b}">${icon("mail")} Preparar intro</button>
              <button class="btn btn-small btn-ghost" data-toast="Sugerencia pospuesta.">Ahora no</button>
            </div>
          </article>`;
      }).join("")}
    </div>
    <section class="card space-top empty-state">
      <div>
        <div class="empty-orbit"></div>
        <h3>El valor está en el timing.</h3>
        <p>Cuando haya evidencia suficiente, nuevas conexiones aparecerán acá con una explicación auditable.</p>
      </div>
    </section>`;
}

function memoryView() {
  return `
    ${pageHead("MEMORIA RELACIONAL", "Una historia que no se pierde.", "Interacciones, hechos, compromisos e inferencias deberían conservar evidencia y tiempo. Esta línea temporal simula esa memoria longitudinal.",
      `<button class="btn" data-toast="Exportación de memoria: placeholder.">${icon("external")} Exportar</button>`)}
    <div class="grid dashboard-grid">
      <section class="card card-pad">
        <div class="timeline">
          ${memoryEvents.map(e => {
            const p = getPerson(e.personId);
            return `
              <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="card timeline-card">
                  <div class="timeline-meta"><span>${e.date}</span><span>·</span><span>${e.channel}</span></div>
                  <strong>${p.name}</strong>
                  <p>${e.text}</p>
                </div>
              </div>`;
          }).join("")}
        </div>
      </section>
      <div class="grid">
        <section class="card card-pad">
          <div class="eyebrow">PRINCIPIO</div>
          <h3 style="font-size:15px;margin:9px 0 7px">Hechos ≠ inferencias.</h3>
          <p class="drawer-text">La arquitectura futura debería diferenciar lo que efectivamente ocurrió de lo que ORBITA deduce, y conservar la evidencia original.</p>
          <div class="divider"></div>
          <div class="fact-list">
            <div class="fact-row">Cada memoria tiene fecha y origen.</div>
            <div class="fact-row">Las inferencias pueden cambiar.</div>
            <div class="fact-row">El usuario puede corregir contexto.</div>
          </div>
        </section>
        <section class="card card-pad">
          <div class="card-title">${icon("lock")}<strong>Privacidad por diseño</strong></div>
          <p class="drawer-text" style="margin-top:12px">Placeholder de producto: permisos explícitos, trazabilidad, control de borrado y límites claros para inferencias sensibles.</p>
        </section>
      </div>
    </div>`;
}

function settingsView() {
  const integrations = [
    ["G", "Google Calendar", "Reuniones y contexto temporal"],
    ["M", "Gmail", "Hilos, compromisos y seguimiento"],
    ["C", "Contactos", "Base inicial de personas"],
    ["W", "WhatsApp", "Placeholder · futura evaluación"],
    ["L", "LinkedIn", "Placeholder · sujeto a APIs y permisos"]
  ];
  return `
    ${pageHead("CONFIGURACIÓN", "Tu ORBITA.", "Centro conceptual para integraciones, privacidad, preferencias del agente y reglas de memoria.")}
    <div class="grid settings-grid">
      <section class="card settings-menu">
        <button class="active">${icon("person")} Perfil</button>
        <button>${icon("external")} Integraciones</button>
        <button>${icon("memory")} Memoria</button>
        <button>${icon("radar")} Radar</button>
        <button>${icon("lock")} Privacidad</button>
      </section>
      <section class="card">
        <div class="card-head"><div class="card-title"><strong>Integraciones</strong><span>Todo es placeholder en esta maqueta.</span></div></div>
        ${integrations.map(([mark, name, desc], i) => `
          <div class="integration">
            <div class="integration-mark">${mark}</div>
            <div class="integration-copy"><strong>${name}</strong><span>${desc}</span></div>
            <button class="btn btn-small" data-toast="${name}: integración placeholder.">${i < 3 ? "Conectar" : "Próximamente"}</button>
          </div>`).join("")}
      </section>
    </div>`;
}

const views = {
  today: ["Hoy", todayView],
  network: ["Mi red", networkView],
  people: ["Personas", peopleView],
  radar: ["Radar", radarView],
  meetings: ["Reuniones", meetingsView],
  connect: ["Conectar", connectView],
  memory: ["Memoria", memoryView],
  settings: ["Configuración", settingsView]
};

function renderView(view = state.view) {
  state.view = views[view] ? view : "today";
  const [title, render] = views[state.view];
  pageTitle.textContent = title;
  document.title = `${title} · ORBITA`;
  document.querySelectorAll(".nav-item[data-view]").forEach(btn => {
    const active = btn.dataset.view === state.view;
    btn.classList.toggle("active", active);
    if (active) btn.setAttribute("aria-current", "page"); else btn.removeAttribute("aria-current");
  });
  viewRoot.innerHTML = render();
  bindViewEvents();
  viewRoot.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

function bindViewEvents() {
  viewRoot.querySelectorAll("[data-view-jump]").forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.viewJump)));
  viewRoot.querySelectorAll("[data-person]").forEach(el => el.addEventListener("click", e => {
    e.stopPropagation();
    openPersonDrawer(el.dataset.person);
  }));
  viewRoot.querySelectorAll("tr[data-person]").forEach(row => row.addEventListener("click", () => openPersonDrawer(row.dataset.person)));
  viewRoot.querySelectorAll("[data-graph-person]").forEach(node => node.addEventListener("click", () => openPersonDrawer(node.dataset.graphPerson)));
  viewRoot.querySelectorAll("[data-meeting]").forEach(btn => btn.addEventListener("click", () => openMeetingDrawer(btn.dataset.meeting)));
  viewRoot.querySelectorAll("[data-signal-action]").forEach(btn => btn.addEventListener("click", () => handleSignal(Number(btn.dataset.signalAction))));
  viewRoot.querySelectorAll("[data-person-filter]").forEach(btn => btn.addEventListener("click", () => {
    state.personFilter = btn.dataset.personFilter;
    renderView("people");
  }));
  viewRoot.querySelectorAll("[data-graph-filter]").forEach(btn => btn.addEventListener("click", () => {
    state.graphFilter = btn.dataset.graphFilter;
    renderView("network");
  }));
  viewRoot.querySelectorAll("[data-connect]").forEach(btn => btn.addEventListener("click", () => {
    const [a,b] = btn.dataset.connect.split("|");
    openIntroDrawer(a,b);
  }));
  viewRoot.querySelectorAll("[data-action]").forEach(btn => btn.addEventListener("click", () => handleAction(btn.dataset.action)));
  viewRoot.querySelectorAll("[data-toast]").forEach(btn => btn.addEventListener("click", () => toast(btn.dataset.toast)));
}

function navigate(view) {
  renderView(view);
  if (window.innerWidth <= 900) closeMobileMenu();
}

function handleAction(action) {
  if (action === "ask-orbita" || action === "ask-network") openCommandPalette();
  if (action === "add-person") {
    openGenericDrawer("Nueva persona", `
      <div class="empty-state" style="min-height:420px">
        <div><div class="empty-orbit"></div><h3>Alta de persona · placeholder</h3><p>En el MVP real, este flujo puede aceptar alta manual, importación o enriquecimiento autorizado.</p><button class="btn btn-primary" data-close-drawer>Entendido</button></div>
      </div>`);
  }
}

function handleSignal(index) {
  const s = signals[index];
  if (!s) return;
  if (s.type === "meeting") {
    openMeetingDrawer("m1");
    return;
  }
  if (s.type === "intro") {
    openIntroDrawer(s.personId, s.secondaryId);
    return;
  }
  if (s.personId) {
    const p = getPerson(s.personId);
    openGenericDrawer(s.action, `
      <div class="drawer-body">
        <div class="profile-hero">${avatar(p)}<div><h2>${p.name}</h2><p>${p.role} · ${p.company}</p></div></div>
        <div class="section-label">CONTEXTO</div>
        <p class="drawer-text">${s.body}</p>
        <div class="section-label">BORRADOR DEMO</div>
        <div class="card card-pad"><p class="drawer-text">Hola ${p.name.split(" ")[0]}, quería retomar nuestra conversación. Estuve avanzando con ORBITA y me acordé de lo que hablamos sobre ${p.shared[0].toLowerCase()}. Si te sirve, te comparto una actualización breve y coordinamos.</p></div>
        <div class="drawer-actions">
          <button class="btn" data-person="${p.id}">Ver perfil</button>
          <button class="btn btn-primary" data-resolve-signal="${index}">${icon("check")} Marcar atendido</button>
        </div>
      </div>`);
    drawerContent.querySelector("[data-resolve-signal]")?.addEventListener("click", () => {
      state.resolvedSignals.add(index);
      closeDrawer();
      toast("Señal marcada como atendida", "Radar actualizado");
      renderView(state.view);
    });
    drawerContent.querySelector("[data-person]")?.addEventListener("click", () => openPersonDrawer(p.id));
  }
}

function openPersonDrawer(id) {
  const p = getPerson(id);
  if (!p) return;
  openGenericDrawer("Perfil relacional", `
    <div class="drawer-body">
      <div class="profile-hero">
        ${avatar(p)}
        <div><h2>${p.name}</h2><p>${p.role} · ${p.company} · ${p.city}</p></div>
        <div class="profile-score"><strong>${p.strength}</strong><span>FUERZA DEMO</span></div>
      </div>
      <div class="tag-row" style="margin-top:13px">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="section-label">RELACIÓN</div>
      <p class="drawer-text">${p.relation}</p>
      <div class="section-label">ÚLTIMO CONTEXTO</div>
      <div class="card card-pad"><p class="drawer-text">${p.lastNote}</p></div>
      <div class="section-label">COMPROMISOS</div>
      <div class="fact-list">${p.commitments.length ? p.commitments.map(x => `<div class="fact-row">${x}</div>`).join("") : `<div class="muted" style="font-size:10px">Sin compromisos abiertos.</div>`}</div>
      <div class="section-label">OPORTUNIDADES</div>
      <div class="fact-list">${p.opportunities.map(x => `<div class="fact-row">${x}</div>`).join("")}</div>
      <div class="section-label">TEMAS COMPARTIDOS</div>
      <div class="tag-row">${p.shared.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="drawer-actions">
        <button class="btn" data-toast="Historial completo: placeholder.">${icon("memory")} Ver historia</button>
        <button class="btn btn-primary" data-draft-person="${p.id}">${icon("mail")} Preparar contacto</button>
      </div>
    </div>`);
  drawerContent.querySelector("[data-draft-person]")?.addEventListener("click", () => {
    toast(`Borrador preparado para ${p.name.split(" ")[0]}`, "Acción demo");
  });
  drawerContent.querySelectorAll("[data-toast]").forEach(btn => btn.addEventListener("click", () => toast(btn.dataset.toast)));
}

function openMeetingDrawer(id) {
  const m = meetings.find(x => x.id === id);
  if (!m) return;
  const p = getPerson(m.personId);
  openGenericDrawer("Meeting Brief", `
    <div class="drawer-body">
      <div class="eyebrow">${m.date.toUpperCase()} · ${m.time} · ${m.duration}</div>
      <div class="profile-hero" style="margin-top:12px">
        ${avatar(p)}<div><h2>${p.name}</h2><p>${p.role} · ${p.company} · ${m.mode}</p></div>
      </div>
      <div class="section-label">OBJETIVO</div>
      <p class="drawer-text">${m.objective}</p>
      <div class="section-label">HISTORIA RELEVANTE</div>
      <div class="card card-pad"><p class="drawer-text">${p.relation} ${p.lastNote}</p></div>
      <div class="section-label">PENDIENTES</div>
      <div class="fact-list">${p.commitments.length ? p.commitments.map(x => `<div class="fact-row">${x}</div>`).join("") : `<div class="muted" style="font-size:10px">Sin pendientes registrados.</div>`}</div>
      <div class="section-label">ORBITA SUGIERE</div>
      <div class="fact-list">${m.suggested.map(x => `<div class="fact-row">${x}</div>`).join("")}</div>
      <div class="section-label">EVITAR</div>
      <p class="drawer-text">${m.avoid}</p>
      <div class="drawer-actions">
        <button class="btn" data-toast="Brief copiado · demo.">Copiar brief</button>
        <button class="btn btn-primary" data-toast="Modo reunión activado · placeholder.">${icon("spark")} Modo reunión</button>
      </div>
    </div>`);
  drawerContent.querySelectorAll("[data-toast]").forEach(btn => btn.addEventListener("click", () => toast(btn.dataset.toast)));
}

function openIntroDrawer(aId, bId) {
  const a = getPerson(aId), b = getPerson(bId);
  if (!a || !b) return;
  openGenericDrawer("Conexión sugerida", `
    <div class="drawer-body">
      <div class="connection-people" style="justify-content:center;margin:7px 0 19px">
        <div class="connection-pair">${avatar(a)}${avatar(b)}</div>
      </div>
      <h2 style="text-align:center;font-size:18px;margin:0">${a.name.split(" ")[0]} ↔ ${b.name.split(" ")[0]}</h2>
      <p class="drawer-text" style="text-align:center;margin-top:7px">ORBITA detectó contexto suficiente para evaluar una introducción.</p>
      <div class="section-label">POR QUÉ AHORA</div>
      <div class="card card-pad"><p class="drawer-text">${connections.find(c => (c.a===aId&&c.b===bId)||(c.a===bId&&c.b===aId))?.reason || "Existe una complementariedad relevante en este momento."}</p></div>
      <div class="section-label">BORRADOR DE INTRO</div>
      <div class="card card-pad">
        <p class="drawer-text">Hola ${a.name.split(" ")[0]} y ${b.name.split(" ")[0]}, pensé en conectarlos porque hay una intersección muy concreta entre lo que ambos están trabajando. Creo que vale la pena que tengan una conversación breve; les dejo a ustedes seguir desde acá.</p>
      </div>
      <div class="drawer-actions">
        <button class="btn" data-toast="Conexión descartada · demo.">Descartar</button>
        <button class="btn btn-primary" data-toast="Intro preparada · demo.">${icon("mail")} Preparar intro</button>
      </div>
    </div>`);
  drawerContent.querySelectorAll("[data-toast]").forEach(btn => btn.addEventListener("click", () => toast(btn.dataset.toast)));
}

function openGenericDrawer(title, body) {
  drawerContent.innerHTML = `
    <div class="drawer-header"><strong>${title}</strong><button class="icon-btn" data-close-drawer aria-label="Cerrar">${icon("close")}</button></div>
    ${body}`;
  drawerShell.classList.add("open");
  drawerShell.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  drawerContent.querySelectorAll("[data-close-drawer]").forEach(el => el.addEventListener("click", closeDrawer));
}

function closeDrawer() {
  drawerShell.classList.remove("open");
  drawerShell.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function commandItems(query = "") {
  const q = query.trim().toLowerCase();
  const personMatches = people.filter(p => `${p.name} ${p.role} ${p.company} ${p.tags.join(" ")}`.toLowerCase().includes(q));
  const actions = [
    ["radar", "Ver prioridades del radar", "Señales, relaciones en riesgo y oportunidades", "radar"],
    ["calendar", "Preparar próxima reunión", "Abrir meeting brief de Sofía", "meeting"],
    ["link", "Buscar conexiones", "Explorar presentaciones de valor", "connect"],
    ["memory", "Explorar memoria", "Ver interacciones y compromisos", "memory"]
  ].filter(x => !q || `${x[1]} ${x[2]}`.toLowerCase().includes(q));
  return { personMatches, actions };
}

function renderCommandResults(query = "") {
  const { personMatches, actions } = commandItems(query);
  commandResults.innerHTML = `
    ${personMatches.length ? `<div class="command-section-label">PERSONAS</div>${personMatches.slice(0,5).map(p => `
      <button class="command-item" data-command-person="${p.id}">${avatar(p)}<div class="command-item-copy"><strong>${p.name}</strong><span>${p.role} · ${p.company} · ${p.lastTouch}</span></div></button>`).join("")}` : ""}
    ${actions.length ? `<div class="command-section-label">ACCIONES</div>${actions.map(([i,t,d,a]) => `
      <button class="command-item" data-command-action="${a}">${icon(i)}<div class="command-item-copy"><strong>${t}</strong><span>${d}</span></div>${a === "radar" ? "<kbd>R</kbd>" : ""}</button>`).join("")}` : ""}
    ${!personMatches.length && !actions.length ? `<div class="empty-state" style="min-height:180px"><div><h3>Sin coincidencias</h3><p>Probá buscar una persona o una acción diferente.</p></div></div>` : ""}`;
  commandResults.querySelectorAll("[data-command-person]").forEach(btn => btn.addEventListener("click", () => {
    closeCommandPalette(); openPersonDrawer(btn.dataset.commandPerson);
  }));
  commandResults.querySelectorAll("[data-command-action]").forEach(btn => btn.addEventListener("click", () => {
    const action = btn.dataset.commandAction;
    closeCommandPalette();
    if (action === "meeting") openMeetingDrawer("m1"); else navigate(action);
  }));
}

function openCommandPalette() {
  renderCommandResults("");
  commandShell.classList.add("open");
  commandShell.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => commandInput.focus(), 30);
}

function closeCommandPalette() {
  commandShell.classList.remove("open");
  commandShell.setAttribute("aria-hidden", "true");
  commandInput.value = "";
  document.body.style.overflow = "";
}

function toast(message, title = "ORBITA") {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<strong>${title}</strong>${message}`;
  toastStack.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

function openMobileMenu() {
  sidebar.classList.add("open");
  mobileScrim.classList.add("open");
}
function closeMobileMenu() {
  sidebar.classList.remove("open");
  mobileScrim.classList.remove("open");
}

document.querySelectorAll(".nav-item[data-view]").forEach(btn => btn.addEventListener("click", () => navigate(btn.dataset.view)));
document.querySelector("#mobile-menu-btn").addEventListener("click", openMobileMenu);
mobileScrim.addEventListener("click", closeMobileMenu);
document.querySelector("#command-trigger").addEventListener("click", openCommandPalette);
document.querySelector("#agent-mini").addEventListener("click", openCommandPalette);
commandInput.addEventListener("input", e => renderCommandResults(e.target.value));
document.querySelectorAll("[data-close-command]").forEach(el => el.addEventListener("click", closeCommandPalette));
document.querySelectorAll("[data-close-drawer]").forEach(el => el.addEventListener("click", closeDrawer));

document.addEventListener("click", e => {
  const t = e.target.closest("[data-toast]");
  if (t && !viewRoot.contains(t) && !drawerContent.contains(t)) toast(t.dataset.toast);
});
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    commandShell.classList.contains("open") ? closeCommandPalette() : openCommandPalette();
  }
  if (e.key === "Escape") {
    if (commandShell.classList.contains("open")) closeCommandPalette();
    else if (drawerShell.classList.contains("open")) closeDrawer();
    else closeMobileMenu();
  }
});

hydrateIcons();
renderView("today");

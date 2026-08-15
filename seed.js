const today = new Date();
const isoDays = offset => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  d.setHours(12, 0, 0, 0);
  return d.toISOString();
};
const dateOnly = offset => isoDays(offset).slice(0, 10);

export const seedStore = {
  schemaVersion: 2,
  profile: { name: "Mi espacio", role: "Founder", focus: "Networking profesional" },
  people: [
    { id: "p_sofia", name: "Sofía Martínez", role: "Founder", company: "Lumen", city: "Buenos Aires", email: "sofia@example.com", phone: "", linkedin: "", circle: "Cercano", cadenceDays: 14, nextFollowUp: dateOnly(3), relation: "Fundadora con visión complementaria. Conversaciones frecuentes sobre producto, comunidad y crecimiento.", notes: "Quiere ver una demo temprana de ORBITA.", tags: ["Founder", "Producto", "SaaS"], createdAt: isoDays(-80) },
    { id: "p_mateo", name: "Mateo Fernández", role: "Angel Investor", company: "Northline", city: "Buenos Aires", email: "mateo@example.com", phone: "", linkedin: "", circle: "Estratégico", cadenceDays: 15, nextFollowUp: dateOnly(-1), relation: "Relación profesional de alto potencial. Interés mutuo en infraestructura de IA y founders técnicos.", notes: "Pidió que le avises cuando exista una demo navegable.", tags: ["Investor", "Fintech", "AI"], createdAt: isoDays(-120) },
    { id: "p_vale", name: "Valentina Ríos", role: "Community Lead", company: "Founders Sur", city: "Córdoba", email: "valentina@example.com", phone: "", linkedin: "", circle: "Activo", cadenceDays: 21, nextFollowUp: dateOnly(8), relation: "Conectora natural del ecosistema. Suele presentar founders y operadores entre sí.", notes: "Sus miembros pierden follow-ups después de eventos.", tags: ["Community", "Events", "Network"], createdAt: isoDays(-60) },
    { id: "p_tomas", name: "Tomás Álvarez", role: "CTO", company: "Nexo Labs", city: "Montevideo", email: "tomas@example.com", phone: "", linkedin: "", circle: "Estratégico", cadenceDays: 20, nextFollowUp: dateOnly(6), relation: "Contacto técnico confiable para conversaciones sobre agentes, memoria y arquitectura.", notes: "Valora trazabilidad entre inferencias y evidencia.", tags: ["CTO", "Agents", "Data"], createdAt: isoDays(-100) },
    { id: "p_julieta", name: "Julieta Costa", role: "Founder", company: "Ánima", city: "Rosario", email: "julieta@example.com", phone: "", linkedin: "", circle: "Activo", cadenceDays: 21, nextFollowUp: dateOnly(-3), relation: "Founder B2C con gran sensibilidad para experiencias humanas y onboarding.", notes: "Le interesó una IA que recuerde la historia de una relación sin convertirla en CRM.", tags: ["Founder", "Design", "B2C"], createdAt: isoDays(-100) },
    { id: "p_bruno", name: "Bruno Acosta", role: "Founder", company: "Kite", city: "Santiago", email: "bruno@example.com", phone: "", linkedin: "", circle: "Nuevo", cadenceDays: 30, nextFollowUp: dateOnly(12), relation: "Contacto reciente de evento con afinidad en IA aplicada y founder workflows.", notes: "Primera conversación prometedora.", tags: ["Founder", "AI", "LATAM"], createdAt: isoDays(-8) }
  ],
  interactions: [
    { id: "i1", personId: "p_sofia", date: isoDays(-2), type: "Reunión", title: "Café de producto", notes: "Hablamos de onboarding y de probar ORBITA con su equipo.", source: "manual" },
    { id: "i2", personId: "p_sofia", date: isoDays(-15), type: "Mensaje", title: "Seguimiento", notes: "Compartí avances de la maqueta.", source: "manual" },
    { id: "i3", personId: "p_mateo", date: isoDays(-19), type: "Reunión", title: "Demo inicial", notes: "Pidió una actualización cuando hubiera navegación real.", source: "manual" },
    { id: "i4", personId: "p_vale", date: isoDays(-7), type: "Evento", title: "Founders Sur", notes: "Detectamos el dolor de perder contexto luego de eventos.", source: "manual" },
    { id: "i5", personId: "p_tomas", date: isoDays(-1), type: "Llamada", title: "Arquitectura de memoria", notes: "Conversamos sobre evidencia, inferencias y trazabilidad.", source: "manual" },
    { id: "i6", personId: "p_julieta", date: isoDays(-29), type: "Café", title: "Experiencia humana", notes: "Feedback muy bueno sobre evitar gamificar relaciones.", source: "manual" },
    { id: "i7", personId: "p_bruno", date: isoDays(-5), type: "Evento", title: "Primer encuentro", notes: "Nos conocimos en un evento de IA aplicada.", source: "manual" }
  ],
  commitments: [
    { id: "c1", personId: "p_sofia", title: "Enviar intro con Mateo", dueDate: dateOnly(1), status: "open", createdAt: isoDays(-2) },
    { id: "c2", personId: "p_mateo", title: "Mandar actualización de ORBITA", dueDate: dateOnly(-2), status: "open", createdAt: isoDays(-19) },
    { id: "c3", personId: "p_tomas", title: "Compartir diagrama de memoria", dueDate: dateOnly(2), status: "open", createdAt: isoDays(-1) }
  ],
  opportunities: [
    { id: "o1", personId: "p_vale", title: "Beta cerrada con Founders Sur", stage: "Explorando", notes: "Validar con 10 founders después de eventos.", createdAt: isoDays(-7) },
    { id: "o2", personId: "p_sofia", title: "Feedback del MVP", stage: "Activa", notes: "Sesión de producto de 30 minutos.", createdAt: isoDays(-2) }
  ],
  meetings: [
    { id: "m1", personId: "p_sofia", title: "Revisión de ORBITA", start: (() => { const d = new Date(); d.setHours(d.getHours() + 5); d.setMinutes(0,0,0); return d.toISOString(); })(), durationMin: 45, notes: "Mostrar flujo de captura manual.", status: "upcoming" },
    { id: "m2", personId: "p_vale", title: "Explorar beta con comunidad", start: isoDays(4), durationMin: 30, notes: "Entender dinámica post-evento.", status: "upcoming" }
  ],
  updatedAt: new Date().toISOString()
};

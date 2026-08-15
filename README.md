# ORBITA — Relational Intelligence MVP

Maqueta navegable del producto ORBITA: un agente de inteligencia relacional orientado inicialmente a networking profesional para founders y emprendedores.

## Qué incluye

- Dashboard "Hoy" con prioridades relacionales.
- Mapa conceptual de red.
- Perfiles relacionales.
- Radar de señales.
- Meeting Briefs.
- Sugerencias de conexiones.
- Memoria longitudinal.
- Integraciones y privacidad como placeholders.
- Command palette con `⌘/Ctrl + K`.
- Drawers interactivos y acciones demo.
- Responsive desktop/tablet/mobile.
- Build sin dependencias de terceros.

> Todos los nombres, relaciones, señales y datos son ficticios y existen únicamente para demostrar UX.

## Ejecutar localmente

Requisito: Node.js 20 o superior.

```bash
npm run dev
```

Abrí:

```text
http://localhost:4173
```

## Validar

```bash
npm run validate
```

Esto corre comprobaciones estructurales y genera `dist/`.

## Deploy en Vercel

El repositorio ya incluye `vercel.json`.

1. Subí la carpeta a un repositorio de GitHub.
2. En Vercel elegí **Add New → Project**.
3. Importá el repositorio.
4. Deploy.

Vercel ejecutará:

```text
npm run build
```

y publicará:

```text
dist/
```

No requiere variables de entorno.

## Estructura

```text
orbita-mvp/
├─ src/
│  ├─ index.html
│  ├─ styles.css
│  ├─ app.js
│  ├─ data.js
│  ├─ 404.html
│  └─ assets/
├─ scripts/
│  ├─ dev.mjs
│  ├─ check.mjs
│  └─ build.mjs
├─ docs/
├─ package.json
└─ vercel.json
```

## Qué NO es todavía

Esta versión no tiene:

- autenticación;
- base de datos;
- IA real;
- ingestión de Gmail/Calendar;
- knowledge graph;
- backend multiusuario;
- persistencia;
- analytics;
- APIs reales.

La intención es fijar una **base visual y de producto** antes de tomar decisiones de infraestructura.

## Próxima evolución sugerida

Una vez validado el concepto visual y los flujos:

1. congelar MVP funcional;
2. definir modelo de datos;
3. diseñar memoria factual/inferencial;
4. implementar auth;
5. integrar calendario/contactos;
6. agregar backend y persistencia;
7. agregar agente de IA con tools;
8. QA de privacidad, trazabilidad e inferencias.

Ver `docs/ARCHITECTURE.md` y `docs/PRODUCT-MVP.md`.

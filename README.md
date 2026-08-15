# ORBITA — Functional Manual MVP V0.4

ORBITA es un agente/producto de **inteligencia relacional**. Esta versión prioriza una experiencia manual-first: el usuario carga y mantiene el contexto de su red sin depender todavía de Gmail, Calendar, LinkedIn, WhatsApp ni APIs externas.

## Loop actual

**Capturar → organizar → preparar → actuar → registrar resultado.**

## Pantallas

- **01 Hoy** — señales, próximos movimientos y foco relacional.
- **02 Personas** — directorio completo, búsqueda, filtros y edición directa.
- **03 Red** — mapa orbital navegable y acceso a oportunidades.
- **04 Agenda** — día/semana/mes, navegación temporal, meeting briefs y pendientes.
- **05 Datos** — métricas derivadas, actividad editable, oportunidades, import/export y configuración.

## Todo editable

El usuario puede crear, editar o eliminar:

- personas;
- interacciones;
- compromisos;
- oportunidades;
- reuniones;
- perfil del espacio.

Los indicadores, señales y métricas se recalculan desde esos datos; no son campos manuales.

## Datos

Persistencia: `localStorage` del navegador.

Entradas:

- captura manual;
- importación CSV de contactos;
- restauración de backup JSON.

Salidas:

- backup JSON reimportable;
- CSV de personas;
- informe Markdown.

## Demo

La demo V0.4 contiene **16 personas ficticias** (10 más que la V0.3), además de interacciones, compromisos, oportunidades y reuniones para probar densidad real de UI.

Si el navegador conserva exactamente la demo intacta de V0.3, ORBITA migra automáticamente ese dataset a V0.4 sin borrar cambios de usuarios que ya hayan personalizado su red.

## Desarrollo

```bash
npm run dev
```

Abrir `http://localhost:4173`.

## Validación

```bash
npm run validate
```

Ejecuta checks estructurales, sintaxis, tests de dominio y build.

## Vercel

No requiere variables de entorno.

Vercel ejecuta:

```bash
npm run build
```

y publica `dist/`.

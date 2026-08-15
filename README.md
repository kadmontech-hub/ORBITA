# ORBITA — Relational Intelligence MVP V0.5

ORBITA es un agente de inteligencia relacional orientado inicialmente a founders y emprendedores. Esta versión mantiene las cinco superficies canónicas del producto y agrega una capa seria de acceso, onboarding, ayuda, integridad de datos y sincronización cloud opcional.

## Qué funciona hoy

- 01 HOY — señales, próximos movimientos, cadencia y memoria relacional.
- 02 PERSONAS — CRUD completo de relaciones, historial y contexto.
- 03 RED — vista orbital basada en círculos definidos por el usuario.
- 04 AGENDA — Día / Semana / Mes, reuniones, compromisos y Meeting Brief.
- 05 DATOS — actividad, oportunidades, import/export, auditoría y configuración.
- Captura manual global de personas, interacciones, compromisos, oportunidades y reuniones.
- Edición y eliminación de los registros principales.
- Búsqueda global con `Ctrl/Cmd + K`.
- Importación CSV.
- Exportación JSON, CSV y Markdown.
- Auditoría y reparación del workspace.
- Onboarding guiado.
- Ayuda contextual.
- Sesiones cloud con Supabase Auth cuando se configura.
- Modo local explícito para desarrollo y evaluación sin backend.
- Sincronización cloud opcional por usuario.

## Ejecutar localmente

Requisito: Node.js 20–24.

```bash
npm run dev
```

Abrí `http://localhost:4173`.

Sin configuración cloud, ORBITA muestra **Modo local**. Ese modo sirve para desarrollo y mantiene los datos en el navegador; no debe confundirse con autenticación multiusuario.

## Validar

```bash
npm run validate
```

Ejecuta comprobaciones estructurales, cobertura de acciones de UI, tests de dominio, sintaxis JavaScript y build de producción.

## Deploy en Vercel

El repositorio incluye `vercel.json`.

```text
npm run build → dist/
```

Sin variables de entorno, el deploy funciona en modo local.

### Activar login y sync cloud

ORBITA V0.5 está preparada para Supabase. Ver `AUTH-SETUP.md`.

Variables de Vercel:

```text
ORBITA_SUPABASE_URL
ORBITA_SUPABASE_PUBLISHABLE_KEY
ORBITA_APP_URL
```

Nunca coloques una secret key o `service_role` en variables expuestas al navegador.

## Modelo de persistencia V0.5

En cloud, cada usuario tiene un único registro `orbita_workspaces` con un workspace JSONB. Esta decisión es deliberada para el MVP: permite validar el producto sin normalizar prematuramente todo el dominio.

```text
Auth user
   ↓
orbita_workspaces.user_id
   ↓
workspace JSONB
```

La tabla usa Row Level Security para aislar el workspace por `auth.uid()`.

A medida que existan uso real, volumen, queries y colaboración, el dominio puede migrarse a tablas normalizadas sin cambiar la experiencia de producto.

## Estructura principal

```text
index.html
styles.css
app.js
core.js
auth.js
cloud.js
config.js
seed.js
supabase/schema.sql
build.mjs
check.mjs
tests.mjs
vercel.json
```

## Estado de seguridad

La V0.5 incorpora CSP, bloqueo de framing, política de referrer, permisos restrictivos, RLS-ready, separación de publishable/secret keys, escape de contenido de usuario, sanitización de URLs, validación de imports y almacenamiento local scoped por usuario.

No es todavía una aplicación de seguridad crítica. Ver `SECURITY.md` y `AUDIT-REPORT-V0.5.md` para límites conocidos.

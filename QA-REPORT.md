# ORBITA — QA Report V0.5

## Resultado automático

Comando:

```bash
npm run validate
```

Último resultado:

- 60+ assertions/checks estructurales y documentales: PASS
- 46 acciones de UI detectadas con handler: PASS
- 12 tests de dominio: PASS
- sintaxis JavaScript: PASS
- build de producción: PASS

> El contador exacto del script `check.mjs` es la referencia automática; este reporte describe además validaciones fuera de ese comando.

## Tests de dominio incluidos

- schema V3 y perfil
- fechas date-only
- cadencia relacional
- señales por compromiso/reunión
- Meeting Brief factual
- export CSV
- informe Markdown
- empty store
- import CSV español con comillas/comas
- seed con 16 personas
- detección de registros huérfanos
- reparación de registros huérfanos

## Build / deploy

- Build sin env vars: PASS (Modo local)
- Inyección de `ORBITA_SUPABASE_URL`: PASS
- Inyección de publishable key: PASS
- Inyección de `ORBITA_APP_URL`: PASS
- Fallback de placeholders cuando no hay cloud config: PASS
- HTTP smoke de `index.html`, `app.js`, `auth.js`, `cloud.js`, `core.js`, `config.js` y asset SVG: PASS
- Check anti `sb_secret_` / `service_role` en browser source: PASS

## Browser interaction harness

El Chromium administrado de este runtime bloquea por política la navegación directa a `localhost`, IPs privadas y `file://`. Para no declarar falsamente que el browser no pudo probarse, se construyó un harness de QA que carga el mismo HTML/CSS/JS en un documento `about:blank` mediante Chrome DevTools Protocol y reemplaza solamente `localStorage` por una implementación in-memory. Esto permite probar la UI, eventos, routing, formularios y responsive sin falsear un backend cloud.

Resultado:

**42/42 escenarios de navegador: PASS**

Cobertura:

- auth gate local / app lock
- entrada explícita a Modo local
- onboarding 4 etapas
- persistencia de perfil al cargar demo
- rutas Hoy / Personas / Red / Agenda / Datos
- ayuda contextual
- Configuración y auditoría
- creación de persona
- apertura de perfil
- creación de interacción
- Agenda Día / Semana / Mes
- Command Palette
- semántica de métricas factuales
- responsive 1440 / 1024 / 390 sin overflow de página
- logout y reentrada local con workspace conservado
- onboarding no repetido después de completar
- 0 runtime exceptions
- 0 console errors

### Qué NO valida ese harness

- requests reales a Supabase;
- emails de confirmación/recovery;
- RLS real entre dos usuarios;
- refresh token contra un backend;
- comportamiento de red/offline real.

Eso requiere un proyecto Supabase staging configurado.

## Auditoría semántica

Se corrigieron métricas engañosas o ambiguas:

- Pulso = porcentaje observable de relaciones dentro de cadencia.
- Eliminada estimación de “horas recuperables”.
- Donut de distribución ahora se calcula desde los círculos reales, no desde porcentajes visuales fijos.
- “Comunidades” → “Organizaciones”.
- “Conexiones fuertes” → “Relaciones clave”.
- “Conectados” → “En tu red”.

## QA pendiente cuando exista Supabase staging

1. Signup con confirmación.
2. Login/logout real.
3. Refresh token.
4. Recover password redirect.
5. RLS entre dos usuarios distintos.
6. Sync en dos dispositivos.
7. Error offline y recuperación.
8. Redirect URLs de previews/production.
9. Rate-limit/anti-abuse behavior.

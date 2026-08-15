# ORBITA — Auditoría integral V0.5

Fecha: 2026-08-15  
Alcance: producto, UX, datos, auth, seguridad, build, deploy y coherencia conceptual.

## Veredicto

La base V0.4 era una muy buena demo funcional local, pero todavía asumía un único usuario/navegador y carecía de una capa clara de entrada, orientación, integridad y propiedad de datos. V0.5 corrige esos gaps sin agregar nuevas secciones principales ni convertir ORBITA en una SaaS genérica.

## Hallazgos corregidos

### P0 — Sin frontera de usuario

**Antes:** todos los datos vivían en un único `localStorage` global.  
**Ahora:** el cache se scopea por usuario (`orbita.store.v3.<user_id>`) y existe un camino cloud con Supabase Auth + RLS.

### P0 — Auth inexistente

**Antes:** la aplicación entraba directamente.  
**Ahora:** login/signup/recovery/password update/logout y refresh de sesión están implementados para builds cloud. Si Supabase no está configurado, el producto lo declara y ofrece Modo local; no simula autenticación.

### P0 — Persistencia cloud sin aislamiento

**Antes:** no existía.  
**Ahora:** `orbita_workspaces.user_id` referencia `auth.users`, RLS está habilitado y las políticas exigen `auth.uid() = user_id`.

### P1 — Sin onboarding

**Antes:** el usuario llegaba a una interfaz densa sin explicación inicial.  
**Ahora:** wizard de cuatro etapas: propósito → identidad → objetivos/cadencia → punto de partida.

### P1 — Sin ayuda contextual

**Antes:** había que comprender ORBITA explorando.  
**Ahora:** cada ruta tiene ayuda contextual, principios de uso, atajos y explicación de privacidad.

### P1 — Métricas que podían parecer más precisas de lo que eran

**Antes:** existían estimaciones artificiales como horas de “información recuperable” y un pulso con baseline arbitrario.  
**Ahora:** el pulso representa el porcentaje de relaciones dentro de la cadencia configurada; memoria, compromisos, interacciones y organizaciones muestran conteos observables. También se renombraron métricas de Red para no llamar “comunidades” a empresas ni “conectados” a una lista arbitraria.

### P1 — Imports sin diagnóstico estructural suficiente

**Ahora:** JSON importado se normaliza, audita y, si corresponde, se repara tras consentimiento. El workspace tiene auditoría manual accesible desde Configuración.

### P1 — Datos corruptos u huérfanos

**Ahora:** `auditStore()` detecta IDs duplicados, referencias a personas inexistentes, fechas inválidas, cadencias inválidas y tamaño local elevado. `repairStore()` elimina referencias huérfanas y normaliza el estado.

### P1 — Sin estado visible de persistencia

**Ahora:** la UI diferencia `LOCAL`, `GUARDANDO…`, `SINCRONIZADO` y `ERROR SYNC`.

### P1 — Superficie de seguridad web básica

**Ahora:** CSP, anti-framing, nosniff, referrer policy, permissions policy, checks de secretos y RLS-ready.

### P2 — Migración desde versiones previas

V0.5 detecta `orbita.store.v2` durante onboarding y puede recuperarlo. La migración no se fuerza para no contaminar workspaces nuevos.

## Decisiones deliberadamente NO tomadas

- No se agregó OAuth social todavía.
- No se agregó LinkedIn/Gmail/Calendar todavía.
- No se agregó vector DB.
- No se agregó graph DB.
- No se normalizó todo Postgres.
- No se agregó un backend propio solo por arquitectura.
- No se agregó IA ficticia.
- No se agregaron más rutas principales.

## Riesgos abiertos

1. **Auth cloud requiere configuración real de Supabase** y no puede validarse E2E contra un backend inexistente.
2. **Sesiones en localStorage:** suficiente para MVP web con mitigaciones, no máxima seguridad.
3. **Last-write-wins:** posible pérdida del último cambio si el mismo usuario modifica simultáneamente desde varios dispositivos.
4. **JSONB único:** no es la arquitectura final si el volumen o la colaboración crecen.
5. **Email auth:** antes de beta pública conviene SMTP propio, protección anti-abuso y revisión de redirect URLs.
6. **No hay eliminación de cuenta Auth**, MFA ni equipos compartidos todavía.
7. **Privacidad de datos relacionales:** antes de ingestión automática necesitaremos políticas de consentimiento, retención y fuentes más estrictas.

## Gate recomendado para V0.6

No sumar otra gran capa de infraestructura. Primero:

- desplegar V0.5;
- configurar Supabase staging/production;
- probar onboarding con usuarios;
- observar qué datos cargan manualmente;
- medir retorno al producto;
- validar qué señales realmente generan una acción.

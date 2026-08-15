# Changelog

## 0.2.0 — Functional Manual MVP

### Producto
- Reducción de ocho conceptos a cinco rutas claras: Hoy, Personas, Red, Agenda y Datos.
- Nuevo punto de entrada global **Capturar**.
- CRUD completo para personas, interacciones, compromisos, oportunidades y reuniones.
- Registros realizados/cumplidos permanecen accesibles desde el perfil relacional.
- Contexto, círculos, cadencia, follow-up, tags y notas privadas por persona.
- Meeting Brief factual basado únicamente en datos cargados.
- Motor de señales determinista por fechas, cadencia, compromisos y reuniones.
- Búsqueda global con `⌘/Ctrl + K`.
- Backup JSON, import JSON, CSV de personas e informe Markdown.
- Empty state y restauración de demo.

### Diseño
- UI reconstruida para densidad media, lectura rápida y jerarquía visual silenciosa.
- Menos navegación y menos elementos sin acción.
- Responsive desktop/tablet/mobile.
- Estados de foco, teclado y reduced motion.

### Hardening
- Escape de contenido de usuario.
- URLs externas limitadas a HTTP/HTTPS.
- Protección básica de CSV contra formula injection.
- Validación estructural de backups importados.
- Manejo de error de persistencia local.

### QA
- 26/26 checks estructurales y sintácticos.
- 8/8 tests unitarios.
- 38/38 escenarios de navegador en Chromium, desktop + mobile.
- Build de producción aprobado.

### Eliminado
- Fake AI/chat.
- Relationship scores numéricos.
- Match percentages.
- Radar, Memoria y Connect como rutas independientes cuando duplicaban funciones o no tenían una función verificable todavía.

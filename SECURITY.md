# ORBITA — Security Notes V0.5

## Implementado

- Supabase Auth opcional con access/refresh session.
- RLS para aislar un workspace por `user_id`.
- El frontend acepta únicamente URL + publishable/anon key.
- Check automático que falla si encuentra `sb_secret_` o `service_role` en el bundle fuente.
- Content Security Policy.
- `X-Frame-Options: DENY` y `frame-ancestors 'none'`.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- Camera/microphone/geolocation deshabilitados por Permissions Policy.
- Escape de texto introducido por usuario al renderizar.
- URLs externas limitadas a HTTP/HTTPS.
- Validación y reparación de backups antes de importar.
- CSV export protegido frente a formula injection desde el dominio.
- Cache local scoped por usuario en lugar de un único store global.

## Límites conocidos

### Tokens en localStorage

La sesión cloud se persiste en `localStorage`. Es una decisión MVP de simplicidad, no el máximo nivel posible de protección ante XSS. La CSP y el escape de contenido reducen superficie, pero no convierten localStorage en un enclave seguro.

### Workspace JSONB único

Es correcto para validar el producto, no para escala ilimitada, colaboración o consultas analíticas complejas. Debe normalizarse cuando existan necesidades observadas.

### Conflictos de sincronización

V0.5 usa `updatedAt` y una estrategia last-write-wins entre cache local y cloud al iniciar. No existe merge por registro ni colaboración simultánea.

### Funciones todavía no incluidas

- MFA.
- Eliminación de la cuenta Auth desde UI.
- Registro de auditoría server-side.
- Roles/equipos/workspaces compartidos.
- Cifrado de campos a nivel aplicación.
- Detección avanzada de sesiones anómalas.
- E2E cloud automatizado sin un proyecto Supabase staging real.

## Regla

Nunca agregar una clave backend/secreta al frontend para “hacer que funcione”. Si una operación requiere privilegios elevados, debe vivir detrás de una función/backend controlado.

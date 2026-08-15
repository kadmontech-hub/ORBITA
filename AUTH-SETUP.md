# ORBITA V0.5 — Auth & Cloud Setup

## Objetivo

Activar login real, recuperación de contraseña y persistencia cloud por usuario sin introducir secretos en el frontend.

## 1. Crear proyecto en Supabase

Creá un proyecto y guardá:

- Project URL.
- Publishable key (`sb_publishable_...`) o la anon key legacy si tu proyecto todavía la utiliza.

No uses secret key ni `service_role` en ORBITA frontend.

## 2. Crear la tabla y RLS

En Supabase → SQL Editor, ejecutá:

```text
supabase/schema.sql
```

Esto crea `public.orbita_workspaces`, habilita RLS y restringe SELECT/INSERT/UPDATE/DELETE al usuario autenticado propietario del registro.

## 3. Configurar URLs de Auth

En Supabase Authentication configurá:

- Site URL: dominio principal de ORBITA.
- Redirect URLs: dominio de producción y previews que realmente quieras autorizar.

Para producción, usá una URL HTTPS exacta y controlada.

## 4. Variables en Vercel

En Project → Settings → Environment Variables:

```text
ORBITA_SUPABASE_URL=https://TU-PROYECTO.supabase.co
ORBITA_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
ORBITA_APP_URL=https://TU-DOMINIO.vercel.app
```

Redeploy después de agregarlas.

## 5. Flujo disponible

- Crear cuenta.
- Confirmación por email si está habilitada en Supabase.
- Login con email + password.
- Recuperación de contraseña.
- Cambio de contraseña desde el redirect de recovery.
- Refresh de sesión.
- Logout.
- Carga/sync del workspace por usuario.

## 6. Antes de beta pública

Recomendado:

- SMTP propio y templates de email.
- CAPTCHA / protección anti-abuso donde corresponda.
- Revisar Redirect URLs y eliminar comodines innecesarios.
- Revisar políticas RLS después de cualquier cambio de schema.
- Añadir tests E2E contra un proyecto Supabase de staging.
- Definir política de eliminación de cuenta/datos.
- Evaluar MFA si el producto empieza a almacenar contexto especialmente sensible.

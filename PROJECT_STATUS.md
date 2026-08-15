# ORBITA — Project Status

**Release:** V0.5.0 — Auth / Onboarding / Audit  
**Stage:** Functional manual-first MVP  
**Target:** Vercel  
**Primary user:** founders / entrepreneurs  
**Core thesis:** contexto y acción alrededor de relaciones, no gestión de leads.

## Implementado

- [x] 5 rutas canónicas: Hoy, Personas, Red, Agenda, Datos
- [x] CRUD manual del dominio principal
- [x] 16 relaciones demo
- [x] Meeting Brief factual
- [x] Agenda Día / Semana / Mes
- [x] JSON / CSV / Markdown import/export
- [x] Login/signup/recovery cloud-ready
- [x] Modo local explícito
- [x] Onboarding guiado
- [x] Ayuda contextual
- [x] Cache local scoped por usuario
- [x] Cloud sync opcional
- [x] Supabase SQL + RLS
- [x] Auditoría / reparación de datos
- [x] CSP y headers de seguridad
- [x] Tests de dominio y checks estructurales
- [x] Build Vercel sin dependencias npm

## Necesita configuración externa

- [ ] Proyecto Supabase real
- [ ] Ejecutar schema SQL
- [ ] Site URL / Redirect URLs
- [ ] Variables de entorno en Vercel
- [ ] SMTP / anti-abuso antes de beta pública

## No implementado deliberadamente

- OAuth social
- Gmail / Calendar / LinkedIn / WhatsApp
- IA real
- colaboración de equipos
- graph DB / vector DB
- billing
- analytics de producto
- MFA

## Prioridad siguiente

Poner V0.5 delante de usuarios y convertir uso manual en evidencia para decidir qué automatizar y qué inteligencia merece construir ORBITA.

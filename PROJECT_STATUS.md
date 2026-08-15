# ORBITA — Project Status

**Product generation:** V0.5  
**Patch:** 0.5.1 — Security / Cloud Hardening  
**Stage:** Functional manual-first MVP moving from local prototype to real multi-user cloud beta  
**Frontend:** Vercel  
**Backend/Auth:** Supabase ORBITA (`sa-east-1`)  
**Primary user:** founders / entrepreneurs

## Product implemented

- [x] 5 canonical routes: Hoy, Personas, Red, Agenda, Datos
- [x] Full manual CRUD for people, interactions, commitments, opportunities and meetings
- [x] 16-person demo dataset
- [x] Factual Meeting Brief
- [x] Agenda Day / Week / Month
- [x] JSON / CSV / Markdown import/export
- [x] Onboarding and contextual help
- [x] Search / command palette
- [x] Responsive UI

## Cloud/security implemented

- [x] Dedicated Supabase ORBITA project in São Paulo
- [x] Email/password Auth client flows
- [x] Per-user cloud workspace
- [x] Local cache scoped by authenticated user
- [x] RLS + FORCE RLS
- [x] `anon` database access revoked
- [x] Anonymous Auth users rejected by RLS
- [x] Least-privilege column grants
- [x] Server-controlled timestamps / payload version / revision
- [x] Optimistic concurrency: stale device cannot silently overwrite newer cloud data
- [x] Authenticated server-side account deletion Edge Function
- [x] Canonical migration history in source tree
- [x] Security Advisor: 0 findings after hardening
- [x] Performance Advisor: 0 findings after hardening
- [x] CSP and hardened response headers

## Manual activation still required

- [ ] Add the 3 public ORBITA variables to Vercel Production and redeploy
- [ ] Configure exact Supabase Site URL / Redirect URL
- [ ] Verify server-side password policy and email confirmation settings
- [ ] Run real signup/login/recovery/two-user RLS E2E

## Gate before unrestricted public beta

- [ ] Custom SMTP
- [ ] CAPTCHA / Turnstile
- [ ] Admin account MFA / 2FA
- [ ] Auth rate-limit review
- [ ] Privacy policy / Terms / retention rules appropriate for relational data
- [ ] Decide custom production domain

## Intentionally deferred

- OAuth social
- Gmail / Calendar / LinkedIn / WhatsApp ingestion
- AI recommendations
- teams/shared workspaces
- vector DB / graph DB
- billing
- product analytics
- app-level field encryption

## Priority #1

**Activate V0.5 cloud Auth in Vercel and complete a real two-user E2E security/persistence test before adding another major product surface.**

## Observación de plataforma

Supabase Realtime aún muestra señales de provisioning incompleto en el proyecto nuevo. **No bloquea V0.5**, porque ORBITA no usa Realtime. No intervenir manualmente el schema administrado; revisar nuevamente antes de incorporar Realtime en una versión futura.

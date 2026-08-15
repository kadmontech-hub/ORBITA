# ORBITA CANON — V0.5

Status: **ACTIVE / HQ APPROVED DIRECTION**

## Definition

ORBITA es un **agente de inteligencia relacional**. No se define como CRM, red social, gestor de leads ni automatizador de outreach.

## Usuario inicial

Founders, emprendedores y operadores que manejan una red profesional activa y pierden contexto, seguimientos, compromisos u oportunidades entre conversaciones.

## Wedge actual

Networking profesional manual-first.

## Tesis

> ORBITA no maximiza contactos. Maximiza relaciones valiosas mediante mejor contexto y mejores acciones.

## Loop V0.5

```text
CAPTURAR
  ↓
ORGANIZAR CONTEXTO
  ↓
DETECTAR QUÉ MERECE ATENCIÓN
  ↓
PREPARAR LA CONVERSACIÓN
  ↓
ACTUAR
  ↓
REGISTRAR QUÉ PASÓ
```

## Superficies canónicas

1. HOY — qué merece atención ahora.
2. PERSONAS — historia y contexto de cada relación.
3. RED — representación de círculos e intención.
4. AGENDA — reuniones, compromisos y preparación.
5. DATOS — portabilidad, actividad, oportunidades, cuenta y salud del workspace.

No agregar otra sección principal sin demostrar que no puede vivir claramente dentro de estas cinco.

## Entrada de datos actual

Manual-first:

- persona;
- interacción;
- compromiso;
- oportunidad;
- reunión;
- CSV de contactos;
- JSON de backup.

Integraciones automáticas se deciden después de observar qué información los usuarios realmente necesitan.

## Principios relacionales

- Las personas no son leads.
- Una relación no se reduce a un score opaco.
- Toda señal debe poder explicarse desde datos observables.
- Hecho e inferencia deben permanecer diferenciados.
- Frecuencia no equivale a calidad humana.
- Automatización no debe degradar autenticidad.
- Privacidad y portabilidad forman parte del producto.

## Decisión de auth/persistencia V0.5

- Auth cloud candidata y soportada: Supabase Auth.
- Persistencia MVP: un workspace JSONB por `auth.users.id`.
- Aislamiento: RLS por usuario.
- Cache: `localStorage` scoped por usuario.
- Sin Supabase configurado: Modo local explícito, no auth simulada.
- Sync: last-write-wins mediante `updatedAt` mientras el producto es single-user.

Esta arquitectura es MVP, no una decisión irreversible de largo plazo.

## No objetivos actuales

- OAuth social.
- Gmail/Calendar/LinkedIn/WhatsApp.
- Automatización de mensajes.
- IA ficticia.
- Graph DB o vector DB sin necesidad demostrada.
- Equipos colaborativos.
- CRM de ventas.
- Gamificación de relaciones.

## Gate siguiente

Antes de sumar infraestructura importante, validar:

1. activación de onboarding;
2. capacidad de cargar las primeras relaciones;
3. retorno al producto;
4. utilidad de señales y meeting brief;
5. qué datos manuales se cargan de verdad;
6. qué input merece automatizarse primero.

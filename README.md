# ORBITA — Relational Intelligence MVP 0.2.0

ORBITA es un agente de inteligencia relacional. Esta release implementa un **MVP local-first, manual y completamente editable** para validar el producto antes de integrar IA, calendarios, email o redes sociales.

## Qué hace esta versión

El usuario carga información de forma deliberada desde un único punto de entrada global: **Capturar**.

Puede registrar:

- una persona;
- una interacción;
- un compromiso;
- una reunión;
- una oportunidad.

Todos los registros pueden volver a abrirse, editarse o eliminarse. Los compromisos cumplidos y las reuniones realizadas no desaparecen: siguen viviendo dentro del historial de la relación.

## Loop de producto

**Capturar → organizar → detectar señales → preparar contexto → actuar → registrar resultado.**

La interfaz evita capacidades ficticias. No hay chat de IA simulado, match percentages ni scores relacionales opacos. Las señales de **Hoy** se calculan con reglas explícitas usando únicamente información cargada por el usuario.

## Navegación

- **Hoy:** lo temporalmente importante y captura rápida.
- **Personas:** contexto completo de cada relación.
- **Red:** mapa por círculos definidos por el usuario.
- **Agenda:** reuniones y compromisos pendientes.
- **Datos:** perfil local, backup, importación, exportación y reset.

## Funcionalidades

- Captura universal desde cualquier pantalla.
- CRUD de personas, interacciones, compromisos, oportunidades y reuniones.
- Persistencia automática en `localStorage`.
- Contexto relacional, tags, círculo, cadencia y follow-up por persona.
- Señales deterministas por cadencia, follow-up, compromisos vencidos y reuniones próximas.
- Meeting Brief factual con historial, contexto, pendientes y oportunidades.
- Búsqueda global `⌘/Ctrl + K`.
- Backup completo JSON reimportable.
- Exportación de personas a CSV.
- Informe de red en Markdown.
- Importación de backup JSON.
- Restaurar demo o empezar con espacio vacío.
- Responsive desktop/tablet/mobile.
- Accesibilidad de teclado y `prefers-reduced-motion`.
- Build sin dependencias externas de runtime.

## Ejecutar localmente

Requiere Node.js 20–24.

```bash
npm run dev
```

Abrí:

```text
http://localhost:4173
```

## Validar

```bash
npm run validate
```

La release 0.2.0 fue cerrada con:

- 26/26 checks estructurales y de sintaxis;
- 8/8 tests unitarios;
- 38/38 escenarios funcionales de navegador en Chromium;
- build de producción aprobado.

Ver `QA-REPORT.md`.

## Deploy en Vercel

El repositorio es intencionalmente **plano** para que también pueda subirse desde la interfaz web de GitHub sin romper rutas de build.

1. Subí los archivos de este ZIP a la raíz del repositorio.
2. Importá el repositorio en Vercel o dejá que el proyecto conectado redeploye automáticamente.
3. Vercel ejecutará `npm run build`.
4. Se publicará `dist/`.

No requiere variables de entorno.

## Datos y privacidad en 0.2

Los datos viven solamente en el navegador donde se usa ORBITA. No existe backend ni sincronización entre dispositivos. Usá **Datos → Backup completo** para conservar o mover la información.

## Próximo gate de producto

Antes de automatizar fuentes externas debemos observar uso real y responder:

1. ¿qué información captura espontáneamente un founder?;
2. ¿qué campos ignora?;
3. ¿qué señales realmente cambian una acción?;
4. ¿qué Meeting Brief se consulta antes de una reunión?;
5. ¿qué fuente externa ahorraría más carga manual: Calendar, email, contactos u otra?;
6. ¿qué datos nunca deberíamos inferir automáticamente?

Eso determinará la arquitectura de la fase con backend e inteligencia real.

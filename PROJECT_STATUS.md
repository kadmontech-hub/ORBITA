# ORBITA — Project Status

**Release:** 0.2.0  
**Stage:** Functional Manual MVP  
**Input:** Manual-first  
**Persistence:** Browser localStorage  
**Backend:** Not implemented  
**AI:** Not implemented  
**Deployment:** Vercel-ready  
**QA:** 26/26 structural checks + 8/8 unit tests + 38/38 browser scenarios PASS

## Producto actual

ORBITA 0.2 valida un loop completo sin fingir capacidades futuras:

**Capturar → organizar → detectar señales → preparar contexto → actuar → registrar resultado.**

## Implementado

- [x] Cinco rutas canónicas: Hoy, Personas, Red, Agenda y Datos
- [x] Captura manual global desde cualquier pantalla
- [x] Personas: crear / leer / editar / eliminar
- [x] Interacciones: crear / leer / editar / eliminar
- [x] Compromisos: CRUD + completar/reabrir
- [x] Oportunidades: CRUD
- [x] Reuniones: CRUD + realizada + Meeting Brief
- [x] Registros completados continúan accesibles desde la persona
- [x] Contexto, tags, círculo, cadencia y follow-up
- [x] Motor de señales determinista
- [x] Red visual basada en círculos definidos por el usuario
- [x] Búsqueda global / command palette
- [x] Persistencia local
- [x] Backup/restore JSON
- [x] Export CSV de personas
- [x] Informe Markdown de red
- [x] Onboarding vacío
- [x] Demo restaurable
- [x] Responsive desktop/tablet/mobile
- [x] Hardening de HTML, URL, import y CSV
- [x] Suite de QA reproducible

## Eliminado respecto de 0.1

- Radar como ruta separada
- Memoria como ruta separada
- Connect como ruta separada
- chat de IA simulado
- match percentages ficticios
- score numérico de relación
- conceptos sin una acción verificable en esta fase

Radar vive ahora como señales dentro de **Hoy**. La memoria vive dentro de cada **Persona**. La agenda reúne lo temporal. La exportación/privacidad local vive en **Datos**.

## Gate siguiente

Usar esta versión con comportamiento real de networking y observar:

1. qué registra el usuario sin que se lo pidan;
2. qué campos ignora;
3. qué señal realmente cambia una acción;
4. cuánto tarda en mantener una relación actualizada;
5. qué dato externo sería más valioso automatizar primero.

Solo después de ese aprendizaje conviene decidir auth, backend, base de datos, LLM e integraciones.

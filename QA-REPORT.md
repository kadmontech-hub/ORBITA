# ORBITA — QA Report 0.2.0

## Resultado de release

**Estado:** PASS  
**Objetivo:** validar que el MVP manual pueda recorrerse, editarse y recuperarse sin depender de backend, IA o integraciones.

## Suite automatizada

`npm run validate` ejecuta:

1. checks de estructura y archivos;
2. validación de sintaxis JavaScript;
3. tests unitarios del modelo relacional/señales;
4. build de producción.

Resultado final:

- **26/26 checks estructurales y de sintaxis: PASS**
- **8/8 tests unitarios: PASS**
- **production build: PASS**

## Browser backtesting

La release fue recorrida en Chromium headless con viewport desktop y mobile.

Resultado final: **38/38 escenarios funcionales PASS**, sin errores JavaScript de runtime.

Cobertura confirmada:

- las 5 rutas: Hoy, Personas, Red, Agenda y Datos;
- alta, edición y eliminación de personas;
- alta, edición y eliminación de interacciones;
- alta, edición, completar/reabrir y eliminación de compromisos;
- alta, edición y eliminación de oportunidades;
- alta, edición, Meeting Brief, estado realizada y eliminación de reuniones;
- reuniones realizadas continúan accesibles y editables desde la relación;
- preselección de persona al capturar desde un perfil;
- edición del perfil del espacio;
- búsqueda global de personas;
- descarga JSON;
- descarga CSV;
- descarga Markdown;
- importación y restauración desde JSON;
- borrado completo / empty state;
- restauración de datos demo;
- navegación mobile;
- captura global mobile;
- cero `pageerror` durante la suite.

## Lógica cubierta por tests unitarios

- normalización del store;
- aritmética estable de fechas `YYYY-MM-DD`;
- estados por cadencia relacional;
- priorización de compromisos vencidos;
- detección de reuniones inminentes;
- composición factual del Meeting Brief;
- exportación CSV;
- exportación Markdown;
- validez de un store vacío.

## Hardening incluido

- escape de contenido cargado por usuario antes de renderizar HTML;
- sanitización de URLs externas a `http/https`;
- protección básica contra CSV formula injection;
- validación estructural antes de importar un backup;
- fallback visible si `localStorage` no puede guardar;
- confirmación explícita para acciones destructivas;
- datos derivados mediante reglas deterministas, no inferencias simuladas.

## Limitaciones intencionales

- `localStorage` es por navegador/dispositivo;
- no existe autenticación;
- no existe backend ni permisos server-side;
- no existe sincronización multi-dispositivo;
- no existe IA real;
- no existe ingestión de Gmail, Calendar o redes sociales;
- no hay concurrencia ni resolución de conflictos.

Estas limitaciones pertenecen a la siguiente fase y no se ocultan detrás de placeholders funcionales.

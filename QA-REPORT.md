# ORBITA — QA Report v0.3

## Automatizado
`npm run validate`

Valida archivos, tokens visuales, cinco rutas, sintaxis JS, CRUD, agenda, meeting brief, import/export, motor de señales, parser CSV y build de producción.

## Unit tests
Cubren normalización, fechas, cadencia relacional, señales, meeting brief, CSV export, Markdown report, empty state y CSV import.

## Smoke HTTP
La build se sirve con el dev server y expone index, CSS, JS, core, seed y assets sin dependencias externas.

## Nota sobre E2E visual
El runtime disponible bloquea Chromium hacia localhost por política organizacional. No se declara una prueba visual de navegador que este entorno no pudo ejecutar. La entrega sí pasa checks estructurales, unitarios, sintaxis y build reproducible.

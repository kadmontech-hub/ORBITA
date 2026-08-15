# ORBITA — Relational Intelligence v0.3

MVP funcional, manual-first y local-first de ORBITA. Esta versión reconstruye el sistema visual para seguir la referencia aprobada: negro profundo, amarillo ácido, azul cobalto, marfil y naranja; tipografía condensada; numeración 01–05; alta densidad y visualización orbital.

## Rutas
- 01 Hoy: pulso, movimientos, señales y foco.
- 02 Personas: búsqueda, filtros, perfiles y CRUD.
- 03 Red: mapa orbital filtrable.
- 04 Agenda: Día / Semana / Mes + Meeting Brief.
- 05 Datos: resumen, relaciones, conexiones, actividad, archivos y configuración.

## Entrada
Captura manual de personas, interacciones, compromisos, oportunidades y reuniones. También admite CSV de contactos y backup JSON.

## Salida
Backup JSON, personas CSV e informe Markdown.

## Persistencia
`localStorage`. No hay backend ni variables de entorno.

## Ejecutar
```bash
npm run dev
```

## Validar
```bash
npm run validate
```

## Vercel
`npm run build` genera `dist/`; `vercel.json` ya está configurado.

---
phase: 02-movimientos-de-inventario
plan: 02
subsystem: frontend
tags: [movimientos, inventory, ui, nextjs]
requires: [02-01]
provides:
  - Seccion `Movimientos` en el sidebar
  - Formulario operativo para entradas y salidas
  - Lista reciente de movimientos y stock actual visible
affects: [ui, inventory, products]
tech-stack:
  added: []
  patterns: [backend refresh after mutation, inline validation, operational admin form]
key-files:
  created:
    - apps/web/src/app/movimientos/page.tsx
    - apps/web/src/components/movement-form.tsx
    - apps/web/src/components/recent-movements-list.tsx
  modified:
    - apps/web/src/components/app-sidebar.tsx
    - apps/web/src/components/product-table.tsx
    - apps/web/src/components/product-detail-panel.tsx
requirements-completed: [INVT-01, INVT-02, INVT-03, INVT-04, UI-02]
completed: 2026-05-20
---

# Phase 02 Plan 02 Summary

## Outcome

La app ya tiene un flujo visible de movimientos:
- nueva seccion `Movimientos` en el sidebar
- formulario unico para `Entrada` y `Salida`
- stock actual visible dentro del formulario
- lista reciente de actividad
- catalogo actualizado para mostrar `currentStock`

## Frontend

- Se agrego `/movimientos` como vista operativa principal de la fase.
- `MovementForm` registra movimientos contra la API real y muestra errores inline, incluyendo bloqueo de salidas que exceden stock.
- `RecentMovementsList` muestra fecha, tipo, producto y cantidad en orden reciente.
- `Productos` ahora tambien refleja el stock actual del backend en tabla y panel de detalle.

## Verification

- `npm --workspace apps/web run lint`
- `npm --workspace apps/web run build`

## Notes

- La UI reconsulta backend tras cada movimiento exitoso para mantener stock y actividad sincronizados.
- La validacion crítica de stock negativo se mantiene en backend y se refleja como feedback inline en frontend.

---
phase: 02-movimientos-de-inventario
plan: 01
subsystem: backend
tags: [inventory, movements, stock, nestjs, mongodb]
requires: []
provides:
  - Movimiento de inventario persistido con entradas y salidas
  - `currentStock` persistido en productos
  - API verificada para registrar y listar movimientos recientes
affects: [api, database, inventory, products]
tech-stack:
  added: []
  patterns: [persisted current stock, stock mutation via movement records, backend e2e contract]
key-files:
  created:
    - apps/api/src/movements/movements.module.ts
    - apps/api/src/movements/movements.controller.ts
    - apps/api/src/movements/movements.service.ts
    - apps/api/src/movements/schemas/movement.schema.ts
    - apps/api/src/movements/dto/create-movement.dto.ts
    - apps/api/test/movements.e2e-spec.ts
  modified:
    - apps/api/src/products/schemas/product.schema.ts
    - apps/api/src/products/products.service.ts
    - apps/api/src/app.module.ts
    - apps/web/src/lib/api.ts
requirements-completed: [INVT-01, INVT-02, INVT-03, INVT-04]
completed: 2026-05-20
---

# Phase 02 Plan 01 Summary

## Outcome

La base de inventario quedó operativa a nivel de dominio y API:
- cada producto ahora persiste `currentStock`
- existe un módulo de `movements` para registrar `entrada` y `salida`
- las salidas inválidas se bloquean antes de persistir cambios
- la API ya entrega movimientos recientes listos para la UI

## Backend

- `Product` ahora guarda `currentStock`, inicializado desde `initialStock` en create y seed.
- El backend agrega `POST /movements` y `GET /movements/recent`.
- `MovementsService` solo acepta productos activos, suma/resta stock y rechaza salidas que dejarían stock negativo.
- El cliente frontend ya tiene helpers tipados para productos activos, creación de movimientos y consulta de recientes.

## Verification

- `npm --workspace apps/api run test:e2e -- movements`
- `npm --workspace apps/web run build`

## Notes

- La suite e2e valida el contrato crítico de inventario antes de montar la vista `Movimientos`.
- `02-02` puede apoyarse directamente en esta API sin redefinir reglas de stock en frontend.

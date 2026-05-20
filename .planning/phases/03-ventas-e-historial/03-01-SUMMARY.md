---
phase: 03-ventas-e-historial
plan: 01
subsystem: backend
tags: [sales, stock, history, nestjs, mongodb]
requires: []
provides:
  - Ventas persistidas con precio unitario congelado y total calculado
  - Descuento de stock seguro al registrar una venta
  - API verificada para registrar y consultar historial de ventas
affects: [api, database, inventory, products]
tech-stack:
  added: []
  patterns: [frozen sale price, stock-safe sale mutation, backend e2e contract]
key-files:
  created:
    - apps/api/src/sales/sales.module.ts
    - apps/api/src/sales/sales.controller.ts
    - apps/api/src/sales/sales.service.ts
    - apps/api/src/sales/schemas/sale.schema.ts
    - apps/api/src/sales/dto/create-sale.dto.ts
    - apps/api/test/sales.e2e-spec.ts
  modified:
    - apps/api/src/app.module.ts
    - apps/web/src/lib/api.ts
requirements-completed: [SALE-01, SALE-02, SALE-03, SALE-04]
completed: 2026-05-20
---

# Phase 03 Plan 01 Summary

## Outcome

La base de ventas ya quedó operativa a nivel de dominio y API:
- cada venta persiste producto, cantidad, precio unitario congelado, total y fecha
- registrar una venta descuenta stock inmediatamente
- las ventas inválidas por stock insuficiente o producto inactivo se bloquean antes de persistir
- la API ya expone un historial consultable en orden reciente

## Backend

- El backend agrega `POST /sales` y `GET /sales`.
- `SalesService` solo acepta productos activos, valida stock disponible y congela `unitPrice` al momento de crear la venta.
- El total se calcula en backend para que el historial mantenga valores estables aunque luego cambie el precio del producto.
- El cliente frontend ya tiene helpers tipados para registrar ventas y cargar historial.

## Verification

- `npm --workspace apps/api run test:e2e -- sales`

## Notes

- La suite e2e valida descuento real de stock, rechazo por stock insuficiente, rechazo para productos inactivos y persistencia de `unitPrice`/`total`.
- `03-02` puede integrarse directamente contra este contrato sin mover reglas críticas al frontend.

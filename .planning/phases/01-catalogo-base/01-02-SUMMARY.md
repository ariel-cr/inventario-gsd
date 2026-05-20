---
phase: 01-catalogo-base
plan: 02
subsystem: fullstack
tags: [catalogo, crud, active-inactive, validation, nextjs, nestjs]
requires: [01-01]
provides:
  - Catalogo administrativo con tabla, filtro y panel de detalle
  - Edicion, inactivacion y reactivacion de productos
  - Validaciones estrictas en backend y feedback inline en frontend
affects: [ui, api, products, validation]
tech-stack:
  added: []
  patterns: [logical delete, server refresh after mutation, dual-purpose product form]
key-files:
  created:
    - apps/api/src/products/dto/create-product.dto.ts
    - apps/api/src/products/dto/update-product.dto.ts
    - apps/api/src/products/dto/query-products.dto.ts
    - apps/web/src/components/product-table.tsx
    - apps/web/src/components/product-detail-panel.tsx
    - apps/web/src/components/product-status-filter.tsx
  modified:
    - apps/api/src/products/products.controller.ts
    - apps/api/src/products/products.service.ts
    - apps/api/test/products.e2e-spec.ts
    - apps/web/src/app/productos/page.tsx
    - apps/web/src/components/product-form.tsx
    - apps/web/src/lib/api.ts
requirements-completed: [PROD-01, PROD-02, PROD-05, UI-02]
completed: 2026-05-20
---

# Phase 01 Plan 02 Summary

## Outcome

El catalogo base quedo refinado como una vista administrativa usable:
- tabla de productos con filtro `active/inactive/all`
- panel lateral de detalle con badge visible de estado
- edicion solo para productos activos
- inactivacion logica con confirmacion y reactivacion
- recarga del listado desde backend despues de cada mutacion

## Backend

- Se movieron las validaciones del producto a DTOs con reglas estrictas para `price`, `initialStock` y `minimumStock`.
- La API ahora expone listado filtrable, detalle, actualizacion y cambio de estado sin borrado fisico.
- `ProductsService` bloquea la edicion de productos inactivos y mantiene el flujo activo/inactivo como contrato explicito.
- El e2e cubre crear, editar, inactivar, filtrar, bloquear edicion inactiva y reactivar.

## Frontend

- `/productos` paso de una tabla estatica a una pantalla cliente con filtro, seleccion, acciones visibles y panel lateral.
- `ProductForm` ahora sirve para crear y editar, con mensajes inline para errores numericos y `category` como texto libre.
- La UI respeta el copy del contrato: `Guardar producto`, estado vacio y confirmacion de inactivacion.

## Verification

- `npm --workspace apps/web run lint`
- `npm --workspace apps/web run build`
- `npm --workspace apps/api run test:e2e -- products`

## Notes

- La verificacion del backend tuvo que ejecutarse fuera del sandbox para permitir que `mongodb-memory-server` abriera su puerto temporal local.

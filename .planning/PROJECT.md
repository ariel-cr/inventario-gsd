# Inventario Simple

## What This Is

Aplicacion simple de gestion de inventarios hecha para una tarea academica. Simula el caso de un cliente pequeno que vende productos y necesita registrar productos, movimientos de inventario y ventas, con una interfaz sencilla y sin autenticacion.

## Core Value

La app debe permitir controlar existencias y registrar ventas de forma clara y simple, sin complejidad innecesaria.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Registrar productos con sus datos basicos
- [ ] Registrar entradas y salidas de inventario
- [ ] Ver el stock actual por producto
- [ ] Registrar ventas con historial
- [ ] Mostrar alertas de stock bajo

### Out of Scope

- Proveedores — no forman parte del alcance de la tarea
- Reportes — se excluyen para mantener el proyecto simple
- Multiples sucursales — solo se manejara un inventario unico
- Codigos de barras — agregan complejidad que no aporta al objetivo principal
- Roles o permisos — la app sera usada por una sola persona
- Compras — no se modelara el proceso de abastecimiento
- Facturacion — no es necesaria para la simulacion planteada

## Context

El proyecto se construye como una entrega academica, pero se define como si fuera para un cliente pequeno que vende productos. La aplicacion la usara una sola persona y no requiere login. El flujo esperado es registrar productos, actualizar existencias manualmente mediante entradas, salidas o ventas, revisar el stock disponible y consultar el historial de ventas.

La prioridad es que el flujo principal funcione de punta a punta y sea entendible al momento de presentar la tarea. El sistema no necesita cubrir procesos empresariales avanzados ni integraciones externas.

## Constraints

- **Scope**: Aplicacion simple y acotada — porque el objetivo es resolver una tarea, no construir un ERP
- **Users**: Un solo usuario sin autenticacion — porque el uso es individual y controlado
- **Inventory Logic**: La reduccion de stock en ventas es manual — porque se busca mantener el flujo simple
- **Feature Boundaries**: Sin proveedores, reportes, sucursales, compras ni facturacion — porque estan explicitamente fuera del alcance

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| No habra login | La aplicacion la usara una sola persona | — Pending |
| Las ventas guardan historial | El cliente simulado necesita revisar lo vendido | — Pending |
| El ajuste de stock en ventas sera manual | Se prioriza simplicidad sobre automatizacion avanzada | — Pending |
| La interfaz sera simple | La tarea requiere claridad y facilidad de presentacion | — Pending |
| El proyecto seguira un roadmap MVP vertical | Conviene entregar valor usable por fases | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `$gsd-transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `$gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check -> still the right priority?
3. Audit Out of Scope -> reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-19 after initialization*

# Roadmap: Inventario Simple

## Overview

El proyecto avanzara desde una base funcional minima hasta una app simple de inventario lista para presentar. Primero se construira el catalogo de productos y la interfaz base, despues los movimientos de inventario, luego el flujo de ventas con historial y finalmente las alertas de stock bajo y los ajustes finales de presentacion.

## Phases

**Phase Numbering:**

- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Catalogo Base** - Crear la base de la aplicacion y la gestion de productos (completed 2026-05-20)
- [x] **Phase 2: Movimientos de Inventario** - Registrar entradas y salidas con stock actualizado (completed 2026-05-20)
- [x] **Phase 3: Ventas e Historial** - Registrar ventas y conservar el historial (completed 2026-05-20)
- [x] **Phase 4: Alertas y Pulido** - Mostrar alertas de stock bajo y cerrar la experiencia de presentacion (completed 2026-05-20)

## Phase Details

### Phase 1: Catalogo Base

**Goal:** Entregar una app base utilizable donde se puedan registrar y listar productos sin autenticacion
**Mode:** mvp
**Depends on:** Nothing (first phase)
**Requirements:** [PROD-01, PROD-02, PROD-03, PROD-04, PROD-05, UI-01, UI-02]
**Success Criteria** (what must be TRUE):

  1. User can abrir la aplicacion y usarla sin login
  2. User can registrar productos con nombre, descripcion, precio y stock inicial
  3. User can ver los productos guardados en una interfaz simple y clara

**Plans:** 2 plans

Plans:
**Wave 1**

- [ ] 01-01: Definir estructura base de la app y almacenamiento inicial

**Wave 2** *(blocked on Wave 1 completion)*

- [ ] 01-02: Implementar formulario y listado de productos

### Phase 2: Movimientos de Inventario

**Goal:** Permitir entradas y salidas manuales que actualicen correctamente el stock
**Mode:** mvp
**Depends on:** Phase 1
**Requirements:** [INVT-01, INVT-02, INVT-03, INVT-04]
**Success Criteria** (what must be TRUE):

  1. User can registrar entradas de inventario para aumentar stock
  2. User can registrar salidas manuales para reducir stock
  3. User can ver el stock actual reflejado despues de cada movimiento
  4. User cannot dejar un producto con stock negativo

**Plans:** 2 plans

Plans:

- [ ] 02-01: Implementar logica de movimientos y validaciones de stock
- [ ] 02-02: Integrar movimientos con la interfaz y el estado visible del inventario

### Phase 3: Ventas e Historial

**Goal:** Registrar ventas manuales y guardar un historial consultable
**Mode:** mvp
**Depends on:** Phase 2
**Requirements:** [SALE-01, SALE-02, SALE-03, SALE-04]
**Success Criteria** (what must be TRUE):

  1. User can registrar una venta indicando el producto y cantidad vendida
  2. User can descontar manualmente del stock la cantidad vendida
  3. User can consultar un historial con las ventas registradas
  4. User can ver datos basicos de cada venta como fecha, producto y cantidad

**Plans:** 2 plans

Plans:

- [ ] 03-01: Implementar registro de ventas y descuento manual de stock
- [ ] 03-02: Implementar historial de ventas visible en la interfaz

### Phase 4: Alertas y Pulido

**Goal:** Hacer visible el stock bajo y dejar la app lista para presentacion
**Mode:** mvp
**Depends on:** Phase 3
**Requirements:** [ALRT-01, ALRT-02]
**Success Criteria** (what must be TRUE):

  1. User can identificar rapidamente que productos tienen stock bajo
  2. User can ver alertas visuales claras cuando un producto llegue al minimo definido
  3. La interfaz presenta el flujo principal completo de forma simple y consistente

**Plans:** 2/2 plans complete

Plans:
**Wave 1**

- [x] 04-01-PLAN.md — Implementar reglas y visualizacion de alertas de stock bajo

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 04-02-PLAN.md — Ajustar presentacion y consistencia final de la app

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Catalogo Base | 2/2 | Complete | 2026-05-20 |
| 2. Movimientos de Inventario | 2/2 | Complete | 2026-05-20 |
| 3. Ventas e Historial | 2/2 | Complete | 2026-05-20 |
| 4. Alertas y Pulido | 2/2 | Complete | 2026-05-20 |

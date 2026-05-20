# Requirements: Inventario Simple

**Defined:** 2026-05-19
**Core Value:** La app debe permitir controlar existencias y registrar ventas de forma clara y simple, sin complejidad innecesaria.

## v1 Requirements

### Productos

- [ ] **PROD-01**: User can registrar un producto con nombre
- [ ] **PROD-02**: User can registrar un producto con descripcion basica
- [ ] **PROD-03**: User can registrar un producto con precio
- [ ] **PROD-04**: User can registrar un producto con stock inicial
- [ ] **PROD-05**: User can ver el listado de productos registrados

### Inventario

- [ ] **INVT-01**: User can registrar una entrada de inventario para un producto
- [ ] **INVT-02**: User can registrar una salida manual de inventario para un producto
- [ ] **INVT-03**: User can ver el stock actual actualizado de cada producto
- [ ] **INVT-04**: User can evitar registrar movimientos que dejen stock negativo

### Ventas

- [ ] **SALE-01**: User can registrar una venta para un producto
- [ ] **SALE-02**: User can indicar manualmente la cantidad vendida para descontarla del stock
- [ ] **SALE-03**: User can guardar cada venta en un historial consultable
- [ ] **SALE-04**: User can ver fecha, producto y cantidad en el historial de ventas

### Alertas

- [x] **ALRT-01**: User can identificar productos con stock bajo
- [x] **ALRT-02**: User can ver una alerta visual cuando el stock de un producto llegue al minimo definido

### Interfaz

- [ ] **UI-01**: User can usar la aplicacion sin autenticacion
- [ ] **UI-02**: User can navegar una interfaz simple enfocada en productos, movimientos, ventas y alertas

## v2 Requirements

### Operacion

- **OPER-01**: User can gestionar proveedores
- **OPER-02**: User can registrar compras
- **OPER-03**: User can emitir facturacion

### Escalabilidad

- **SCAL-01**: User can gestionar multiples sucursales
- **SCAL-02**: User can usar codigos de barras
- **SCAL-03**: User can manejar roles o permisos

### Analitica

- **ANLT-01**: User can generar reportes de inventario o ventas

## Out of Scope

| Feature | Reason |
|---------|--------|
| Proveedores | Excluido explicitamente para mantener el alcance simple |
| Reportes | No son necesarios para la entrega base |
| Multiples sucursales | El sistema solo cubre un inventario unico |
| Codigos de barras | Agregan complejidad extra fuera de v1 |
| Roles y permisos | Solo existe un usuario de uso individual |
| Compras | El flujo de abastecimiento no se modelara |
| Facturacion | No forma parte de la simulacion academica |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| PROD-01 | Phase 1 | Pending |
| PROD-02 | Phase 1 | Pending |
| PROD-03 | Phase 1 | Pending |
| PROD-04 | Phase 1 | Pending |
| PROD-05 | Phase 1 | Pending |
| UI-01 | Phase 1 | Pending |
| UI-02 | Phase 1 | Pending |
| INVT-01 | Phase 2 | Pending |
| INVT-02 | Phase 2 | Pending |
| INVT-03 | Phase 2 | Pending |
| INVT-04 | Phase 2 | Pending |
| SALE-01 | Phase 3 | Pending |
| SALE-02 | Phase 3 | Pending |
| SALE-03 | Phase 3 | Pending |
| SALE-04 | Phase 3 | Pending |
| ALRT-01 | Phase 4 | Complete |
| ALRT-02 | Phase 4 | Complete |

**Coverage:**
- v1 requirements: 17 total
- Mapped to phases: 17
- Unmapped: 0

---
*Requirements defined: 2026-05-19*
*Last updated: 2026-05-19 after initialization*

# Phase 3: Ventas e Historial - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-20
**Phase:** 3-Ventas e Historial
**Areas discussed:** Modelo de la venta, Relacion entre venta y stock, Interfaz de ventas, Historial visible

---

## Modelo de la venta

| Option | Description | Selected |
|--------|-------------|----------|
| Basico | producto, cantidad y fecha automatica | |
| Intermedio | producto, cantidad, fecha automatica y total calculado | |
| Mas completo | producto, cantidad, precio unitario al momento de la venta, total y fecha | ✓ |

**User's choice:** Usar la opcion recomendada por defecto
**Notes:** Se aplica el modelo mas util para historial simple: producto, cantidad, precio unitario congelado, total y fecha.

---

## Relacion entre venta y stock

| Option | Description | Selected |
|--------|-------------|----------|
| Descuento inmediato | Guardar venta y descontar stock al mismo tiempo | ✓ |
| Bloqueo por stock insuficiente | No permitir ventas que dejen stock negativo | ✓ |
| Solo productos activos | Restringir ventas a catalogo activo | ✓ |

**User's choice:** Usar la opcion recomendada por defecto
**Notes:** La venta usa cantidad manual, pero al persistirse actualiza stock inmediatamente y luego recarga backend.

---

## Interfaz de ventas

| Option | Description | Selected |
|--------|-------------|----------|
| Nueva seccion `Ventas` | Agregar modulo propio en el sidebar | ✓ |
| Formulario unico | Un solo flujo operativo para registrar ventas | ✓ |
| Stock visible en formulario | Mostrar stock antes de vender | ✓ |

**User's choice:** Usar la opcion recomendada por defecto
**Notes:** La vista mantiene la linea administrativa ya usada en `Movimientos`.

---

## Historial visible

| Option | Description | Selected |
|--------|-------------|----------|
| Historial consultable desde esta fase | No dejarlo solo como lista minima | ✓ |
| Campos completos | fecha, producto, cantidad, precio unitario y total | ✓ |
| Orden reciente | mostrar de mas nuevo a mas antiguo | ✓ |

**User's choice:** Usar la opcion recomendada por defecto
**Notes:** Se evita reporteria avanzada, pero se deja un historial real y demostrable.

---

## the agent's Discretion

- Forma exacta del layout del historial
- Persistencia concreta del modelo de venta
- Cantidad de registros visibles y manejo de scroll/paginacion simple

## Deferred Ideas

- Facturacion
- Clientes
- Reportes agregados
- Analitica de ventas

# Phase 2: Movimientos de Inventario - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-20
**Phase:** 2-Movimientos de Inventario
**Areas discussed:** Modelo del movimiento, Reglas de stock, Flujo de interfaz, Historial de movimientos

---

## Modelo del movimiento

| Option | Description | Selected |
|--------|-------------|----------|
| Basico | tipo (`entrada` o `salida`), producto, cantidad y fecha automatica | ✓ |
| Intermedio | tipo, producto, cantidad, fecha automatica y nota/motivo opcional | |
| Mas completo | tipo, producto, cantidad, fecha, nota/motivo y referencia manual | |

**User's choice:** Basico
**Notes:** El producto se elegira desde una lista desplegable de productos activos y la cantidad siempre sera positiva; el tipo define si suma o resta.

---

## Reglas de stock

| Option | Description | Selected |
|--------|-------------|----------|
| Stock actual persistido | Guardar stock actual en el producto y actualizarlo con cada movimiento | ✓ |
| Calculo por historial | Calcular stock desde producto base y todos los movimientos | |
| Bloqueo de salidas invalidas | No permitir movimientos que dejen stock negativo | ✓ |
| Movimientos solo en activos | Restringir entradas y salidas a productos activos | ✓ |

**User's choice:** Stock persistido en producto, bloqueo de salidas invalidas y movimientos solo en activos
**Notes:** Despues de un movimiento valido, la vista debe recargarse desde backend y mostrar el stock actualizado.

---

## Flujo de interfaz

| Option | Description | Selected |
|--------|-------------|----------|
| Nueva seccion `Movimientos` | Agregar una seccion dedicada en el sidebar | ✓ |
| Integrado en `Productos` | Mezclar movimientos dentro del catalogo | |
| Formulario unico con selector de tipo | Una sola experiencia para entradas y salidas | ✓ |
| Formulario + lista reciente | Registrar y ver trazabilidad visible en la misma vista | ✓ |

**User's choice:** Seccion `Movimientos` con formulario unico y lista reciente
**Notes:** El stock actual debe verse dentro del formulario al seleccionar un producto.

---

## Historial de movimientos

| Option | Description | Selected |
|--------|-------------|----------|
| Solo recientes | Mostrar solo los ultimos movimientos visibles en la vista | ✓ |
| Historial completo | Exponer desde ya todos los movimientos | |
| Recientes con ver todos | Hacer una vista intermedia con navegacion adicional | |

**User's choice:** Solo recientes
**Notes:** Cada item de la lista reciente mostrara fecha, tipo, producto y cantidad.

---

## the agent's Discretion

- Cantidad exacta de movimientos recientes a mostrar.
- Orden y composicion visual concreta de la lista reciente.
- Estructura exacta de persistencia de movimientos mientras respete las decisiones bloqueadas.

## Deferred Ideas

- Historial completo de movimientos con filtros
- Integracion de movimientos dentro de `Productos`
- Ventas con historial para fase 3
- Alertas de stock bajo para fase 4

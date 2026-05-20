# Phase 4: Alertas y Pulido - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-20
**Phase:** 04-Alertas y Pulido
**Areas discussed:** Regla de alerta, Visibilidad de alertas, Pulido final

---

## Regla de alerta

| Option | Description | Selected |
|--------|-------------|----------|
| Alerta al llegar al minimo | Dispara alerta cuando `currentStock <= minimumStock`; usa los campos ya existentes y evita complejidad extra. | ✓ |
| Alerta solo por debajo del minimo | Mas estricta, pero hace menos evidente el momento exacto en que se alcanza el umbral. | |
| Modulo de alertas separado | Mas completo, pero excesivo para una app de tarea simple. | |

**User's choice:** Usar la opcion recomendada para el proyecto de tarea.
**Notes:** Se fijo tambien un estado mas fuerte de `Agotado` cuando el stock llegue a `0`, sin crear un sistema nuevo de alertas.

---

## Visibilidad de alertas

| Option | Description | Selected |
|--------|-------------|----------|
| Catalogo como punto principal | Mostrar alertas directamente en `Productos`, reforzadas en el detalle lateral; es la forma mas clara de identificar stock bajo rapido. | ✓ |
| Pantalla separada de alertas | Haria mas visible el tema, pero agrega una capacidad nueva y rompe la simplicidad actual. | |
| Solo advertencias en formularios | Ayuda en operaciones, pero no resuelve bien la identificacion rapida del inventario en riesgo. | |

**User's choice:** Usar la opcion recomendada para el proyecto de tarea.
**Notes:** Se deja abierta la posibilidad de reflejar el estado tambien en `Movimientos` y `Ventas` como parte del pulido, sin volverlas el punto principal de la alerta.

---

## Pulido final

| Option | Description | Selected |
|--------|-------------|----------|
| Consistencia y jerarquia final | Mejorar copy, estados vacios/carga/error, responsive y jerarquia visual sin agregar nuevas funcionalidades. | ✓ |
| Dashboard o resumen ejecutivo | Haria la demo mas vistosa, pero ampliaria alcance con una capacidad nueva. | |
| Solo retoques minimos de color | Muy poco para una fase entera y no aprovecha el cierre de presentacion. | |

**User's choice:** Usar la opcion recomendada para el proyecto de tarea.
**Notes:** La navegacion se mantiene igual y no se crea una pagina exclusiva de alertas.

---

## the agent's Discretion

- Presentacion visual exacta de las alertas: badge, resaltado de fila, o combinacion de ambos.
- Microcopy e iconografia de estados como `Stock bajo` y `Agotado`.
- Ajustes de presentacion final que mejoren claridad sin expandir alcance funcional.

## Deferred Ideas

- Dashboard de metricas o resumen global de alertas.
- Reportes o exportacion de productos en alerta.
- Configuracion avanzada de umbrales o reglas de alerta por usuario.

# Phase 4: Alertas y Pulido - Context

**Gathered:** 2026-05-20
**Status:** Ready for planning

<domain>
## Phase Boundary

Esta fase entrega alertas visuales claras de stock bajo usando el `currentStock` y `minimumStock` ya existentes, y deja la interfaz lista para presentacion mediante ajustes de consistencia, jerarquia visual y estados finales del flujo principal.

</domain>

<decisions>
## Implementation Decisions

### Regla de Alerta
- **D-01:** Un producto se considerara en alerta cuando `currentStock` sea menor o igual a `minimumStock`.
- **D-02:** Si `currentStock` llega a `0`, la UI mostrara un estado mas fuerte de `Agotado`, distinto del estado general de stock bajo.
- **D-03:** Las alertas se derivaran del estado actual del producto; no se creara un modulo separado de alertas, historial de alertas ni reglas configurables adicionales.

### Visibilidad de Alertas
- **D-04:** La vista `Productos` sera el punto principal para identificar rapidamente alertas, con indicadores visibles en la tabla del catalogo.
- **D-05:** El panel lateral de detalle del producto mostrara una advertencia explicita cuando el producto este en stock bajo o agotado.
- **D-06:** Los formularios operativos de `Movimientos` y `Ventas` podran reflejar el estado de alerta del producto seleccionado para mantener coherencia visual en el flujo principal.

### Pulido Final
- **D-07:** El pulido no agregara nuevas secciones, dashboards, graficos ni reportes; se concentrara en mejorar la experiencia existente de `Productos`, `Movimientos` y `Ventas`.
- **D-08:** El pulido final priorizara consistencia de copy, estados vacios/carga/error, responsive stacking y jerarquia visual de los datos de stock.
- **D-09:** La navegacion seguira usando el shell administrativo actual; no se creara una pagina exclusiva de alertas.
- **D-10:** El estado de alerta seguira dependiendo del refresh desde backend despues de cada mutacion, para que siempre se derive del stock autoritativo.

### the agent's Discretion
- Estilo visual exacto de badges, color de severidad, iconografia y microcopy de las alertas mientras siga siendo claro y apropiado para una tarea academica.
- Si conviene resaltar la fila completa, usar badge, o combinar ambos mecanismos en `Productos`, siempre que la alerta se identifique rapido.
- Que mejoras pequenas de presentacion final conviene aplicar a `Productos`, `Movimientos` y `Ventas` sin expandir alcance funcional.

</decisions>

<specifics>
## Specific Ideas

- La app debe sentirse lista para presentar: clara, consistente y facil de recorrer sin explicaciones largas.
- La alerta debe ser visible de inmediato en el catalogo, porque ahi es donde mejor se demuestra el control de inventario.
- El pulido final debe reforzar el flujo ya construido, no convertir esta fase en una nueva funcionalidad grande.

</specifics>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Planning
- `.planning/PROJECT.md` — contexto general, restricciones y valor central del proyecto
- `.planning/REQUIREMENTS.md` — requisitos funcionales y trazabilidad de la fase 4
- `.planning/ROADMAP.md` — objetivo, requisitos y criterios de exito de la fase 4
- `.planning/STATE.md` — estado actual del proyecto y foco activo

### Prior Phase Decisions
- `.planning/phases/01-catalogo-base/01-CONTEXT.md` — decisiones bloqueadas sobre shell administrativa, catalogo y ciclo de vida de productos
- `.planning/phases/01-catalogo-base/01-UI-SPEC.md` — baseline visual y jerarquia del panel administrativo
- `.planning/phases/02-movimientos-de-inventario/02-CONTEXT.md` — reglas de stock actual y recarga desde backend
- `.planning/phases/02-movimientos-de-inventario/02-UI-SPEC.md` — patrones operativos de formularios y listas administrativas
- `.planning/phases/03-ventas-e-historial/03-CONTEXT.md` — decisiones de ventas e historial que el pulido debe respetar
- `.planning/phases/03-ventas-e-historial/03-UI-SPEC.md` — contrato visual mas reciente para operaciones y jerarquia de la pantalla de ventas

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `apps/web/src/app/productos/page.tsx`: punto principal para exponer alertas y pulido del catalogo.
- `apps/web/src/components/product-table.tsx`: mejor candidato para mostrar badges, resaltado de filas o indicadores de stock bajo.
- `apps/web/src/components/product-detail-panel.tsx`: lugar natural para una advertencia explicita del producto seleccionado.
- `apps/web/src/components/movement-form.tsx`: referencia operativa para reflejar estado de stock en formularios.
- `apps/web/src/components/sale-form.tsx`: referencia para mantener coherencia visual en ventas cuando el producto este en alerta.
- `apps/web/src/components/app-sidebar.tsx`: shell administrativa ya establecida que no requiere una nueva seccion para esta fase.
- `apps/web/src/lib/api.ts`: ya expone `currentStock` y `minimumStock`, por lo que no necesariamente hace falta nueva API para alertas.

### Established Patterns
- El frontend recarga desde backend despues de mutaciones relevantes y evita depender de estado local como fuente de verdad.
- El backend ya persiste `currentStock` y `minimumStock`, asi que la alerta puede derivarse sin ampliar el modelo.
- El lenguaje visual actual usa tarjetas claras, badges simples y mensajes inline directos; el pulido debe extender ese patron.

### Integration Points
- Las alertas encajan principalmente en `Productos`, con refuerzo opcional en `Movimientos` y `Ventas`.
- El planner puede resolver esta fase mayormente en frontend, apoyandose en datos ya disponibles desde la API actual.
- Cualquier pulido final debe preservar la consistencia entre catalogo, movimientos y ventas dentro del mismo shell.

</code_context>

<deferred>
## Deferred Ideas

- Dashboard de metricas o resumen global de alertas — seria una capacidad nueva fuera del alcance de esta fase.
- Reportes o exportacion de productos en alerta — fuera del alcance del proyecto.
- Configuracion avanzada de umbrales o reglas de alerta por usuario — innecesaria para esta tarea.

</deferred>

---

*Phase: 4-Alertas y Pulido*
*Context gathered: 2026-05-20*

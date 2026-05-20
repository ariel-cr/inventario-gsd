# Phase 3: Ventas e Historial - Context

**Gathered:** 2026-05-20
**Status:** Ready for planning

<domain>
## Phase Boundary

Esta fase entrega el registro manual de ventas para productos activos, con descuento de stock al guardar la venta y una vista consultable del historial dentro del panel administrativo.

</domain>

<decisions>
## Implementation Decisions

### Modelo de la Venta
- **D-01:** Cada venta guardara `product`, `quantity`, `unitPrice`, `total` y `date` automatica.
- **D-02:** El producto para registrar una venta se elegira desde una lista de productos activos.
- **D-03:** La cantidad vendida siempre sera un numero positivo ingresado manualmente por el usuario.
- **D-04:** `unitPrice` se congelara al momento de la venta para que el historial no cambie si luego se edita el precio del producto.

### Relacion entre Venta y Stock
- **D-05:** Registrar una venta descontara stock inmediatamente al persistirse.
- **D-06:** Si la cantidad vendida excede el stock disponible, la venta se bloqueara por completo y no se persistira nada.
- **D-07:** Las ventas solo se podran registrar para productos activos.
- **D-08:** Despues de registrar una venta valida, la UI recargara desde backend para reflejar stock e historial actualizados.

### Interfaz de Ventas
- **D-09:** La app agregara una nueva seccion `Ventas` en el sidebar.
- **D-10:** La seccion `Ventas` usara un formulario unico para registrar la venta.
- **D-11:** El formulario mostrara el stock actual del producto seleccionado antes de guardar.
- **D-12:** La misma vista incluira el historial visible de ventas sin separar en otra pantalla.

### Historial Visible
- **D-13:** El historial de ventas sera consultable desde esta fase, no solo una lista minima reciente.
- **D-14:** Cada venta visible en el historial mostrara fecha, producto, cantidad, precio unitario y total.
- **D-15:** El historial se ordenara del registro mas reciente al mas antiguo.

### the agent's Discretion
- Estructura exacta de persistencia para ventas mientras respete MongoDB, NestJS y el contrato de historial definido.
- Forma concreta de presentar el historial en tabla o lista administrativa mientras conserve claridad y sea consultable.
- Cantidad de registros visibles por defecto y necesidad de paginacion simple o scroll mientras siga siendo apropiado para una tarea academica.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Planning
- `.planning/PROJECT.md` — contexto general, restricciones y valor central del proyecto
- `.planning/REQUIREMENTS.md` — requisitos funcionales y trazabilidad de la fase 3
- `.planning/ROADMAP.md` — objetivo, requisitos y criterios de exito de la fase 3
- `.planning/STATE.md` — estado actual del proyecto y foco activo

### Prior Phase Decisions
- `.planning/phases/01-catalogo-base/01-CONTEXT.md` — decisiones bloqueadas sobre stack, REST, shell administrativa y ciclo de vida de productos
- `.planning/phases/01-catalogo-base/01-UI-SPEC.md` — baseline visual del panel administrativo
- `.planning/phases/02-movimientos-de-inventario/02-CONTEXT.md` — reglas de stock actual, activos y recarga desde backend
- `.planning/phases/02-movimientos-de-inventario/02-UI-SPEC.md` — contrato de UI operativo para formularios y listas administrativas

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `apps/web/src/components/app-sidebar.tsx`: patron de navegacion administrativa ya extendido con nuevas secciones.
- `apps/web/src/components/movement-form.tsx`: patron cercano al formulario de ventas con validacion inline, stock visible y submit operativo.
- `apps/web/src/components/recent-movements-list.tsx`: referencia para convertir actividad operacional en una vista historial visible.
- `apps/web/src/lib/api.ts`: wrapper REST ya preparado para extender con endpoints de ventas e historial.
- `apps/api/src/movements/movements.service.ts`: patron de mutacion de stock persistido con bloqueo de excedentes.

### Established Patterns
- El frontend refresca desde backend tras cada mutacion relevante.
- El backend concentra las reglas de stock y evita confiar en validaciones solo de frontend.
- Solo productos activos participan en operaciones de inventario o venta.

### Integration Points
- La logica de ventas debe integrarse con `currentStock` del producto y mantener consistencia con movimientos.
- La nueva seccion `Ventas` debe convivir con `Productos`, `Movimientos` y `Nuevo producto` en el shell actual.
- El historial de ventas debe salir de la base real y no de estado local efimero.

</code_context>

<specifics>
## Specific Ideas

- La venta debe sentirse como una operacion manual simple: elegir producto, poner cantidad y registrar.
- El historial debe servir para demostrar trazabilidad academica sin entrar en facturacion ni reporteria avanzada.
- El descuento de stock debe ser visible enseguida para que la demo se vea coherente con el inventario.

</specifics>

<deferred>
## Deferred Ideas

- Facturacion, clientes o comprobantes — fuera de alcance del proyecto.
- Reportes agregados de ventas — fuera de esta fase y del alcance base.
- Filtros avanzados o analytics del historial — se difieren por simplicidad.
- Alertas de stock bajo — corresponden a la fase 4.

</deferred>

---

*Phase: 3-Ventas e Historial*
*Context gathered: 2026-05-20*

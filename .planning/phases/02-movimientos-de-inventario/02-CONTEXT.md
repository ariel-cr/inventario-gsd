# Phase 2: Movimientos de Inventario - Context

**Gathered:** 2026-05-20
**Status:** Ready for planning

<domain>
## Phase Boundary

Esta fase entrega el registro manual de entradas y salidas de inventario para productos activos, actualizando el stock actual persistido en cada producto y mostrando una vista operativa simple de movimientos dentro del panel administrativo.

</domain>

<decisions>
## Implementation Decisions

### Modelo del Movimiento
- **D-01:** Cada movimiento tendra un modelo basico con `type` (`entrada` o `salida`), `product`, `quantity` y `date` automatica.
- **D-02:** El producto para registrar un movimiento se elegira desde una lista desplegable de productos activos.
- **D-03:** La cantidad del movimiento siempre sera un numero positivo; el tipo del movimiento define si suma o resta stock.

### Reglas de Stock
- **D-04:** El stock actual se persistira en el producto y cada movimiento lo actualizara.
- **D-05:** Si una salida intenta dejar stock negativo, el sistema la bloqueara completamente, no guardara el movimiento y mostrara error.
- **D-06:** Los movimientos de inventario solo se podran registrar para productos activos.
- **D-07:** Despues de registrar un movimiento valido, la vista se recargara desde backend y mostrara el stock actualizado.

### Interfaz de Movimientos
- **D-08:** La app agregara una nueva seccion `Movimientos` en el sidebar.
- **D-09:** La seccion `Movimientos` usara un solo formulario con selector de tipo para registrar entradas y salidas.
- **D-10:** El stock actual del producto seleccionado se mostrara dentro del formulario de movimiento.
- **D-11:** La seccion `Movimientos` mostrara tambien una lista reciente de movimientos.

### Trazabilidad Visible
- **D-12:** En fase 2 solo se mostraran movimientos recientes, no un historial completo.
- **D-13:** Cada movimiento visible en la lista reciente mostrara fecha, tipo, producto y cantidad.

### the agent's Discretion
- Estructura exacta del modelo de persistencia para movimientos mientras respete MongoDB, NestJS y la trazabilidad definida.
- Forma concreta de reflejar el stock actual en el catalogo y en la vista de movimientos, siempre que se recargue desde backend tras cada mutacion.
- Cantidad de movimientos recientes a mostrar por defecto y forma exacta de ordenar la lista reciente, siempre que priorice los mas nuevos.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Planning
- `.planning/PROJECT.md` — contexto general, restricciones y valor central del proyecto
- `.planning/REQUIREMENTS.md` — requisitos funcionales y trazabilidad de la fase 2
- `.planning/ROADMAP.md` — objetivo, requisitos y criterios de exito de la fase 2
- `.planning/STATE.md` — estado actual del proyecto y foco activo

### Prior Phase Decisions
- `.planning/phases/01-catalogo-base/01-CONTEXT.md` — decisiones bloqueadas sobre stack, API REST, panel administrativo y ciclo de vida de productos
- `.planning/phases/01-catalogo-base/01-UI-SPEC.md` — contrato visual base que la fase 2 debe extender sin romper el look administrativo

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `apps/web/src/components/app-sidebar.tsx`: sidebar administrativo ya existente que puede extenderse con la seccion `Movimientos`.
- `apps/web/src/components/product-form.tsx`: patron de formulario con validacion inline reutilizable para el flujo de movimientos.
- `apps/web/src/lib/api.ts`: wrapper de llamadas REST ya establecido para extender con endpoints de movimientos y refresco de stock.
- `apps/api/src/products/products.service.ts`: servicio que ya modela productos activos/inactivos y expone actualizaciones persistidas.

### Established Patterns
- El frontend consulta y refresca datos desde backend despues de cada mutacion relevante.
- El backend usa NestJS + Mongoose con DTOs y validaciones para reglas de dominio.
- Los productos inactivos no se editan ni operan como entidades activas; fase 2 debe respetar ese ciclo de vida.

### Integration Points
- La nueva logica de movimientos debe integrarse con el modelo de `Product` para mantener `stock actual` persistido.
- La seccion `Movimientos` del frontend debe convivir con `Productos` y `Nuevo producto` dentro del shell administrativo actual.
- La lista de productos activos usada por el formulario debe salir del backend existente, no de datos locales.

</code_context>

<specifics>
## Specific Ideas

- La fase 2 debe sentirse operativa: registrar un movimiento y ver el stock reflejado enseguida.
- La interfaz debe seguir siendo simple para presentacion academica, evitando convertir los movimientos en un modulo complejo de reporteria.
- La lista reciente debe servir como trazabilidad visible inmediata, no como historial exhaustivo.

</specifics>

<deferred>
## Deferred Ideas

- Historial completo de movimientos con filtros avanzados — se difiere para una fase futura si hiciera falta.
- Integrar movimientos directamente dentro de la tabla de productos — se descarto en esta fase para mantener separada la operacion del catalogo.
- Ventas con historial — corresponden a la fase 3.
- Alertas de stock bajo — corresponden a la fase 4.

</deferred>

---

*Phase: 2-Movimientos de Inventario*
*Context gathered: 2026-05-20*

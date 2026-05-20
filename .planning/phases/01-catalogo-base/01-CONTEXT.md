# Phase 1: Catalogo Base - Context

**Gathered:** 2026-05-19
**Status:** Ready for planning

<domain>
## Phase Boundary

Esta fase entrega la base funcional del sistema de inventario: una aplicacion usable sin login, con monorepo frontend/backend, catalogo de productos persistido en base de datos real y una interfaz de panel administrativo para crear, listar, editar, inactivar, reactivar y visualizar productos.

</domain>

<decisions>
## Implementation Decisions

### Stack y Estructura Base
- **D-01:** La app usara un monorepo.
- **D-02:** El frontend se construira con Next.js.
- **D-03:** El backend se construira con NestJS.
- **D-04:** La base de datos sera MongoDB.

### Persistencia y Flujo de Datos
- **D-05:** El catalogo de productos sera real desde fase 1, persistido en MongoDB.
- **D-06:** El backend cargara datos semilla automaticamente al iniciar solo si la base esta vacia.
- **D-07:** La comunicacion entre frontend y backend sera mediante API REST simple.
- **D-08:** La vista de productos cargara los datos consultando al backend al abrirse.
- **D-09:** Despues de crear, editar, inactivar o reactivar un producto, la lista se recargara desde el backend.

### Interfaz Base
- **D-10:** La interfaz seguira un layout de panel administrativo con sidebar fijo y panel principal.
- **D-11:** El sidebar inicial tendra dos secciones: `Productos` y `Nuevo producto`.
- **D-12:** El contenido principal se organizara por secciones separadas, no en una sola vista combinada.
- **D-13:** La vista `Productos` mostrara una tabla con panel de detalle lateral.
- **D-14:** Al hacer click en una fila de la tabla, se abrira el detalle del producto al lado.
- **D-15:** En la vista de productos habra acciones visibles para editar, inactivar/reactivar y filtrar.

### Modelo y Reglas de Producto
- **D-16:** El producto inicial tendra estos campos: nombre, descripcion, categoria, precio, stock inicial y stock minimo.
- **D-17:** La categoria sera texto libre.
- **D-18:** Las validaciones del producto seran estrictas: precio mayor que 0; stock inicial no negativo; stock minimo no negativo; stock minimo no puede ser mayor que stock inicial.
- **D-19:** En fase 1 se permitira crear, listar, editar y eliminar logicamente productos.
- **D-20:** El borrado sera logico; el producto se marcara como inactivo en lugar de eliminarse fisicamente.
- **D-21:** La lista permitira filtrar entre activos, inactivos y todos.
- **D-22:** Un producto inactivo podra verse y reactivarse, pero no editarse mientras este inactivo.

### the agent's Discretion
- Estructura exacta de carpetas del monorepo mientras respete Next.js + NestJS + MongoDB.
- Librerias concretas de UI, fetching y ODM/ORM mientras respeten las decisiones de stack y simplicidad del proyecto.
- Forma exacta de implementar la seed automatica, siempre que ocurra al iniciar el backend y solo cuando la base este vacia.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Planning
- `.planning/PROJECT.md` — contexto general, restricciones y valor central del proyecto
- `.planning/REQUIREMENTS.md` — requisitos funcionales y trazabilidad de la fase 1
- `.planning/ROADMAP.md` — objetivo, requisitos y criterios de exito de la fase 1
- `.planning/STATE.md` — estado actual del proyecto y foco activo

### Phase Context
- `.planning/phases/01-catalogo-base/01-CONTEXT.md` — decisiones bloqueadas de implementacion para la fase 1

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- Ninguno todavia — el repositorio no tiene codigo de aplicacion existente.

### Established Patterns
- No hay patrones de codigo previos; esta fase definira la base inicial del proyecto.
- El flujo GSD ya fijo que la fase es MVP y debe entregar un slice usable de punta a punta.

### Integration Points
- El frontend Next.js debe integrarse con el backend NestJS mediante API REST.
- El backend NestJS debe integrarse con MongoDB y exponer el CRUD de productos.
- La seed automatica debe integrarse con el arranque del backend.

</code_context>

<specifics>
## Specific Ideas

- La aplicacion debe verse como un sistema administrativo sencillo para presentacion academica.
- El catalogo no debe sentirse como una demo falsa: debe tener persistencia real y datos iniciales cargados automaticamente.
- La experiencia principal de la fase 1 se centra en productos; inventario, ventas y alertas quedan para fases posteriores.

</specifics>

<deferred>
## Deferred Ideas

- Entradas y salidas de inventario — corresponden a la fase 2
- Ventas e historial de ventas — corresponden a la fase 3
- Alertas de stock bajo — corresponden a la fase 4
- Proveedores, reportes, multiples sucursales, codigos de barras, roles, compras y facturacion — fuera de alcance del proyecto actual

</deferred>

---

*Phase: 1-Catalogo Base*
*Context gathered: 2026-05-19*

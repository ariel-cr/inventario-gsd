# Phase 1: Catalogo Base - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-19
**Phase:** 1-Catalogo Base
**Areas discussed:** Tipo de app / stack, Persistencia de datos, Estructura de la interfaz, Modelo inicial del producto

---

## Tipo de app / stack

| Option | Description | Selected |
|--------|-------------|----------|
| Web con framework | Base web con framework moderno | ✓ |
| React + Vite | Framework web simple sugerido inicialmente | |
| Next.js | Opcion inicialmente propuesta dentro de la rama de framework | |
| Monorepo | Frontend y backend en un mismo repositorio | ✓ |
| Repos separados | Frontend y backend separados | |

**User's choice:** Stack final con Next.js para frontend, NestJS para backend, MongoDB como base de datos y estructura monorepo.
**Notes:** El usuario corrigio la exploracion inicial basada en React + Vite y cerro una decision final mas concreta: Next.js + NestJS + MongoDB en un solo repositorio.

---

## Persistencia de datos

| Option | Description | Selected |
|--------|-------------|----------|
| Productos reales en MongoDB desde el inicio | Persistencia real desde fase 1 | |
| Semillas iniciales + CRUD real | Base real con datos demo precargados | ✓ |
| Seed automatica al iniciar backend | Carga semillas si la base esta vacia | ✓ |
| Script manual de seed | Requiere ejecucion aparte | |
| API REST simple | Integracion clara entre frontend y backend | ✓ |
| Carga directa desde backend al abrir vista | Catalogo consulta productos al entrar | ✓ |
| Recargar lista tras cada accion | Reconsulta backend luego de mutaciones | ✓ |
| Actualizar lista sin recarga completa | Estado mas complejo en frontend | |

**User's choice:** CRUD real de productos con MongoDB, semillas automaticas si la base esta vacia, integracion por API REST y recarga completa de la lista despues de cada operacion.
**Notes:** El usuario priorizo que la demo se sienta real aunque siga siendo una tarea academica.

---

## Estructura de la interfaz

| Option | Description | Selected |
|--------|-------------|----------|
| Vista tipo panel | Layout administrativo base | ✓ |
| Sidebar fijo + panel principal | Estructura clara de sistema | ✓ |
| Secciones separadas dentro del panel | Registro y listado organizados por vistas/secciones | ✓ |
| Sidebar con Productos y Nuevo producto | Navegacion inicial explicita | ✓ |
| Tabla con panel de detalle | Vista principal del catalogo | ✓ |
| Click en fila abre detalle al lado | Interaccion principal de la tabla | ✓ |
| Acciones visibles: editar, inactivar/reactivar y filtrar | Acciones base del listado | ✓ |

**User's choice:** Interfaz administrativa con sidebar fijo, secciones `Productos` y `Nuevo producto`, tabla de productos con panel de detalle lateral y acciones visibles de gestion.
**Notes:** El usuario quiso que la app se vea mas como sistema administrativo que como una sola pantalla simple.

---

## Modelo inicial del producto

| Option | Description | Selected |
|--------|-------------|----------|
| Modelo intermedio | nombre, descripcion, categoria, precio, stock inicial, stock minimo | ✓ |
| Categoria como texto libre | Entrada libre al crear producto | ✓ |
| Validaciones estrictas | precio > 0, stocks no negativos, stock minimo <= stock inicial | ✓ |
| Crear, listar, editar y eliminar | CRUD ampliado de productos | ✓ |
| Borrado logico | Producto pasa a inactivo | ✓ |
| Filtro activos / inactivos / todos | Control de visibilidad | ✓ |
| Ver y reactivar inactivos | Sin edicion mientras esten inactivos | ✓ |

**User's choice:** Modelo de producto intermedio con validaciones estrictas, borrado logico, filtros por estado y reactivacion de productos inactivos.
**Notes:** El usuario pidio seguir profundizando especificamente en el comportamiento del producto antes de cerrar el contexto.

---

## the agent's Discretion

- Definir la estructura exacta del monorepo.
- Elegir herramientas concretas dentro del stack decidido.
- Resolver detalles internos de implementacion de seed, CRUD y comunicacion REST.

## Deferred Ideas

- Movimientos de inventario para fase 2.
- Ventas e historial para fase 3.
- Alertas de stock bajo para fase 4.
- Proveedores, reportes, sucursales, codigos de barras, roles, compras y facturacion fuera de alcance.

# Walking Skeleton — Inventario Simple

**Phase:** 1
**Generated:** 2026-05-19

## Capability Proven End-to-End

Un usuario puede abrir la aplicacion, navegar entre `Productos` y `Nuevo producto`, crear un producto real y ver el catalogo cargado desde MongoDB a traves de Next.js + NestJS.

## Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Next.js en `apps/web` + NestJS en `apps/api` | Respeta las decisiones bloqueadas del contexto y separa claramente UI y API dentro de un monorepo |
| Data layer | MongoDB con Mongoose | Encaja con NestJS, permite seed simple y CRUD real sin complejidad innecesaria |
| Auth | Sin autenticacion en fase 1 | El proyecto es de un solo usuario y el login esta fuera del alcance |
| Deployment target | Ejecucion local full-stack documentada | Suficiente para la fase inicial y coherente con una tarea academica |
| Directory layout | Monorepo con `apps/web` y `apps/api`, mas configuracion compartida en la raiz | Mantiene el proyecto entendible y deja base para fases posteriores |

## Stack Touched in Phase 1

- [x] Project scaffold (framework, build, lint, test runner)
- [x] Routing — al menos una ruta real en frontend y endpoints REST en backend
- [x] Database — al menos un read y un write reales sobre productos
- [x] UI — formulario real y vista de catalogo conectados a la API
- [x] Deployment — comando local full-stack documentado y base de entorno local con MongoDB

## Out of Scope (Deferred to Later Slices)

- Entradas y salidas de inventario
- Ventas e historial
- Alertas de stock bajo
- Reportes
- Proveedores, compras y facturacion
- Roles, sucursales y codigos de barras

## Subsequent Slice Plan

Each later phase adds one vertical slice on top of this skeleton without altering its architectural decisions:

- Phase 2: registrar movimientos de inventario y actualizar stock
- Phase 3: registrar ventas y conservar historial
- Phase 4: mostrar alertas de stock bajo y pulir la experiencia final

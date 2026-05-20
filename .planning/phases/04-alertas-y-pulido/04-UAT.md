---
status: complete
phase: 04-alertas-y-pulido
scope: milestone-v1.0-end-to-end
source: [01-01-SUMMARY.md, 01-02-SUMMARY.md, 02-01-SUMMARY.md, 02-02-SUMMARY.md, 03-01-SUMMARY.md, 03-02-SUMMARY.md, 04-01-SUMMARY.md, 04-02-SUMMARY.md]
method: automated — NestJS API exercised directly (41 checks) + Playwright/Chromium driving the real UI (browser, screenshots, interactions)
started: 2026-05-20T13:05:00Z
updated: 2026-05-20T14:45:00Z
---

## Current Test

[testing complete]

## Tests

### 1. Cold Start Smoke Test
expected: Fresh stack start — .env created, MongoDB up, API on :3001 boots clean, seed loads demo products into empty DB, web on :3000 serves http://localhost:3000/productos with live data.
result: issue
reported: "API + MongoDB + seed arrancan perfecto (2 productos demo cargados). El frontend NO arranca con el comando documentado `npm run dev:web` en Windows: el script usa sintaxis bash `${WEB_PORT:-3000}` que cmd.exe no expande. Se levantó con un workaround (invocar next directamente)."
severity: major

### 2. Open Catalog Without Login
expected: Navigating to http://localhost:3000 lands directly in the app (no login/sign-up screen). The catalog is reachable at /productos showing products in a clear table with name, stock, price.
result: pass

### 3. Register a New Product
expected: From "Nuevo producto", filling nombre, descripcion, categoria, precio, stock inicial and stock minimo and clicking "Guardar producto" saves the product, returns to the catalog, and the new product appears in the list.
result: pass
notes: El formulario guarda el producto, lo limpia y muestra "Producto creado correctamente." No redirige al catálogo (comportamiento intencional del componente — muestra feedback inline). El producto aparece en el catálogo al navegar a Productos.

### 4. Product Form Validation
expected: Submitting the product form with invalid numbers (e.g. negative price or negative stock) shows inline error messages and does NOT save the product.
result: pass
notes: API rechaza price<=0, stock negativo, nombre vacío y minimumStock>initialStock con 400. La UI muestra los errores inline en el formulario.

### 5. Filter Products and View Detail Panel
expected: The active/inactive/all filter changes which products the table shows. Clicking a product opens a side detail panel with its data and a visible estado (active/inactive) badge.
result: pass
notes: Filtros Activos/Inactivos/Todos verificados (10 activos + 2 inactivos = 12 todos). Panel de detalle se actualiza al producto clicado, con badge de estado.

### 6. Edit a Product
expected: Editing an active product (e.g. change price or description) and saving updates the catalog with the new values. Inactive products cannot be edited.
result: pass

### 7. Inactivate and Reactivate a Product
expected: Inactivating a product asks for confirmation, then the product shows as inactive (logical delete — still in the system, not erased). It can then be reactivated back to active.
result: pass
notes: Borrado lógico confirmado — el producto inactivado sigue en ?status=all y desaparece de ?status=active; reactivable.

### 8. Register an Inventory Entrada
expected: In Movimientos, selecting a product, choosing Entrada and a quantity registers the movement and increases that product's current stock by the quantity.
result: pass

### 9. Register an Inventory Salida
expected: In Movimientos, choosing Salida and a valid quantity registers the movement and decreases the product's current stock by the quantity.
result: pass

### 10. Block Negative Stock on Salida
expected: Attempting a Salida larger than the product's current stock is blocked with an inline error; the stock is NOT changed and never goes negative.
result: pass

### 11. Recent Movements List
expected: The Movimientos view shows a recent-activity list with date, type (Entrada/Salida), product and quantity, ordered most-recent first.
result: pass

### 12. Register a Sale with Stock Discount
expected: In Ventas, selecting a product and quantity shows current stock, unit price and calculated total before saving. Saving registers the sale and discounts the sold quantity from stock.
result: pass
notes: Precio unitario congelado verificado — cambiar el precio del producto después de la venta NO altera el unitPrice/total histórico.

### 13. Block Sale Exceeding Stock
expected: Attempting a sale with quantity greater than available stock is blocked with an inline error and the sale is not recorded.
result: pass
notes: También verificado: no se puede vender un producto inactivo (rechazado con 4xx).

### 14. Sales History
expected: The Ventas view shows a sales history with date, product, quantity, unit price and total for each recorded sale, most-recent first.
result: pass

### 15. Low-Stock Alerts in Catalog and Detail
expected: Products at or below their stock minimo show a visible "Stock bajo" badge, and products at zero show "Agotado", in the product table. Selecting such a product shows an "Atencion de inventario" warning in the detail panel.
result: pass
notes: Badges "Stock bajo" / "Agotado" renderizados con énfasis de fila; panel de detalle muestra el bloque "Atencion de inventario".

### 16. Inline Stock Alerts in Movimientos and Ventas Forms
expected: When a low-stock or out-of-stock product is selected in the Movimientos or Ventas form, a "Stock bajo" / "Agotado" alert appears next to the current-stock summary (without artificially blocking the form).
result: pass
notes: Alerta inline confirmada en ambos formularios para productos en alerta; un producto con stock sano no dispara alerta.

### 17. Responsive Layout Polish
expected: Resizing the browser to a narrow width keeps all three main views (Productos, Movimientos, Ventas) readable — panels and cards stack cleanly, alerts and badges stay visible, and the sidebar/navigation stays intact.
result: issue
reported: "A >=600px de ancho el layout es correcto (sin desbordamiento en 1366/1024/820/600px). Por debajo de ~600px (móvil, probado a 390px) hay desbordamiento horizontal de ~200px: la sidebar de ancho fijo no cede espacio y se cortan columnas de la tabla y texto. La navegación sigue accesible."
severity: minor

## Summary

total: 17
passed: 15
issues: 2
pending: 0
skipped: 0
blocked: 0

## Gaps

- truth: "El frontend arranca con el comando documentado (npm run dev:web)"
  status: failed
  reason: "User reported: el script 'dev' (y 'start') de apps/web usa sintaxis de shell bash '${WEB_PORT:-3000}' que cmd.exe de Windows no expande; next dev recibe el literal como puerto y falla con exit 1."
  severity: major
  test: 1
  root_cause: "apps/web/package.json — los scripts 'dev' y 'start' usan expansión de variable POSIX no portable a Windows/cmd.exe."
  artifacts:
    - path: "apps/web/package.json"
      issue: "dev: 'next dev -p ${WEB_PORT:-3000}' y start: 'next start -p ${WEB_PORT:-3000}' — sintaxis bash, falla en cmd.exe."
  missing:
    - "Hacer los scripts portables: usar cross-env, o un puerto fijo ('next dev -p 3000'), o leer el puerto via process.env en next.config en lugar de expansión de shell."
  debug_session: ""

- truth: "Las vistas principales se mantienen legibles en anchos reducidos (móvil)"
  status: failed
  reason: "User reported: por debajo de ~600px hay desbordamiento horizontal (~200px a 390px); la sidebar de ancho fijo no cede espacio. A >=600px el layout es correcto."
  severity: minor
  test: 17
  root_cause: "El shell (apps/web/src/app/layout.tsx + apps/web/src/components/app-sidebar.tsx) usa estilos inline — que no admiten media queries — con una sidebar de width fijo 260px y sin breakpoint para apilar/colapsar en viewports estrechos. Coincide con la decisión de Phase 4 de 'no alterar la sidebar'."
  artifacts:
    - path: "apps/web/src/components/app-sidebar.tsx"
      issue: "<aside> con width:'260px' fijo, sin comportamiento responsive."
    - path: "apps/web/src/app/layout.tsx"
      issue: "Shell flex-row con estilos inline; sin media query para reflujo en móvil."
  missing:
    - "Dar comportamiento responsive a la sidebar (apilar arriba o colapsar) bajo ~600-768px — requiere CSS con media queries en lugar de estilos inline — o documentar explícitamente que el alcance soportado es solo desktop."
  debug_session: ""

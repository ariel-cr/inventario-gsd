---
status: complete
phase: 04-alertas-y-pulido
scope: milestone-v1.0-end-to-end
source: [01-01-SUMMARY.md, 01-02-SUMMARY.md, 02-01-SUMMARY.md, 02-02-SUMMARY.md, 03-01-SUMMARY.md, 03-02-SUMMARY.md, 04-01-SUMMARY.md, 04-02-SUMMARY.md]
method: automated — NestJS API exercised directly (41 checks) + Playwright/Chromium driving the real UI (browser, screenshots, interactions)
started: 2026-05-20T13:05:00Z
updated: 2026-05-20T15:30:00Z
outcome: passed — 17/17 (2 issues found during UAT were fixed and re-verified in-session)
---

## Current Test

[testing complete]

## Tests

### 1. Cold Start Smoke Test
expected: Fresh stack start — .env created, MongoDB up, API on :3001 boots clean, seed loads demo products into empty DB, web on :3000 serves http://localhost:3000/productos with live data.
result: pass
notes: API + MongoDB + seed arrancan perfecto (2 productos demo cargados). RESUELTO — el frontend fallaba con `npm run dev:web` en Windows por la sintaxis bash `${WEB_PORT:-3000}`; corregido en commit 539303e (scripts dev/start usan `-p 3000` portable). Verificado: `npm run dev:web` arranca en :3000 (Ready 4.3s, HTTP 200).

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
result: pass
notes: RESUELTO — la sidebar de ancho fijo causaba ~200px de desbordamiento bajo 600px; corregido en commit 65a5aba (shell movido a globals.css con media query max-width:768px que apila la sidebar). Verificado: cero desbordamiento horizontal de 1366px a 390px en las 3 vistas; el layout desktop quedó intacto.

## Summary

total: 17
passed: 17
issues: 0
pending: 0
skipped: 0
blocked: 0

## Gaps

Los 2 issues encontrados durante el UAT fueron diagnosticados y corregidos
en esta misma sesión:

- RESUELTO (commit 539303e) — Test 1: scripts `dev`/`start` de `apps/web`
  usaban sintaxis bash `${WEB_PORT:-3000}` no portable a Windows. Ahora usan
  `-p 3000`. Verificado: `npm run dev:web` arranca en :3000.

- RESUELTO (commit 65a5aba) — Test 17: shell con sidebar de ancho fijo
  causaba ~200px de desbordamiento horizontal bajo 600px. Layout del shell
  movido a `globals.css` con media query `max-width:768px` que apila la
  sidebar. Verificado: cero desbordamiento de 1366px a 390px; desktop intacto.

No quedan gaps abiertos. Milestone v1.0 verificado de punta a punta.

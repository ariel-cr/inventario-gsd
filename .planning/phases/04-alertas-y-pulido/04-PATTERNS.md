# Phase 04: Alertas y Pulido - Pattern Map

**Mapped:** 2026-05-20
**Files analyzed:** 8
**Analogs found:** 8 / 8

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `apps/web/src/app/productos/page.tsx` | route | request-response | `apps/web/src/app/productos/page.tsx` | exact |
| `apps/web/src/lib/stock-alert.ts` | helper | derived-state | `apps/web/src/lib/api.ts` | role-match |
| `apps/web/src/components/product-table.tsx` | component | CRUD | `apps/web/src/components/product-table.tsx` | exact |
| `apps/web/src/components/product-detail-panel.tsx` | component | CRUD | `apps/web/src/components/product-detail-panel.tsx` | exact |
| `apps/web/src/app/movimientos/page.tsx` | route | request-response | `apps/web/src/app/movimientos/page.tsx` | exact |
| `apps/web/src/components/movement-form.tsx` | component | request-response | `apps/web/src/components/movement-form.tsx` | exact |
| `apps/web/src/app/ventas/page.tsx` | route | request-response | `apps/web/src/app/ventas/page.tsx` | exact |
| `apps/web/src/components/sale-form.tsx` | component | request-response | `apps/web/src/components/sale-form.tsx` | exact |
| `apps/web/src/app/layout.tsx` | shell | request-response | `apps/web/src/app/layout.tsx` | exact |

## Pattern Assignments

### `apps/web/src/app/productos/page.tsx` (route, request-response)

**Analog:** `apps/web/src/app/productos/page.tsx`

**Imports + state pattern** ([apps/web/src/app/productos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/productos/page.tsx:3), lines 3-14, 20-26):
```tsx
import { useCallback, useEffect, useState } from "react";
import { ProductDetailPanel } from "@/components/product-detail-panel";
import { ProductForm } from "@/components/product-form";
import { ProductStatusFilter } from "@/components/product-status-filter";
import { ProductTable } from "@/components/product-table";
import {
  listProducts,
  Product,
  ProductStatus,
  ProductStatusFilter as StatusFilter,
  updateProductStatus,
} from "@/lib/api";

const [products, setProducts] = useState<Product[]>([]);
const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
const [statusFilter, setStatusFilter] = useState<StatusFilter>("active");
const [loading, setLoading] = useState(true);
const [busy, setBusy] = useState(false);
const [error, setError] = useState<string | null>(null);
```

**Backend-refresh pattern** ([apps/web/src/app/productos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/productos/page.tsx:28), lines 28-52):
```tsx
const loadProducts = useCallback(async (nextFilter: StatusFilter) => {
  setLoading(true);
  setError(null);

  try {
    const nextProducts = await listProducts(nextFilter);
    setProducts(nextProducts);
    setSelectedProductId((current) => {
      if (!current) {
        return nextProducts[0]?._id ?? null;
      }

      return nextProducts.some((product) => product._id === current)
        ? current
        : (nextProducts[0]?._id ?? null);
    });
  } catch {
    setError("No se pudo cargar el catalogo. Intenta nuevamente o verifica que el backend este activo.");
  } finally {
    setLoading(false);
  }
}, []);
```

**Mutation then reload pattern** ([apps/web/src/app/productos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/productos/page.tsx:61), lines 61-93):
```tsx
async function handleToggleStatus(product: Product) {
  if (product.status === "active" && !window.confirm(destructiveConfirmation)) {
    return;
  }

  setBusy(true);

  try {
    const nextStatus: ProductStatus =
      product.status === "active" ? "inactive" : "active";
    await updateProductStatus(product._id, nextStatus);
    setEditingProduct(null);
    await loadProducts(statusFilter);
  } catch (toggleError) {
    setError(
      toggleError instanceof Error
        ? toggleError.message
        : "No se pudo actualizar el estado del producto.",
    );
  } finally {
    setBusy(false);
  }
}
```

**Layout + loading/empty branch pattern** ([apps/web/src/app/productos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/productos/page.tsx:96), lines 96-163):
```tsx
<section style={{ display: "grid", gap: "24px" }}>
  <header>
    <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Productos</p>
    <h1 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontSize: "32px" }}>
      Catalogo actual
    </h1>
  </header>

  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) 320px", gap: "24px" }}>
    <div style={{ backgroundColor: "#FFFFFF", borderRadius: "14px", padding: "24px", boxShadow: "0 18px 32px rgba(35, 50, 65, 0.08)", display: "grid", gap: "20px" }}>
      <ProductStatusFilter value={statusFilter} onChange={setStatusFilter} />
      {error ? <p style={{ margin: 0, color: "#B9382F", fontWeight: 700 }}>{error}</p> : null}
      {loading ? <p style={{ margin: 0, color: "#314354" }}>Cargando catalogo...</p> : ...}
    </div>

    <ProductDetailPanel product={selectedProduct} ... />
  </div>
</section>
```

### `apps/web/src/components/product-table.tsx` (component, CRUD)

**Analog:** `apps/web/src/components/product-table.tsx`

**Table header + scan-friendly stock columns** ([apps/web/src/components/product-table.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/product-table.tsx:27), lines 27-38):
```tsx
<div style={{ overflowX: "auto" }}>
  <table style={{ width: "100%", borderCollapse: "collapse" }}>
    <thead>
      <tr style={{ textAlign: "left", borderBottom: "1px solid #C8D3DE" }}>
        {["Nombre", "Categoria", "Precio", "Stock inicial", "Stock actual", "Stock minimo", "Estado", "Acciones"].map(
          (column) => (
            <th key={column} style={{ padding: "0 12px 12px 0", color: "#4E6172" }}>
              {column}
            </th>
          ),
        )}
      </tr>
    </thead>
```

**Selected-row treatment** ([apps/web/src/components/product-table.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/product-table.tsx:41), lines 41-53):
```tsx
{products.map((product) => {
  const isSelected = product._id === selectedProductId;

  return (
    <tr
      key={product._id}
      onClick={() => onSelect(product)}
      style={{
        borderBottom: "1px solid #E8EDF2",
        backgroundColor: isSelected ? "#F6E2D5" : "transparent",
        cursor: "pointer",
      }}
    >
```

**Stock cell emphasis + inline action buttons** ([apps/web/src/components/product-table.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/product-table.tsx:54), lines 54-109):
```tsx
<td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>{product.name}</td>
<td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>
  {product.currentStock}
</td>
<td style={{ padding: "14px 12px 14px 0" }}>{product.minimumStock}</td>
<td style={{ padding: "14px 0", minWidth: "210px" }}>
  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
    <button ... style={{ borderRadius: "10px", border: "1px solid #C26D3A", backgroundColor: "#FFFFFF", color: "#C26D3A", padding: "8px 12px", fontWeight: 700 }} />
    <button ... style={{ borderRadius: "10px", backgroundColor: product.status === "active" ? "#F3D8D5" : "#233241", color: product.status === "active" ? "#B9382F" : "#FFF8F2", padding: "8px 12px", fontWeight: 700 }} />
  </div>
</td>
```

**Badge analog for stock severity** ([apps/web/src/components/recent-movements-list.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/recent-movements-list.tsx:83), lines 83-95):
```tsx
<span
  style={{
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: "14px",
    fontWeight: 700,
    backgroundColor: movement.type === "salida" ? "#F3D8D5" : "#E9F1F9",
    color: movement.type === "salida" ? "#B9382F" : "#2A5C8A",
  }}
>
  {movement.type === "entrada" ? "Entrada" : "Salida"}
</span>
```

### `apps/web/src/components/product-detail-panel.tsx` (component, CRUD)

**Analog:** `apps/web/src/components/product-detail-panel.tsx`

**Panel shell pattern** ([apps/web/src/components/product-detail-panel.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/product-detail-panel.tsx:23), lines 23-32):
```tsx
<aside
  style={{
    backgroundColor: "#D9E2EC",
    borderRadius: "14px",
    padding: "24px",
    minHeight: "100%",
    display: "grid",
    gap: "16px",
    alignContent: "start",
  }}
>
```

**Header + status badge pattern** ([apps/web/src/components/product-detail-panel.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/product-detail-panel.tsx:36), lines 36-63):
```tsx
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
  <div>
    <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Detalle</p>
    <h2 style={{ margin: "8px 0 0", fontSize: "24px", fontFamily: "var(--font-heading)" }}>
      {product.name}
    </h2>
  </div>

  <span
    style={{
      alignSelf: "start",
      borderRadius: "999px",
      padding: "6px 10px",
      fontWeight: 700,
      backgroundColor: product.status === "inactive" ? "#F3D8D5" : "#E6F2EA",
      color: product.status === "inactive" ? "#B9382F" : "#2E6A4F",
    }}
  >
    {product.status === "inactive" ? "Inactivo" : "Activo"}
  </span>
</div>
```

**Metadata grid pattern** ([apps/web/src/components/product-detail-panel.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/product-detail-panel.tsx:65), lines 65-88):
```tsx
<dl style={{ margin: 0, display: "grid", gap: "12px", color: "#233241" }}>
  {[
    ["Descripcion", product.description || "Sin descripcion"],
    ["Categoria", product.category],
    ["Precio", formatPrice(product.price)],
    ["Stock inicial", String(product.initialStock)],
    ["Stock actual", String(product.currentStock)],
    ["Stock minimo", String(product.minimumStock)],
  ].map(([label, value]) => (
    <div key={label} style={{ display: "grid", gap: "4px" }}>
      <dt style={{ fontSize: "14px", fontWeight: 700, color: "#4E6172" }}>{label}</dt>
      <dd style={{ margin: 0 }}>{value}</dd>
    </div>
  ))}
</dl>
```

**Empty-detail fallback** ([apps/web/src/components/product-detail-panel.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/product-detail-panel.tsx:129), lines 129-139):
```tsx
<>
  <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Detalle</p>
  <h2 style={{ margin: 0, fontSize: "24px", fontFamily: "var(--font-heading)" }}>
    Selecciona un producto
  </h2>
  <p style={{ margin: 0, color: "#314354" }}>
    Haz click en una fila de la tabla para revisar la informacion completa y gestionar su estado.
  </p>
</>
```

### `apps/web/src/app/movimientos/page.tsx` (route, request-response)

**Analog:** `apps/web/src/app/movimientos/page.tsx`

**Parallel fetch + page error pattern** ([apps/web/src/app/movimientos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/movimientos/page.tsx:14), lines 14-31):
```tsx
const loadData = useCallback(async () => {
  setLoading(true);
  setError(null);

  try {
    const [nextProducts, nextMovements] = await Promise.all([
      listActiveProducts(),
      listRecentMovements(),
    ]);
    setProducts(nextProducts);
    setMovements(nextMovements);
  } catch {
    setError(
      "No se pudieron cargar los productos activos o los movimientos. Intenta nuevamente o verifica que el backend este activo.",
    );
  } finally {
    setLoading(false);
  }
}, []);
```

**Two-column operations layout** ([apps/web/src/app/movimientos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/movimientos/page.tsx:38), lines 38-67):
```tsx
<section style={{ display: "grid", gap: "24px" }}>
  <header>
    <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Movimientos</p>
    <h1 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontSize: "32px" }}>
      Registrar entradas y salidas
    </h1>
  </header>

  {error ? <p style={{ margin: 0, color: "#B9382F", fontWeight: 700 }}>{error}</p> : null}

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "minmax(0, 1.5fr) minmax(280px, 1fr)",
      gap: "24px",
      alignItems: "start",
    }}
  >
    <MovementForm products={products} onSaved={loadData} />
    <RecentMovementsList movements={movements} loading={loading} />
  </div>
</section>
```

### `apps/web/src/components/movement-form.tsx` (component, request-response)

**Analog:** `apps/web/src/components/movement-form.tsx`

**Imports + local validation state** ([apps/web/src/components/movement-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/movement-form.tsx:3), lines 3-30):
```tsx
import { FormEvent, useEffect, useState } from "react";
import { createMovement, CreateMovementInput, Product } from "@/lib/api";

type MovementErrors = {
  productId?: string;
  quantity?: string;
};

const initialState: CreateMovementInput = {
  type: "entrada",
  productId: "",
  quantity: 1,
};

const [form, setForm] = useState<CreateMovementInput>(initialState);
const [submitting, setSubmitting] = useState(false);
const [message, setMessage] = useState<string | null>(null);
const [errors, setErrors] = useState<MovementErrors>({});
```

**Selected-product + business validation pattern** ([apps/web/src/components/movement-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/movement-form.tsx:41), lines 41-62):
```tsx
const selectedProduct =
  products.find((product) => product._id === form.productId) ?? null;

function validate() {
  const nextErrors: MovementErrors = {};

  if (!form.productId) {
    nextErrors.productId = "Selecciona un producto activo.";
  }

  if (!Number.isInteger(form.quantity) || form.quantity <= 0) {
    nextErrors.quantity = "La cantidad debe ser un numero entero mayor que 0.";
  } else if (
    form.type === "salida" &&
    selectedProduct &&
    form.quantity > selectedProduct.currentStock
  ) {
    nextErrors.quantity = "La salida no puede dejar el stock en negativo.";
  }

  return nextErrors;
}
```

**Submit + backend message routing** ([apps/web/src/components/movement-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/movement-form.tsx:64), lines 64-99):
```tsx
async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const nextErrors = validate();

  if (Object.keys(nextErrors).length > 0) {
    setErrors(nextErrors);
    setMessage(null);
    return;
  }

  setSubmitting(true);
  setErrors({});
  setMessage(null);

  try {
    await createMovement(form);
    setMessage("Movimiento registrado correctamente.");
    await onSaved();
    setForm((current) => ({ ...current, quantity: 1 }));
  } catch (error) {
    const nextMessage =
      error instanceof Error ? error.message : "No se pudo registrar el movimiento.";

    if (nextMessage.toLowerCase().includes("stock")) {
      setErrors({ quantity: nextMessage });
    } else {
      setMessage(nextMessage);
    }
  } finally {
    setSubmitting(false);
  }
}
```

**Stock summary card pattern** ([apps/web/src/components/movement-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/movement-form.tsx:237), lines 237-252):
```tsx
<div
  style={{
    borderRadius: "12px",
    padding: "16px",
    backgroundColor: form.type === "salida" ? "#F6E2D5" : "#E9F1F9",
    display: "grid",
    gap: "4px",
  }}
>
  <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>
    Stock actual
  </span>
  <strong style={{ fontSize: "28px", color: "#233241" }}>
    {selectedProduct?.currentStock ?? 0}
  </strong>
</div>
```

### `apps/web/src/app/ventas/page.tsx` (route, request-response)

**Analog:** `apps/web/src/app/ventas/page.tsx`

**Parallel fetch + slice pattern** ([apps/web/src/app/ventas/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/ventas/page.tsx:16), lines 16-33):
```tsx
const loadData = useCallback(async () => {
  setLoading(true);
  setError(null);

  try {
    const [nextProducts, nextSales] = await Promise.all([
      listActiveProducts(),
      listSales(),
    ]);
    setProducts(nextProducts);
    setSales(nextSales.slice(0, VISIBLE_SALES));
  } catch {
    setError(
      "No se pudieron cargar los productos activos o el historial de ventas. Intenta nuevamente o verifica que el backend este activo.",
    );
  } finally {
    setLoading(false);
  }
}, []);
```

**Responsive split layout pattern** ([apps/web/src/app/ventas/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/ventas/page.tsx:40), lines 40-69):
```tsx
<section style={{ display: "grid", gap: "24px" }}>
  <header>
    <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Ventas</p>
    <h1 style={{ margin: "8px 0 0", fontFamily: "var(--font-heading)", fontSize: "32px" }}>
      Registrar ventas e historial
    </h1>
  </header>

  {error ? <p style={{ margin: 0, color: "#B9382F", fontWeight: 700 }}>{error}</p> : null}

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "24px",
      alignItems: "start",
    }}
  >
    <SaleForm products={products} onSaved={loadData} />
    <SalesHistoryList sales={sales} loading={loading} />
  </div>
</section>
```

### `apps/web/src/components/sale-form.tsx` (component, request-response)

**Analog:** `apps/web/src/components/sale-form.tsx`

**Imports + derived metric pattern** ([apps/web/src/components/sale-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/sale-form.tsx:3), lines 3-49):
```tsx
import { FormEvent, useEffect, useMemo, useState } from "react";
import { createSale, CreateSaleInput, Product } from "@/lib/api";

const selectedProduct =
  products.find((product) => product._id === form.productId) ?? null;

const previewTotal = useMemo(() => {
  if (!selectedProduct || !Number.isFinite(form.quantity) || form.quantity <= 0) {
    return 0;
  }

  return Number((selectedProduct.price * form.quantity).toFixed(2));
}, [form.quantity, selectedProduct]);
```

**Validation + stock guard pattern** ([apps/web/src/components/sale-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/sale-form.tsx:51), lines 51-65):
```tsx
function validate() {
  const nextErrors: SaleErrors = {};

  if (!form.productId) {
    nextErrors.productId = "Selecciona un producto activo.";
  }

  if (!Number.isInteger(form.quantity) || form.quantity <= 0) {
    nextErrors.quantity = "La cantidad debe ser un numero entero mayor que 0.";
  } else if (selectedProduct && form.quantity > selectedProduct.currentStock) {
    nextErrors.quantity = "La venta no puede dejar el stock en negativo.";
  }

  return nextErrors;
}
```

**Submit + success/error feedback pattern** ([apps/web/src/components/sale-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/sale-form.tsx:67), lines 67-102):
```tsx
try {
  await createSale(form);
  setMessage("Venta registrada correctamente.");
  await onSaved();
  setForm((current) => ({ ...current, quantity: 1 }));
} catch (error) {
  const nextMessage =
    error instanceof Error ? error.message : "No se pudo registrar la venta.";

  if (nextMessage.toLowerCase().includes("stock")) {
    setErrors({ quantity: nextMessage });
  } else {
    setMessage(nextMessage);
  }
} finally {
  setSubmitting(false);
}
```

**Multi-card operational summary pattern** ([apps/web/src/components/sale-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/sale-form.tsx:214), lines 214-271):
```tsx
<div
  style={{
    display: "grid",
    gap: "12px",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  }}
>
  <div style={{ borderRadius: "12px", padding: "16px", backgroundColor: "#F6E2D5", display: "grid", gap: "4px" }}>
    <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>Stock actual</span>
    <strong style={{ fontSize: "28px", color: "#233241" }}>{selectedProduct?.currentStock ?? 0}</strong>
  </div>
  <div style={{ borderRadius: "12px", padding: "16px", backgroundColor: "#EEF3F8", display: "grid", gap: "4px" }}>
    <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>Precio unitario congelado</span>
    <strong style={{ fontSize: "28px", color: "#233241" }}>{formatPrice(selectedProduct?.price ?? 0)}</strong>
  </div>
  <div style={{ borderRadius: "12px", padding: "16px", backgroundColor: "#FFF4EA", border: "1px solid rgba(194, 109, 58, 0.24)", display: "grid", gap: "4px" }}>
    <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>Total calculado</span>
    <strong style={{ fontSize: "28px", color: "#C26D3A" }}>{formatPrice(previewTotal)}</strong>
  </div>
</div>
```

## Shared Patterns

### Product Data Contract
**Source:** [apps/web/src/lib/api.ts](/home/arcedeno/Ariel/inventario/apps/web/src/lib/api.ts:4)
**Apply to:** `productos/page.tsx`, `product-table.tsx`, `product-detail-panel.tsx`, `movement-form.tsx`, `sale-form.tsx`
```ts
export type Product = {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  initialStock: number;
  currentStock: number;
  minimumStock: number;
  status: ProductStatus;
};
```
Use `currentStock` and `minimumStock` directly in UI. No new alert DTO or API endpoint is needed.

### Derived Alert Helper Pattern
**Source:** [apps/web/src/lib/api.ts](/home/arcedeno/Ariel/inventario/apps/web/src/lib/api.ts:1)
**Apply to:** `apps/web/src/lib/stock-alert.ts`
```ts
export type Product = {
  currentStock: number;
  minimumStock: number;
  status: ProductStatus;
};
```
The new helper is a derived-state utility, not a new transport contract. Keep it as a small frontend-only module that consumes the existing `Product` shape, exports plain functions/constants, and does not introduce fetch logic, mutable state, or a second source of truth for inventory.

### Backend-Authoritative Refresh
**Source:** [apps/web/src/app/productos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/productos/page.tsx:28), [apps/web/src/app/movimientos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/movimientos/page.tsx:14), [apps/web/src/app/ventas/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/ventas/page.tsx:16)
**Apply to:** All route files and any form that mutates stock-related data
```tsx
setLoading(true);
setError(null);
try {
  const nextProducts = await listActiveProducts();
  ...
} catch {
  setError("...backend este activo.");
} finally {
  setLoading(false);
}
```
After create/edit/toggle/sale/movement mutations, reload from backend and re-derive alert state from fresh product data.

### Inline Validation + Backend Error Routing
**Source:** [apps/web/src/components/movement-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/movement-form.tsx:44), [apps/web/src/components/sale-form.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/sale-form.tsx:51)
**Apply to:** `movement-form.tsx`, `sale-form.tsx`
```tsx
if (!Number.isInteger(form.quantity) || form.quantity <= 0) {
  nextErrors.quantity = "La cantidad debe ser un numero entero mayor que 0.";
} else if (selectedProduct && form.quantity > selectedProduct.currentStock) {
  nextErrors.quantity = "La ... no puede dejar el stock en negativo.";
}
```
Keep alert messaging complementary to this validation. Do not add new blocking steps or modal flows.

### Badge Styling
**Source:** [apps/web/src/components/product-detail-panel.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/product-detail-panel.tsx:50), [apps/web/src/components/recent-movements-list.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/recent-movements-list.tsx:83)
**Apply to:** `product-table.tsx`, `product-detail-panel.tsx`, `movement-form.tsx`, `sale-form.tsx`
```tsx
<span
  style={{
    borderRadius: "999px",
    padding: "4px 10px",
    fontSize: "14px",
    fontWeight: 700,
    backgroundColor: "...",
    color: "...",
  }}
>
```
Use compact pill badges with explicit text. Severity must not depend on color alone.

### Loading / Empty / Error Copy
**Source:** [apps/web/src/app/productos/page.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/productos/page.tsx:133), [apps/web/src/components/recent-movements-list.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/recent-movements-list.tsx:49), [apps/web/src/components/sales-history-list.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/components/sales-history-list.tsx:53)
**Apply to:** All touched frontend files
```tsx
{error ? <p style={{ margin: 0, color: "#B9382F", fontWeight: 700 }}>{error}</p> : null}
{loading ? <p style={{ margin: 0, color: "#314354" }}>Cargando ...</p> : ...}
```
Preserve direct copy and lightweight states. Do not introduce new dashboards, overlays, or complex loaders.

### Root Shell / Main Padding
**Source:** [apps/web/src/app/layout.tsx](/home/arcedeno/Ariel/inventario/apps/web/src/app/layout.tsx:9)
**Apply to:** `layout.tsx`, `productos/page.tsx`, `movimientos/page.tsx`, `ventas/page.tsx`
```tsx
<div style={{ display: "flex", minHeight: "100vh" }}>
  <AppSidebar />
  <main style={{ flex: 1, padding: "32px" }}>{children}</main>
</div>
```
If `layout.tsx` is touched, keep the same shell ownership pattern: sidebar fixed as the navigation anchor, main content padded from the shell, and responsive adjustments limited to spacing/stacking rather than introducing new wrappers or navigation structures.

## No Analog Found

None. All scoped files already have close in-repo analogs, and alert severity can be layered on top of existing product/form/status patterns.

## Metadata

**Analog search scope:** `apps/web/src/app`, `apps/web/src/components`, `apps/web/src/lib`
**Files scanned:** 10
**Pattern extraction date:** 2026-05-20

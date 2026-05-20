"use client";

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

const destructiveConfirmation =
  "Inactivar producto: Este producto dejara de aparecer como activo, pero podras reactivarlo despues.";

export default function ProductosPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("active");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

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
      setError(
        "No se pudo cargar el catalogo. Intenta nuevamente o verifica que el backend este activo.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts(statusFilter);
  }, [loadProducts, statusFilter]);

  const selectedProduct =
    products.find((product) => product._id === selectedProductId) ?? null;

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

  async function handleSaved() {
    setBusy(true);

    try {
      setEditingProduct(null);
      await loadProducts(statusFilter);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section style={{ display: "grid", gap: "32px" }}>
      <header style={{ display: "grid", gap: "12px", maxWidth: "720px" }}>
        <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Productos</p>
        <h1
          style={{
            margin: "8px 0 0",
            fontFamily: "var(--font-heading)",
            fontSize: "32px",
          }}
        >
          Catalogo actual
        </h1>
        <p style={{ margin: 0, color: "#314354", lineHeight: 1.5 }}>
          Revisa existencias, detecta alertas de stock y ajusta el catalogo desde un
          mismo flujo de trabajo.
        </p>
      </header>

      {editingProduct ? (
        <ProductForm
          mode="edit"
          product={editingProduct}
          onSaved={handleSaved}
          onCancel={() => setEditingProduct(null)}
        />
      ) : null}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          alignItems: "start",
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "14px",
            padding: "24px",
            boxShadow: "0 18px 32px rgba(35, 50, 65, 0.08)",
            display: "grid",
            gap: "20px",
            flex: "2 1 640px",
            minWidth: 0,
          }}
        >
          <ProductStatusFilter value={statusFilter} onChange={setStatusFilter} />

          {error ? <p style={{ margin: 0, color: "#B9382F", fontWeight: 700 }}>{error}</p> : null}

          {loading ? (
            <p style={{ margin: 0, color: "#314354" }}>Cargando catalogo...</p>
          ) : products.length === 0 ? (
            <>
              <h2 style={{ marginTop: 0 }}>Aun no hay productos registrados</h2>
              <p style={{ margin: 0, color: "#314354", lineHeight: 1.5 }}>
                Crea tu primer producto desde la ficha superior para empezar a construir
                el catalogo.
              </p>
            </>
          ) : (
            <ProductTable
              products={products}
              selectedProductId={selectedProductId}
              onSelect={(product) => setSelectedProductId(product._id)}
              onEdit={(product) => setEditingProduct(product)}
              onToggleStatus={handleToggleStatus}
              busy={busy}
            />
          )}
        </div>

        <div style={{ flex: "1 1 320px", minWidth: "280px" }}>
          <ProductDetailPanel
            product={selectedProduct}
            onEdit={(product) => setEditingProduct(product)}
            onToggleStatus={handleToggleStatus}
            busy={busy}
          />
        </div>
      </div>
    </section>
  );
}

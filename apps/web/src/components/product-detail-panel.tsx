"use client";

import { Product } from "@/lib/api";
import { getProductStockAlert } from "@/lib/stock-alert";

type ProductDetailPanelProps = {
  product: Product | null;
  onEdit: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
  busy: boolean;
};

function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}

export function ProductDetailPanel({
  product,
  onEdit,
  onToggleStatus,
  busy,
}: ProductDetailPanelProps) {
  const stockAlert = product ? getProductStockAlert(product) : null;

  return (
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
      {product ? (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
            <div>
              <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Detalle</p>
              <h2
                style={{
                  margin: "8px 0 0",
                  fontSize: "24px",
                  fontFamily: "var(--font-heading)",
                }}
              >
                {product.name}
              </h2>
            </div>

            <span
              style={{
                alignSelf: "start",
                borderRadius: "999px",
                padding: "6px 10px",
                fontWeight: 700,
                backgroundColor:
                  product.status === "inactive" ? "#F3D8D5" : "#E6F2EA",
                color: product.status === "inactive" ? "#B9382F" : "#2E6A4F",
              }}
            >
              {product.status === "inactive" ? "Inactivo" : "Activo"}
            </span>
          </div>

          {stockAlert ? (
            <section
              style={{
                borderRadius: "12px",
                border: `1px solid ${
                  stockAlert.level === "out" ? "#E0A39D" : "#E8C48D"
                }`,
                backgroundColor:
                  stockAlert.level === "out" ? "#FDF0EE" : "#FBF1E4",
                padding: "16px",
                display: "grid",
                gap: "10px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <strong style={{ color: "#233241" }}>Atencion de inventario</strong>
                <span
                  style={{
                    borderRadius: "999px",
                    padding: "4px 10px",
                    fontSize: "14px",
                    fontWeight: 700,
                    backgroundColor:
                      stockAlert.level === "out" ? "#F3D8D5" : "#FBE7CC",
                    color: stockAlert.level === "out" ? "#B9382F" : "#8A5317",
                  }}
                >
                  {stockAlert.label}
                </span>
              </div>
              <p style={{ margin: 0, color: "#314354" }}>
                {stockAlert.detail} Stock actual: {product.currentStock} unidades.
              </p>
            </section>
          ) : null}

          <dl
            style={{
              margin: 0,
              display: "grid",
              gap: "12px",
              color: "#233241",
            }}
          >
            {[
              ["Descripcion", product.description || "Sin descripcion"],
              ["Categoria", product.category],
              ["Precio", formatPrice(product.price)],
              ["Stock inicial", String(product.initialStock)],
              ["Stock actual", String(product.currentStock)],
              ["Stock minimo", String(product.minimumStock)],
            ].map(([label, value]) => (
              <div key={label} style={{ display: "grid", gap: "4px" }}>
                <dt style={{ fontSize: "14px", fontWeight: 700, color: "#4E6172" }}>
                  {label}
                </dt>
                <dd style={{ margin: 0 }}>{value}</dd>
              </div>
            ))}
          </dl>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {product.status === "active" ? (
              <button
                type="button"
                onClick={() => onEdit(product)}
                disabled={busy}
                style={{
                  border: "none",
                  borderRadius: "12px",
                  backgroundColor: "#C26D3A",
                  color: "#FFF8F2",
                  padding: "12px 14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Editar
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => onToggleStatus(product)}
              disabled={busy}
              style={{
                border: "none",
                borderRadius: "12px",
                backgroundColor:
                  product.status === "active" ? "#B9382F" : "#233241",
                color: "#FFF8F2",
                padding: "12px 14px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {product.status === "active" ? "Inactivar" : "Reactivar"}
            </button>
          </div>
        </>
      ) : (
        <>
          <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Detalle</p>
          <h2 style={{ margin: 0, fontSize: "24px", fontFamily: "var(--font-heading)" }}>
            Selecciona un producto
          </h2>
          <p style={{ margin: 0, color: "#314354" }}>
            Haz click en una fila de la tabla para revisar la informacion completa y
            gestionar su estado.
          </p>
        </>
      )}
    </aside>
  );
}

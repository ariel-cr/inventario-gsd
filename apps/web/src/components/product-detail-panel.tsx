"use client";

import { Product } from "@/lib/api";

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

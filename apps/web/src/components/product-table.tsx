"use client";

import { Product } from "@/lib/api";
import { getProductStockAlert } from "@/lib/stock-alert";

type ProductTableProps = {
  products: Product[];
  selectedProductId: string | null;
  onSelect: (product: Product) => void;
  onEdit: (product: Product) => void;
  onToggleStatus: (product: Product) => void;
  busy: boolean;
};

function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}

export function ProductTable({
  products,
  selectedProductId,
  onSelect,
  onEdit,
  onToggleStatus,
  busy,
}: ProductTableProps) {
  return (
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
        <tbody>
          {products.map((product) => {
            const isSelected = product._id === selectedProductId;
            const stockAlert = getProductStockAlert(product);
            const isLowStock = stockAlert?.level === "low";
            const isOutOfStock = stockAlert?.level === "out";

            return (
              <tr
                key={product._id}
                onClick={() => onSelect(product)}
                style={{
                  borderBottom: "1px solid #E8EDF2",
                  backgroundColor: isSelected
                    ? "#F6E2D5"
                    : isOutOfStock
                      ? "#FDF0EE"
                      : isLowStock
                        ? "#FBF1E4"
                        : "transparent",
                  cursor: "pointer",
                }}
              >
                <td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>{product.name}</td>
                <td style={{ padding: "14px 12px 14px 0" }}>{product.category}</td>
                <td style={{ padding: "14px 12px 14px 0" }}>{formatPrice(product.price)}</td>
                <td style={{ padding: "14px 12px 14px 0" }}>{product.initialStock}</td>
                <td
                  style={{
                    padding: "14px 12px 14px 0",
                    fontWeight: 700,
                    color: isOutOfStock ? "#B9382F" : isLowStock ? "#C97A1A" : "#233241",
                  }}
                >
                  <div style={{ display: "grid", gap: "6px", justifyItems: "start" }}>
                    <span>{product.currentStock}</span>
                    {stockAlert ? (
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
                    ) : null}
                  </div>
                </td>
                <td style={{ padding: "14px 12px 14px 0" }}>{product.minimumStock}</td>
                <td style={{ padding: "14px 12px 14px 0" }}>
                  {product.status === "active" ? "Activo" : "Inactivo"}
                </td>
                <td style={{ padding: "14px 0", minWidth: "210px" }}>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {product.status === "active" ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={(event) => {
                          event.stopPropagation();
                          onEdit(product);
                        }}
                        style={{
                          borderRadius: "10px",
                          border: "1px solid #C26D3A",
                          backgroundColor: "#FFFFFF",
                          color: "#C26D3A",
                          padding: "8px 12px",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        Editar
                      </button>
                    ) : null}

                    <button
                      type="button"
                      disabled={busy}
                      onClick={(event) => {
                        event.stopPropagation();
                        onToggleStatus(product);
                      }}
                      style={{
                        borderRadius: "10px",
                        border: "1px solid transparent",
                        backgroundColor:
                          product.status === "active" ? "#F3D8D5" : "#233241",
                        color: product.status === "active" ? "#B9382F" : "#FFF8F2",
                        padding: "8px 12px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {product.status === "active" ? "Inactivar" : "Reactivar"}
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

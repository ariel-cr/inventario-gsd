"use client";

import { Sale } from "@/lib/api";

type SalesHistoryListProps = {
  sales: Sale[];
  loading: boolean;
};

function formatDate(date?: string) {
  if (!date) {
    return "Sin fecha";
  }

  return new Date(date).toLocaleString("es-EC", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}

export function SalesHistoryList({
  sales,
  loading,
}: SalesHistoryListProps) {
  return (
    <section
      style={{
        backgroundColor: "#D9E2EC",
        borderRadius: "14px",
        padding: "24px",
        display: "grid",
        gap: "16px",
        alignContent: "start",
      }}
    >
      <div>
        <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Historial</p>
        <h2
          style={{
            margin: "8px 0 0",
            fontSize: "24px",
            fontFamily: "var(--font-heading)",
          }}
        >
          Ventas registradas
        </h2>
      </div>

      {loading ? (
        <p style={{ margin: 0, color: "#314354" }}>Cargando ventas...</p>
      ) : sales.length === 0 ? (
        <>
          <h3 style={{ margin: 0 }}>Aun no hay ventas registradas</h3>
          <p style={{ margin: 0, color: "#314354" }}>
            Registra una venta desde este panel para ver el historial con fecha,
            producto y cantidad.
          </p>
        </>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {sales.map((sale) => (
            <article
              key={sale._id}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                padding: "16px",
                display: "grid",
                gap: "12px",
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
                <strong style={{ color: "#233241" }}>
                  {sale.product?.name ?? "Producto no disponible"}
                </strong>
                <span style={{ color: "#4E6172", fontSize: "14px" }}>
                  {formatDate(sale.createdAt)}
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "8px",
                  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                }}
              >
                <div style={{ display: "grid", gap: "4px" }}>
                  <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>
                    Cantidad
                  </span>
                  <span style={{ color: "#233241", fontWeight: 600 }}>{sale.quantity}</span>
                </div>

                <div style={{ display: "grid", gap: "4px" }}>
                  <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>
                    Precio unitario
                  </span>
                  <span style={{ color: "#233241", fontWeight: 600 }}>
                    {formatPrice(sale.unitPrice)}
                  </span>
                </div>

                <div style={{ display: "grid", gap: "4px" }}>
                  <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>
                    Total
                  </span>
                  <span style={{ color: "#C26D3A", fontWeight: 700 }}>
                    {formatPrice(sale.total)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

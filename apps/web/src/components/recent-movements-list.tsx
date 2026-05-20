"use client";

import { Movement } from "@/lib/api";

type RecentMovementsListProps = {
  movements: Movement[];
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

export function RecentMovementsList({
  movements,
  loading,
}: RecentMovementsListProps) {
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
        <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Actividad</p>
        <h2
          style={{
            margin: "8px 0 0",
            fontSize: "24px",
            fontFamily: "var(--font-heading)",
          }}
        >
          Movimientos recientes
        </h2>
      </div>

      {loading ? (
        <p style={{ margin: 0, color: "#314354" }}>Cargando movimientos...</p>
      ) : movements.length === 0 ? (
        <>
          <h3 style={{ margin: 0 }}>Aun no hay movimientos registrados</h3>
          <p style={{ margin: 0, color: "#314354" }}>
            Registra una entrada o salida desde este panel para ver la actividad
            reciente del inventario.
          </p>
        </>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {movements.map((movement) => (
            <article
              key={movement._id}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                padding: "16px",
                display: "grid",
                gap: "6px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                <strong style={{ color: "#233241" }}>
                  {movement.product?.name ?? "Producto eliminado"}
                </strong>
                <span
                  style={{
                    borderRadius: "999px",
                    padding: "4px 10px",
                    fontSize: "14px",
                    fontWeight: 700,
                    backgroundColor:
                      movement.type === "salida" ? "#F3D8D5" : "#E9F1F9",
                    color: movement.type === "salida" ? "#B9382F" : "#2A5C8A",
                  }}
                >
                  {movement.type === "entrada" ? "Entrada" : "Salida"}
                </span>
              </div>
              <span style={{ color: "#4E6172", fontSize: "14px" }}>
                {formatDate(movement.createdAt)}
              </span>
              <span style={{ color: "#233241", fontWeight: 600 }}>
                Cantidad: {movement.quantity}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

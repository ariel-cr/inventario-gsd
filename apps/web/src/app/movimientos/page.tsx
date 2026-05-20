"use client";

import { useCallback, useEffect, useState } from "react";
import { MovementForm } from "@/components/movement-form";
import { RecentMovementsList } from "@/components/recent-movements-list";
import { listActiveProducts, listRecentMovements, Movement, Product } from "@/lib/api";

export default function MovimientosPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    void loadData();
  }, [loadData]);

  return (
    <section style={{ display: "grid", gap: "32px" }}>
      <header style={{ display: "grid", gap: "12px", maxWidth: "720px" }}>
        <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Movimientos</p>
        <h1
          style={{
            margin: "8px 0 0",
            fontFamily: "var(--font-heading)",
            fontSize: "32px",
          }}
        >
          Registrar entradas y salidas
        </h1>
        <p style={{ margin: 0, color: "#314354", lineHeight: 1.5 }}>
          Usa esta vista para actualizar stock con contexto claro sobre la operacion y
          el historial reciente.
        </p>
      </header>

      {error ? (
        <p style={{ margin: 0, color: "#B9382F", fontWeight: 700 }}>{error}</p>
      ) : null}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          alignItems: "start",
        }}
      >
        <div style={{ flex: "1 1 360px", minWidth: 0 }}>
          <MovementForm products={products} onSaved={loadData} />
        </div>
        <div style={{ flex: "1 1 320px", minWidth: 0 }}>
          <RecentMovementsList movements={movements} loading={loading} />
        </div>
      </div>
    </section>
  );
}

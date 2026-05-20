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
    <section style={{ display: "grid", gap: "24px" }}>
      <header>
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
      </header>

      {error ? (
        <p style={{ margin: 0, color: "#B9382F", fontWeight: 700 }}>{error}</p>
      ) : null}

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
  );
}

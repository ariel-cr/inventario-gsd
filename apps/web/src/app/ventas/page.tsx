"use client";

import { useCallback, useEffect, useState } from "react";
import { SaleForm } from "@/components/sale-form";
import { SalesHistoryList } from "@/components/sales-history-list";
import { listActiveProducts, listSales, Product, Sale } from "@/lib/api";

const VISIBLE_SALES = 8;

export default function VentasPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    void loadData();
  }, [loadData]);

  return (
    <section style={{ display: "grid", gap: "32px" }}>
      <header style={{ display: "grid", gap: "12px", maxWidth: "720px" }}>
        <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Ventas</p>
        <h1
          style={{
            margin: "8px 0 0",
            fontFamily: "var(--font-heading)",
            fontSize: "32px",
          }}
        >
          Registrar ventas e historial
        </h1>
        <p style={{ margin: 0, color: "#314354", lineHeight: 1.5 }}>
          Registra ventas manuales con el stock actual visible y consulta el historial
          reciente sin salir de la misma pantalla.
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
        <div style={{ flex: "1 1 380px", minWidth: 0 }}>
          <SaleForm products={products} onSaved={loadData} />
        </div>
        <div style={{ flex: "1 1 320px", minWidth: 0 }}>
          <SalesHistoryList sales={sales} loading={loading} />
        </div>
      </div>
    </section>
  );
}

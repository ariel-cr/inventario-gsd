import { listProducts } from "@/lib/api";

export default async function ProductosPage() {
  const products = await listProducts().catch(() => []);

  return (
    <section style={{ display: "grid", gap: "24px" }}>
      <header>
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
      </header>

      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: "14px",
          padding: "24px",
          boxShadow: "0 18px 32px rgba(35, 50, 65, 0.08)",
        }}
      >
        {products.length === 0 ? (
          <>
            <h2 style={{ marginTop: 0 }}>Aun no hay productos registrados</h2>
            <p style={{ marginBottom: 0 }}>
              Crea tu primer producto desde la seccion Nuevo producto para empezar a
              construir el catalogo.
            </p>
          </>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #E6E2DA" }}>
                <th style={{ paddingBottom: "12px" }}>Nombre</th>
                <th style={{ paddingBottom: "12px" }}>Categoria</th>
                <th style={{ paddingBottom: "12px" }}>Precio</th>
                <th style={{ paddingBottom: "12px" }}>Stock inicial</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} style={{ borderBottom: "1px solid #F0ECE4" }}>
                  <td style={{ padding: "14px 0" }}>{product.name}</td>
                  <td style={{ padding: "14px 0" }}>{product.category}</td>
                  <td style={{ padding: "14px 0" }}>${product.price.toFixed(2)}</td>
                  <td style={{ padding: "14px 0" }}>{product.initialStock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

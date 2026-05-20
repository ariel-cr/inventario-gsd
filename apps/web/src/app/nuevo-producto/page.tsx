import { ProductForm } from "@/components/product-form";

export default function NuevoProductoPage() {
  return (
    <section style={{ maxWidth: "720px" }}>
      <ProductForm mode="create" />
    </section>
  );
}

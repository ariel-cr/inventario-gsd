"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { createSale, CreateSaleInput, Product } from "@/lib/api";
import { getProductStockAlert, stockAlertCopy } from "@/lib/stock-alert";

type SaleFormProps = {
  products: Product[];
  onSaved: () => Promise<void>;
};

type SaleErrors = {
  productId?: string;
  quantity?: string;
};

const initialState: CreateSaleInput = {
  productId: "",
  quantity: 1,
};

function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}

export function SaleForm({ products, onSaved }: SaleFormProps) {
  const [form, setForm] = useState<CreateSaleInput>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<SaleErrors>({});

  useEffect(() => {
    if (products.length > 0 && !form.productId) {
      setForm((current) => ({
        ...current,
        productId: products[0]._id,
      }));
    }
  }, [form.productId, products]);

  const selectedProduct =
    products.find((product) => product._id === form.productId) ?? null;
  const selectedStockAlert = selectedProduct
    ? getProductStockAlert(selectedProduct)
    : null;
  const selectedStockCopy = selectedStockAlert
    ? stockAlertCopy[selectedStockAlert.level]
    : null;

  const previewTotal = useMemo(() => {
    if (!selectedProduct || !Number.isFinite(form.quantity) || form.quantity <= 0) {
      return 0;
    }

    return Number((selectedProduct.price * form.quantity).toFixed(2));
  }, [form.quantity, selectedProduct]);

  function validate() {
    const nextErrors: SaleErrors = {};

    if (!form.productId) {
      nextErrors.productId = "Selecciona un producto activo.";
    }

    if (!Number.isInteger(form.quantity) || form.quantity <= 0) {
      nextErrors.quantity = "La cantidad debe ser un numero entero mayor que 0.";
    } else if (selectedProduct && form.quantity > selectedProduct.currentStock) {
      nextErrors.quantity = "La venta no puede dejar el stock en negativo.";
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setMessage(null);
      return;
    }

    setSubmitting(true);
    setErrors({});
    setMessage(null);

    try {
      await createSale(form);
      setMessage("Venta registrada correctamente.");
      await onSaved();
      setForm((current) => ({
        ...current,
        quantity: 1,
      }));
    } catch (error) {
      const nextMessage =
        error instanceof Error ? error.message : "No se pudo registrar la venta.";

      if (nextMessage.toLowerCase().includes("stock")) {
        setErrors({
          quantity: nextMessage,
        });
      } else {
        setMessage(nextMessage);
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (products.length === 0) {
    return (
      <section
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: "14px",
          padding: "24px",
          boxShadow: "0 18px 32px rgba(35, 50, 65, 0.08)",
        }}
      >
        <p style={{ margin: 0, color: "#B9382F", fontWeight: 700 }}>
          No hay productos activos para registrar ventas.
        </p>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "14px",
        padding: "24px",
        boxShadow: "0 18px 32px rgba(35, 50, 65, 0.08)",
        display: "grid",
        gap: "16px",
      }}
    >
      <div>
        <p style={{ margin: 0, color: "#4E6172", fontWeight: 700 }}>Operacion</p>
        <h2
          style={{
            margin: "8px 0 0",
            fontSize: "24px",
            fontFamily: "var(--font-heading)",
          }}
        >
          Registrar venta
        </h2>
      </div>

      <label style={{ display: "grid", gap: "8px", color: "#314354", fontWeight: 600 }}>
        <span>Producto activo</span>
        <select
          value={form.productId}
          onChange={(event) => {
            setForm((current) => ({
              ...current,
              productId: event.target.value,
            }));
            setErrors((current) => ({
              ...current,
              productId: undefined,
              quantity: undefined,
            }));
            setMessage(null);
          }}
          style={{
            border: "1px solid rgba(49, 67, 84, 0.2)",
            borderRadius: "10px",
            padding: "12px 14px",
            fontSize: "16px",
            minHeight: "44px",
          }}
        >
          {products.map((product) => (
            <option key={product._id} value={product._id}>
              {product.name}
            </option>
          ))}
        </select>
        {errors.productId ? (
          <span style={{ color: "#B9382F", fontSize: "14px", fontWeight: 700 }}>
            {errors.productId}
          </span>
        ) : null}
      </label>

      <label style={{ display: "grid", gap: "8px", color: "#314354", fontWeight: 600 }}>
        <span>Cantidad vendida</span>
        <input
          type="number"
          min={1}
          step={1}
          value={form.quantity}
          onChange={(event) => {
            setForm((current) => ({
              ...current,
              quantity: Number(event.target.value),
            }));
            setErrors((current) => ({ ...current, quantity: undefined }));
            setMessage(null);
          }}
          style={{
            border: "1px solid rgba(49, 67, 84, 0.2)",
            borderRadius: "10px",
            padding: "12px 14px",
            fontSize: "16px",
            minHeight: "44px",
          }}
        />
        {errors.quantity ? (
          <span style={{ color: "#B9382F", fontSize: "14px", fontWeight: 700 }}>
            {errors.quantity}
          </span>
        ) : null}
      </label>

      <div
        style={{
          display: "grid",
          gap: "12px",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        }}
      >
        <div
          style={{
            borderRadius: "12px",
            padding: "16px",
            backgroundColor: "#F6E2D5",
            display: "grid",
            gap: "12px",
          }}
        >
          <div style={{ display: "grid", gap: "4px" }}>
            <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>
              Stock actual
            </span>
            <strong style={{ fontSize: "28px", color: "#233241" }}>
              {selectedProduct?.currentStock ?? 0}
            </strong>
          </div>

          {selectedStockAlert && selectedStockCopy ? (
            <div
              style={{
                borderRadius: "12px",
                padding: "12px 14px",
                backgroundColor:
                  selectedStockAlert.level === "out" ? "#F8E2DF" : "#FFF4E4",
                border: `1px solid ${
                  selectedStockAlert.level === "out"
                    ? "rgba(185, 56, 47, 0.24)"
                    : "rgba(201, 122, 26, 0.24)"
                }`,
                display: "grid",
                gap: "6px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    borderRadius: "999px",
                    padding: "4px 10px",
                    fontSize: "14px",
                    fontWeight: 700,
                    backgroundColor:
                      selectedStockAlert.level === "out" ? "#F3D8D5" : "#F6E2D5",
                    color:
                      selectedStockAlert.level === "out" ? "#B9382F" : "#C97A1A",
                  }}
                >
                  {selectedStockCopy.label}
                </span>
                <span
                  style={{
                    color:
                      selectedStockAlert.level === "out" ? "#B9382F" : "#4E6172",
                    fontSize: "14px",
                    fontWeight: 700,
                  }}
                >
                  {selectedStockAlert.level === "out"
                    ? "No conviene registrar esta venta hasta reponer existencias."
                    : "Confirma la cantidad porque el producto ya esta en su minimo."}
                </span>
              </div>
              <p style={{ margin: 0, color: "#314354", lineHeight: 1.5 }}>
                {selectedStockCopy.detail}
              </p>
            </div>
          ) : null}
        </div>

        <div
          style={{
            borderRadius: "12px",
            padding: "16px",
            backgroundColor: "#EEF3F8",
            display: "grid",
            gap: "4px",
          }}
        >
          <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>
            Precio unitario congelado
          </span>
          <strong style={{ fontSize: "28px", color: "#233241" }}>
            {formatPrice(selectedProduct?.price ?? 0)}
          </strong>
        </div>

        <div
          style={{
            borderRadius: "12px",
            padding: "16px",
            backgroundColor: "#FFF4EA",
            border: "1px solid rgba(194, 109, 58, 0.24)",
            display: "grid",
            gap: "4px",
          }}
        >
          <span style={{ color: "#4E6172", fontSize: "14px", fontWeight: 700 }}>
            Total calculado
          </span>
          <strong style={{ fontSize: "28px", color: "#C26D3A" }}>
            {formatPrice(previewTotal)}
          </strong>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{
          border: "none",
          borderRadius: "12px",
          backgroundColor: "#C26D3A",
          color: "#FFF8F2",
          padding: "14px 16px",
          fontWeight: 700,
          fontSize: "16px",
          cursor: "pointer",
          minHeight: "44px",
        }}
      >
        {submitting ? "Registrando..." : "Registrar venta"}
      </button>

      {message ? (
        <p
          style={{
            margin: 0,
            color: message.includes("correctamente") ? "#2E6A4F" : "#B9382F",
            fontWeight: 700,
          }}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

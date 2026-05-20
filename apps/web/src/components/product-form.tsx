"use client";

import { FormEvent, useState } from "react";
import { createProduct, CreateProductInput } from "@/lib/api";

type ProductFormProps = {
  onCreated?: () => void;
};

const initialState: CreateProductInput = {
  name: "",
  description: "",
  category: "",
  price: 0,
  initialStock: 0,
  minimumStock: 0,
};

export function ProductForm({ onCreated }: ProductFormProps) {
  const [form, setForm] = useState<CreateProductInput>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);

    try {
      await createProduct(form);
      setForm(initialState);
      setMessage("Producto creado correctamente.");
      onCreated?.();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "No se pudo guardar el producto.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: "16px",
        padding: "32px",
        borderRadius: "14px",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 18px 32px rgba(35, 50, 65, 0.08)",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontFamily: "var(--font-heading)",
          fontSize: "28px",
          color: "#233241",
        }}
      >
        Nuevo producto
      </h1>

      {[
        { key: "name", label: "Nombre", type: "text" },
        { key: "description", label: "Descripcion", type: "text" },
        { key: "category", label: "Categoria", type: "text" },
        { key: "price", label: "Precio", type: "number" },
        { key: "initialStock", label: "Stock inicial", type: "number" },
        { key: "minimumStock", label: "Stock minimo", type: "number" },
      ].map((field) => (
        <label
          key={field.key}
          style={{ display: "grid", gap: "8px", fontWeight: 600, color: "#314354" }}
        >
          <span>{field.label}</span>
          <input
            required={field.key !== "description"}
            type={field.type}
            value={String(form[field.key as keyof CreateProductInput] ?? "")}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                [field.key]:
                  field.type === "number"
                    ? Number(event.target.value)
                    : event.target.value,
              }))
            }
            style={{
              border: "1px solid rgba(49, 67, 84, 0.2)",
              borderRadius: "10px",
              padding: "12px 14px",
              fontSize: "16px",
            }}
          />
        </label>
      ))}

      <button
        type="submit"
        disabled={submitting}
        style={{
          border: "none",
          borderRadius: "12px",
          backgroundColor: "#C26D3A",
          color: "#FFF8F2",
          padding: "14px 18px",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {submitting ? "Guardando..." : "Guardar producto"}
      </button>

      {message ? (
        <p style={{ margin: 0, color: "#314354", fontWeight: 600 }}>{message}</p>
      ) : null}
    </form>
  );
}

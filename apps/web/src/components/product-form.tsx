"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  createProduct,
  CreateProductInput,
  Product,
  updateProduct,
} from "@/lib/api";

type ProductFormProps = {
  mode?: "create" | "edit";
  product?: Product | null;
  onSaved?: () => void;
  onCancel?: () => void;
};

const initialState: CreateProductInput = {
  name: "",
  description: "",
  category: "",
  price: 0,
  initialStock: 0,
  minimumStock: 0,
};

type ValidationErrors = Partial<Record<keyof CreateProductInput, string>>;

function buildInitialState(product?: Product | null): CreateProductInput {
  if (!product) {
    return initialState;
  }

  return {
    name: product.name,
    description: product.description,
    category: product.category,
    price: product.price,
    initialStock: product.initialStock,
    minimumStock: product.minimumStock,
  };
}

function validateForm(form: CreateProductInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!form.name.trim()) {
    errors.name = "El nombre es obligatorio.";
  }

  if (!form.category.trim()) {
    errors.category = "La categoria es obligatoria.";
  }

  if (form.price <= 0) {
    errors.price = "El precio debe ser mayor que 0.";
  }

  if (form.initialStock < 0) {
    errors.initialStock = "El stock inicial no puede ser negativo.";
  }

  if (form.minimumStock < 0) {
    errors.minimumStock = "El stock minimo no puede ser negativo.";
  }

  if (form.minimumStock > form.initialStock) {
    errors.minimumStock = "El stock minimo no puede ser mayor que el stock inicial.";
  }

  return errors;
}

export function ProductForm({
  mode = "create",
  product,
  onSaved,
  onCancel,
}: ProductFormProps) {
  const [form, setForm] = useState<CreateProductInput>(buildInitialState(product));
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    setForm(buildInitialState(product));
    setErrors({});
    setMessage(null);
  }, [product]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateForm(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setMessage(null);
    setErrors({});

    try {
      if (mode === "edit" && product) {
        await updateProduct(product._id, form);
        setMessage("Producto actualizado correctamente.");
      } else {
        await createProduct(form);
        setForm(initialState);
        setMessage("Producto creado correctamente.");
      }

      onSaved?.();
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
        {mode === "edit" ? "Editar producto" : "Nuevo producto"}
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
            onChange={(event) => {
              const value =
                field.type === "number"
                  ? Number(event.target.value)
                  : event.target.value;

              setForm((current) => ({
                ...current,
                [field.key]: value,
              }));
              setErrors((current) => ({
                ...current,
                [field.key]: undefined,
              }));
            }}
            style={{
              border: "1px solid rgba(49, 67, 84, 0.2)",
              borderRadius: "10px",
              padding: "12px 14px",
              fontSize: "16px",
            }}
          />
          {errors[field.key as keyof CreateProductInput] ? (
            <span style={{ color: "#B9382F", fontSize: "14px", fontWeight: 700 }}>
              {errors[field.key as keyof CreateProductInput]}
            </span>
          ) : null}
        </label>
      ))}

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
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

        {mode === "edit" ? (
          <button
            type="button"
            onClick={onCancel}
            style={{
              border: "1px solid #A6B7C6",
              borderRadius: "12px",
              backgroundColor: "#FFFFFF",
              color: "#233241",
              padding: "14px 18px",
              fontSize: "16px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Cancelar
          </button>
        ) : null}
      </div>

      {message ? (
        <p style={{ margin: 0, color: "#314354", fontWeight: 600 }}>{message}</p>
      ) : null}
    </form>
  );
}

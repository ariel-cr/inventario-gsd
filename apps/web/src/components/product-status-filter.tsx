"use client";

import type { ProductStatusFilter } from "@/lib/api";

type ProductStatusFilterProps = {
  value: ProductStatusFilter;
  onChange: (value: ProductStatusFilter) => void;
};

const options: Array<{ value: ProductStatusFilter; label: string }> = [
  { value: "active", label: "Activos" },
  { value: "inactive", label: "Inactivos" },
  { value: "all", label: "Todos" },
];

export function ProductStatusFilter({
  value,
  onChange,
}: ProductStatusFilterProps) {
  return (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            style={{
              borderRadius: "10px",
              border: `1px solid ${isActive ? "#C26D3A" : "#A6B7C6"}`,
              backgroundColor: isActive ? "#F6E2D5" : "#FFFFFF",
              color: "#233241",
              fontWeight: 700,
              padding: "10px 14px",
              cursor: "pointer",
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

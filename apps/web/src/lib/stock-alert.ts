import type { Product } from "@/lib/api";

export type StockAlertLevel = "low" | "out";

type StockAlertCopyEntry = {
  label: string;
  detail: string;
};

export const stockAlertCopy: Record<StockAlertLevel, StockAlertCopyEntry> = {
  low: {
    label: "Stock bajo",
    detail: "Este producto llego a su minimo definido y necesita reposicion pronto.",
  },
  out: {
    label: "Agotado",
    detail:
      "Este producto ya no tiene unidades disponibles. Registra una entrada para volver a activarlo en operacion.",
  },
};

export function getProductStockAlert(product: Product) {
  if (product.currentStock === 0) {
    return {
      level: "out" as const,
      ...stockAlertCopy.out,
    };
  }

  if (product.currentStock <= product.minimumStock) {
    return {
      level: "low" as const,
      ...stockAlertCopy.low,
    };
  }

  return null;
}

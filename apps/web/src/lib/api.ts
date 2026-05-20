export type ProductStatus = "active" | "inactive";
export type ProductStatusFilter = ProductStatus | "all";

export type Product = {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  initialStock: number;
  currentStock: number;
  minimumStock: number;
  status: ProductStatus;
  createdAt?: string;
  updatedAt?: string;
};

export type CreateProductInput = {
  name: string;
  description: string;
  category: string;
  price: number;
  initialStock: number;
  minimumStock: number;
};

export type UpdateProductInput = Partial<CreateProductInput>;

export type MovementType = "entrada" | "salida";

export type Movement = {
  _id: string;
  type: MovementType;
  quantity: number;
  createdAt?: string;
  updatedAt?: string;
  product: {
    _id: string;
    name: string;
    currentStock: number;
    status: ProductStatus;
  } | null;
};

export type CreateMovementInput = {
  type: MovementType;
  productId: string;
  quantity: number;
};

export type Sale = {
  _id: string;
  quantity: number;
  unitPrice: number;
  total: number;
  createdAt?: string;
  updatedAt?: string;
  product: {
    _id: string;
    name: string;
  } | null;
};

export type CreateSaleInput = {
  productId: string;
  quantity: number;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:3001";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Request failed");
  }

  return response.json() as Promise<T>;
}

export async function listProducts(
  status: ProductStatusFilter = "active",
): Promise<Product[]> {
  return request<Product[]>(`/products?status=${status}`);
}

export async function createProduct(input: CreateProductInput): Promise<Product> {
  return request<Product>("/products", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateProduct(
  id: string,
  input: UpdateProductInput,
): Promise<Product> {
  return request<Product>(`/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function updateProductStatus(
  id: string,
  status: ProductStatus,
): Promise<Product> {
  return request<Product>(`/products/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function listActiveProducts(): Promise<Product[]> {
  return listProducts("active");
}

export async function createMovement(
  input: CreateMovementInput,
): Promise<Movement> {
  return request<Movement>("/movements", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function listRecentMovements(limit = 6): Promise<Movement[]> {
  return request<Movement[]>(`/movements/recent?limit=${limit}`);
}

export async function createSale(input: CreateSaleInput): Promise<Sale> {
  return request<Sale>("/sales", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function listSales(): Promise<Sale[]> {
  return request<Sale[]>("/sales");
}

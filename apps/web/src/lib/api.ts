export type ProductStatus = "active" | "inactive";

export type Product = {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  initialStock: number;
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

export async function listProducts(): Promise<Product[]> {
  return request<Product[]>("/products");
}

export async function createProduct(input: CreateProductInput): Promise<Product> {
  return request<Product>("/products", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

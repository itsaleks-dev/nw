import { createAsyncThunk } from "@reduxjs/toolkit";

import { productsApi } from "@/app/fakeApi/Products";
import { DEFAULT_USERS } from "@/app/fakeApi/Users/data/users.data";

import type { Product, ProductPreview } from "@/entities/products/model";
import type { PaginationQuery, PaginatedResponse } from "@/shared/ui/Pagination";

const ADMIN = DEFAULT_USERS.find((u) => u.id === "admin")!;

export type FetchProductsResponse = {
  full: Product[];
  page: PaginatedResponse<ProductPreview>;
};

export const fetchProducts = createAsyncThunk<
  FetchProductsResponse,
  { pagination?: PaginationQuery } | undefined
>("products/fetchList", async (args) => {
  const pagination = args?.pagination;

  const [full, page] = await Promise.all([
    productsApi.getAllProducts(),
    productsApi.getProducts(pagination),
  ]);

  return { full, page };
});

export const fetchProductById = createAsyncThunk<Product, string>(
  "products/fetchById",
  async (id) => {
    const product = await productsApi.getProductById(id);
    if (!product) throw new Error("Товар не знайдено");
    return product;
  }
);

export const searchProducts = createAsyncThunk<ProductPreview[], { query: string; limit?: number }>(
  "products/search",
  ({ query, limit }) => productsApi.searchProducts(query, limit)
);

export const createProductThunk = createAsyncThunk<Product, Omit<Product, "id">>(
  "products/create",
  (data) => productsApi.createProduct(data, ADMIN)
);

export const updateProductThunk = createAsyncThunk<
  Product,
  { id: string; patch: Partial<Omit<Product, "id">> }
>("products/update", ({ id, patch }) => productsApi.updateProduct(id, patch, ADMIN));

export const deleteProductThunk = createAsyncThunk<string, string>(
  "products/delete",
  async (id) => {
    const ok = await productsApi.deleteProduct(id, ADMIN);
    if (!ok) throw new Error("Товар не знайдено");
    return id;
  }
);

import "server-only";
import { randomUUID } from "crypto";
import {
  createClient as createAdminClient,
  createReadClient,
} from "./supabase/admin";
import {
  isSupabaseConfigured,
  isSupabaseAdminConfigured,
} from "./supabase/env";
import {
  seedCollections,
  seedProducts,
  seedReviews,
  seedSettings,
} from "./seed";
import { slugify } from "./utils";
import type {
  Collection,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  Review,
  SiteSettings,
} from "./types";

/**
 * Local in-memory fallback store. Used in development when Supabase env vars
 * are absent so the storefront + admin are fully functional. Data resets on
 * server restart. Configure Supabase for persistence.
 */
const local = {
  products: [...seedProducts] as Product[],
  orders: [] as Order[],
  settings: { ...seedSettings } as SiteSettings,
  collections: [...seedCollections] as Collection[],
  reviews: [...seedReviews] as Review[],
};

export const usingLocalData = !isSupabaseConfigured;

// ---------------------------------------------------------------- Products

export async function getProducts(opts?: {
  category?: string;
  featured?: boolean;
  bestSeller?: boolean;
}): Promise<Product[]> {
  if (isSupabaseConfigured) {
    const supabase = createReadClient();
    let query = supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (opts?.category) query = query.eq("category", opts.category);
    if (opts?.featured) query = query.eq("is_featured", true);
    if (opts?.bestSeller) query = query.eq("is_best_seller", true);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []) as Product[];
  }

  let items = [...local.products];
  if (opts?.category) items = items.filter((p) => p.category === opts.category);
  if (opts?.featured) items = items.filter((p) => p.is_featured);
  if (opts?.bestSeller) items = items.filter((p) => p.is_best_seller);
  return items;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseConfigured) {
    const supabase = createReadClient();
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    return (data as Product) ?? null;
  }
  return local.products.find((p) => p.slug === slug) ?? null;
}

export async function getProductById(id: string): Promise<Product | null> {
  if (isSupabaseConfigured) {
    const supabase = createReadClient();
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    return (data as Product) ?? null;
  }
  return local.products.find((p) => p.id === id) ?? null;
}

export type ProductInput = Partial<Omit<Product, "id" | "created_at" | "updated_at">>;

export async function createProduct(input: ProductInput): Promise<Product> {
  const slug = input.slug?.trim() || slugify(input.name ?? "product");
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("products")
      .insert({ ...input, slug })
      .select("*")
      .single();
    if (error) throw error;
    return data as Product;
  }
  const now = new Date().toISOString();
  const product: Product = {
    id: randomUUID(),
    name: input.name ?? "Untitled",
    slug,
    description: input.description ?? null,
    price: input.price ?? 0,
    compare_at_price: input.compare_at_price ?? null,
    category: input.category ?? "other",
    images: input.images ?? [],
    is_featured: input.is_featured ?? false,
    is_best_seller: input.is_best_seller ?? false,
    in_stock: input.in_stock ?? true,
    stock_count: input.stock_count ?? 0,
    tags: input.tags ?? [],
    created_at: now,
    updated_at: now,
  };
  local.products.unshift(product);
  return product;
}

export async function updateProduct(
  id: string,
  input: ProductInput
): Promise<Product | null> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("products")
      .update({ ...input, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw error;
    return data as Product;
  }
  const idx = local.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  local.products[idx] = {
    ...local.products[idx],
    ...input,
    updated_at: new Date().toISOString(),
  } as Product;
  return local.products[idx];
}

export async function deleteProduct(id: string): Promise<void> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  local.products = local.products.filter((p) => p.id !== id);
}

// ------------------------------------------------------------------ Orders

export async function getOrders(): Promise<Order[]> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Order[];
  }
  return [...local.orders];
}

export async function getOrderById(id: string): Promise<Order | null> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    return (data as Order) ?? null;
  }
  return local.orders.find((o) => o.id === id) ?? null;
}

export interface CreateOrderInput {
  customer_name: string;
  customer_email?: string | null;
  customer_phone: string;
  customer_address: string;
  city: string;
  items: OrderItem[];
  total: number;
  payment_method: "cod" | "bank_transfer";
  notes?: string | null;
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("orders")
      .insert({ ...input, status: "pending" })
      .select("*")
      .single();
    if (error) throw error;
    return data as Order;
  }
  const now = new Date().toISOString();
  const order: Order = {
    id: randomUUID(),
    customer_name: input.customer_name,
    customer_email: input.customer_email ?? null,
    customer_phone: input.customer_phone,
    customer_address: input.customer_address,
    city: input.city,
    items: input.items,
    total: input.total,
    status: "pending",
    payment_method: input.payment_method,
    notes: input.notes ?? null,
    created_at: now,
    updated_at: now,
  };
  local.orders.unshift(order);
  return order;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<Order | null> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("orders")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw error;
    return data as Order;
  }
  const idx = local.orders.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  local.orders[idx] = {
    ...local.orders[idx],
    status,
    updated_at: new Date().toISOString(),
  };
  return local.orders[idx];
}

// ---------------------------------------------------------------- Settings

export async function getSettings(): Promise<SiteSettings> {
  if (isSupabaseConfigured) {
    const supabase = createReadClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("key, value");
    if (error) throw error;
    const settings: SiteSettings = { ...seedSettings };
    for (const row of data ?? []) {
      settings[row.key as string] = (row.value as string) ?? "";
    }
    return settings;
  }
  return { ...local.settings };
}

export async function updateSettings(
  updates: SiteSettings
): Promise<SiteSettings> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const rows = Object.entries(updates).map(([key, value]) => ({
      key,
      value,
      updated_at: new Date().toISOString(),
    }));
    const { error } = await supabase
      .from("site_settings")
      .upsert(rows, { onConflict: "key" });
    if (error) throw error;
    return getSettings();
  }
  local.settings = { ...local.settings, ...updates };
  return { ...local.settings };
}

// ------------------------------------------------------------- Collections

export async function getCollections(opts?: {
  featured?: boolean;
}): Promise<Collection[]> {
  if (isSupabaseConfigured) {
    const supabase = createReadClient();
    let query = supabase
      .from("collections")
      .select("*")
      .order("created_at", { ascending: false });
    if (opts?.featured) query = query.eq("is_featured", true);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []) as Collection[];
  }
  let items = [...local.collections];
  if (opts?.featured) items = items.filter((c) => c.is_featured);
  return items;
}

export async function getCollectionBySlug(
  slug: string
): Promise<Collection | null> {
  if (isSupabaseConfigured) {
    const supabase = createReadClient();
    const { data } = await supabase
      .from("collections")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    return (data as Collection) ?? null;
  }
  return local.collections.find((c) => c.slug === slug) ?? null;
}

export async function getCollectionProducts(
  collection: Collection
): Promise<Product[]> {
  const all = await getProducts();
  const order = new Map(collection.product_ids.map((id, i) => [id, i]));
  return all
    .filter((p) => order.has(p.id))
    .sort((a, b) => (order.get(a.id)! - order.get(b.id)!));
}

export type CollectionInput = Partial<
  Omit<Collection, "id" | "created_at" | "updated_at">
>;

export async function createCollection(
  input: CollectionInput
): Promise<Collection> {
  const slug = input.slug?.trim() || slugify(input.name ?? "collection");
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("collections")
      .insert({ ...input, slug })
      .select("*")
      .single();
    if (error) throw error;
    return data as Collection;
  }
  const now2 = new Date().toISOString();
  const collection: Collection = {
    id: randomUUID(),
    name: input.name ?? "Untitled",
    slug,
    description: input.description ?? null,
    image: input.image ?? null,
    product_ids: input.product_ids ?? [],
    is_featured: input.is_featured ?? false,
    created_at: now2,
    updated_at: now2,
  };
  local.collections.unshift(collection);
  return collection;
}

export async function updateCollection(
  id: string,
  input: CollectionInput
): Promise<Collection | null> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("collections")
      .update({ ...input, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw error;
    return data as Collection;
  }
  const idx = local.collections.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  local.collections[idx] = {
    ...local.collections[idx],
    ...input,
    updated_at: new Date().toISOString(),
  } as Collection;
  return local.collections[idx];
}

export async function getCollectionById(
  id: string
): Promise<Collection | null> {
  if (isSupabaseConfigured) {
    const supabase = createReadClient();
    const { data } = await supabase
      .from("collections")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    return (data as Collection) ?? null;
  }
  return local.collections.find((c) => c.id === id) ?? null;
}

export async function deleteCollection(id: string): Promise<void> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { error } = await supabase.from("collections").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  local.collections = local.collections.filter((c) => c.id !== id);
}

// ----------------------------------------------------------------- Reviews

export async function getReviews(productId: string): Promise<Review[]> {
  if (isSupabaseConfigured) {
    const supabase = createReadClient();
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("product_id", productId)
      .eq("approved", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Review[];
  }
  return local.reviews
    .filter((r) => r.product_id === productId && r.approved)
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
}

export async function getAllReviews(): Promise<Review[]> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Review[];
  }
  return [...local.reviews].sort((a, b) =>
    a.created_at < b.created_at ? 1 : -1
  );
}

export interface CreateReviewInput {
  product_id: string;
  author_name: string;
  rating: number;
  comment: string;
}

export async function createReview(
  input: CreateReviewInput
): Promise<Review> {
  const rating = Math.max(1, Math.min(5, Math.round(input.rating)));
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("reviews")
      .insert({ ...input, rating, approved: true })
      .select("*")
      .single();
    if (error) throw error;
    return data as Review;
  }
  const review: Review = {
    id: randomUUID(),
    product_id: input.product_id,
    author_name: input.author_name,
    rating,
    comment: input.comment,
    approved: true,
    created_at: new Date().toISOString(),
  };
  local.reviews.unshift(review);
  return review;
}

export async function deleteReview(id: string): Promise<void> {
  if (isSupabaseAdminConfigured) {
    const supabase = createAdminClient();
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  local.reviews = local.reviews.filter((r) => r.id !== id);
}

export function summarizeReviews(reviews: Review[]): {
  average: number;
  count: number;
} {
  if (reviews.length === 0) return { average: 0, count: 0 };
  const sum = reviews.reduce((n, r) => n + r.rating, 0);
  return { average: sum / reviews.length, count: reviews.length };
}

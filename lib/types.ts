export type Category = "necklaces" | "rings" | "bridal-sets" | "other";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "cod" | "bank_transfer";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  category: Category;
  images: string[];
  is_featured: boolean;
  is_best_seller: boolean;
  in_stock: boolean;
  stock_count: number;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_email: string | null;
  customer_phone: string;
  customer_address: string;
  city: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  payment_method: PaymentMethod;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  product_ids: string[];
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  author_name: string;
  rating: number; // 1-5
  comment: string;
  approved: boolean;
  created_at: string;
}

export type SiteSettings = Record<string, string>;

export interface CartItem {
  product_id: string;
  slug: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

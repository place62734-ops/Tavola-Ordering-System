export interface Category {
  id: string;
  name: string;
  name_it: string;
  sort_order: number;
}

export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  name_it: string;
  description: string;
  price: number;
  image_url: string;
  is_available: boolean;
  is_recommended: boolean;
  tags: string[];
  sort_order: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  note: string;
  customer_name: string;
  customer_phone: string;
  order_type: "takeout";
  payment_method: "cash" | "linepay" | "credit_card";
  pickup_type: "immediate" | "scheduled";
  status: "confirmed";
  created_at: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CheckoutForm {
  customer_name: string;
  customer_phone: string;
  note: string;
  payment_method: "cash" | "linepay" | "credit_card";
  pickup_type: "immediate" | "scheduled";
}

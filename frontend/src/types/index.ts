export interface MenuItem {
  id: string;
  category_name: string;
  name: string;
  name_en: string;
  description: string;
  price: number;
  image_url: string;
  is_available: boolean;
  is_recommended: boolean;
  tags: string[];
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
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

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  note: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  order_type: "takeout";
  payment_method: "cash" | "linepay" | "credit_card";
  pickup_type: "immediate" | "scheduled";
  status: "confirmed";
  created_at: string;
}

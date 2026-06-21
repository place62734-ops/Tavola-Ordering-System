import { createClient } from "@supabase/supabase-js";
import type { OrderItem, CheckoutForm, Order } from "../types";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// GET:從Supabase取得訂單資料
export const fetchOrders = async (): Promise<Order[]> => {
  const { data, error } = await supabase.from("orders").select("*");

  if (error) throw error;
  return data;
};

// POST:新增訂單資料到Supabase
export const insertOrder = async (
  items: OrderItem[],
  form: CheckoutForm,
  total: number,
): Promise<Order> => {
  const { data, error } = await supabase
    .from("orders")
    .insert({
      items,
      total,
      note: form.note,
      customer_name: form.customer_name,
      customer_phone: form.customer_phone,
      customer_email: form.customer_email,
      payment_method: form.payment_method,
      pickup_type: form.pickup_type,
      order_type: "takeout",
      status: "confirmed",
    })
    .select()
    .single();

  if (error) throw error;
  return data;
};

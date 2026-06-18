import api from "./api";
import type { OrderItem, CheckoutForm, Order } from "@/types";

export const submitOrder = (
  items: OrderItem[],
  form: CheckoutForm,
  total: number,
): Promise<Order> => {
  return api.post("/orders", { items, form, total }).then((res) => res.data);
};

export const getOrder = (id: string): Promise<Order> => {
  return api.get(`/orders/${id}`).then((res) => res.data);
};

import { ref } from "vue";
import { submitOrder } from "@/services/orderService";
import type { OrderItem, CheckoutForm, Order } from "@/types";

export const useOrder = () => {
  const order = ref<Order | null>(null);
  const isSubmitting = ref(false);
  const error = ref<string | null>(null);

  const createOrder = async (items: OrderItem[], form: CheckoutForm, total: number) => {
    isSubmitting.value = true;
    error.value = null;
    try {
      order.value = await submitOrder(items, form, total);
      return order.value;
    } catch {
      error.value = "建立訂單失敗，請稍後再試";
      return null;
    } finally {
      isSubmitting.value = false;
    }
  };

  return { order, isSubmitting, error, createOrder };
};

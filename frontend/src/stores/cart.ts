import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { MenuItem, CartItem } from "@/types";

export const useCartStore = defineStore(
  "cart",
  () => {
    const items = ref<CartItem[]>([]);
    const isOpen = ref(false);

    const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));

    const total = computed(() =>
      items.value.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0),
    );

    const addItem = (menuItem: MenuItem) => {
      const existing = items.value.find((i) => i.menuItem.id === menuItem.id);
      if (existing) {
        existing.quantity++;
      } else {
        items.value.push({ menuItem, quantity: 1 });
      }
    };

    const addByName = (name: string, menuItems: MenuItem[]) => {
      const found = menuItems.find((m) => m.name === name);
      if (found) addItem(found);
    };

    const increaseQuantity = (id: string) => {
      const item = items.value.find((i) => i.menuItem.id === id);
      if (item) item.quantity++;
    };

    const decreaseQuantity = (id: string) => {
      const item = items.value.find((i) => i.menuItem.id === id);
      if (!item) return;
      if (item.quantity <= 1) {
        removeItem(id);
      } else {
        item.quantity--;
      }
    };

    const removeItem = (id: string) => {
      items.value = items.value.filter((i) => i.menuItem.id !== id);
    };

    const clearCart = () => {
      items.value = [];
    };

    const openCart = () => {
      isOpen.value = true;
    };
    const closeCart = () => {
      isOpen.value = false;
    };

    return {
      items,
      isOpen,
      totalItems,
      total,
      addItem,
      addByName,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    };
  },
  {
    persist: {
      storage: sessionStorage, // sessionStorage：關分頁才清空，重整保留; localStorage：永久保留直到手動清除
      pick: ["items"], // 只存 items，isOpen 不需要存
    },
  },
);

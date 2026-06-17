import { ref } from "vue";
import { getMenu } from "@/services/menuService";
import type { MenuItem } from "@/types";

export const useMenu = () => {
  const menuItems = ref<MenuItem[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const fetchMenu = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      menuItems.value = await getMenu();
    } catch {
      error.value = "無法取得菜單";
    } finally {
      isLoading.value = false;
    }
  };

  return { menuItems, isLoading, error, fetchMenu };
};

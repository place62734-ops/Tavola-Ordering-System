<template>
  <div
    class="min-h-screen bg-[#1A1814] text-[#fbf9f8] flex flex-col items-center justify-center px-6 py-12"
  >
    <!-- Loading -->
    <div v-if="isLoading" class="text-center">
      <span class="material-symbols-outlined text-3xl text-[#C9A84C] animate-spin"
        >progress_activity</span
      >
      <p class="text-sm text-[#fbf9f8]/40 mt-3">載入訂單資訊...</p>
    </div>

    <div v-else-if="order" class="w-full max-w-md text-center">
      <!-- Success Icon -->
      <div
        class="w-16 h-16 mx-auto mb-5 rounded-full bg-[#C9A84C]/15 flex items-center justify-center"
      >
        <span class="material-symbols-outlined text-[#C9A84C] text-3xl">check_circle</span>
      </div>

      <h1 class="text-xl font-bold text-[#fbf9f8] mb-1">訂單已送出</h1>
      <p class="text-sm text-[#fbf9f8]/40 mb-8">訂單編號 #{{ order.id }}</p>

      <!-- Order Card -->
      <div class="bg-[#211e19] border border-[#C9A84C]/15 rounded-2xl p-5 text-left mb-6">
        <div class="divide-y divide-[#C9A84C]/10">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="flex items-center justify-between py-2.5"
          >
            <span class="text-sm text-[#fbf9f8]/80">{{ item.name }} × {{ item.quantity }}</span>
            <span class="text-sm font-semibold text-[#fbf9f8]"
              >${{ item.price * item.quantity }}</span
            >
          </div>
        </div>

        <div class="flex justify-between items-center pt-3 mt-1 border-t border-[#C9A84C]/15">
          <span class="text-sm font-semibold text-[#fbf9f8]">合計</span>
          <span class="text-lg font-bold text-[#C9A84C]">${{ order.total }}</span>
        </div>
      </div>

      <!-- Details -->
      <div class="bg-[#211e19] border border-[#C9A84C]/15 rounded-2xl p-5 text-left mb-6 space-y-3">
        <div class="flex justify-between text-sm">
          <span class="text-[#fbf9f8]/40">取貨人</span>
          <span class="text-[#fbf9f8]">{{ order.customer_name }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-[#fbf9f8]/40">聯絡電話</span>
          <span class="text-[#fbf9f8]">{{ order.customer_phone }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-[#fbf9f8]/40">取貨方式</span>
          <span class="text-[#fbf9f8]">立即取貨（約 15-20 分鐘）</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-[#fbf9f8]/40">付款方式</span>
          <span class="text-[#fbf9f8]">{{ paymentLabel(order.payment_method) }}</span>
        </div>
        <div v-if="order.note" class="pt-2 border-t border-[#C9A84C]/10">
          <span class="text-[#fbf9f8]/40 text-xs block mb-1">備註</span>
          <span class="text-[#fbf9f8]/70 text-sm">{{ order.note }}</span>
        </div>
      </div>

      <button
        @click="router.push('/')"
        class="w-full py-3.5 bg-[#C9A84C] text-[#1A1814] font-bold rounded-xl hover:bg-[#e0b94e] transition-colors active:scale-[.98]"
      >
        回到菜單
      </button>
    </div>

    <!-- Error / not found -->
    <div v-else class="text-center">
      <span class="material-symbols-outlined text-4xl text-[#C9A84C]/40 mb-3">receipt_long</span>
      <p class="text-sm text-[#fbf9f8]/40 mb-5">{{ error || "找不到這筆訂單" }}</p>
      <button
        @click="router.push('/')"
        class="px-6 py-2.5 bg-[#C9A84C] text-[#1A1814] text-sm font-bold rounded-full hover:bg-[#e0b94e] transition-colors"
      >
        回到菜單
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getOrder } from "@/services/orderService";
import type { Order } from "@/types";

const route = useRoute();
const router = useRouter();

const order = ref<Order | null>(null);
const isLoading = ref(true);
const error = ref<string | null>(null);

onMounted(async () => {
  const id = route.params.id as string;
  try {
    order.value = await getOrder(id);
  } catch {
    error.value = "無法取得訂單資訊，請確認訂單編號是否正確";
  } finally {
    isLoading.value = false;
  }
});

const paymentLabel = (method: string) => {
  const map: Record<string, string> = { cash: "現金", linepay: "LinePay", credit_card: "信用卡" };
  return map[method] ?? method;
};
</script>

<style scoped>
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.animate-spin {
  animation: spin 1s linear infinite;
}
</style>

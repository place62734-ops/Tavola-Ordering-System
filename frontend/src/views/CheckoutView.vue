<template>
  <div class="min-h-screen bg-[#1A1814] text-[#fbf9f8] pb-32">
    <!-- Top Bar -->
    <header class="flex items-center gap-4 px-5 md:px-10 h-16 border-b border-[#C9A84C]/15">
      <button @click="router.back()" class="p-2 -ml-2">
        <span class="material-symbols-outlined text-[#C9A84C]">arrow_back</span>
      </button>
      <h1 class="text-lg font-bold text-[#C9A84C]">結帳</h1>
    </header>

    <div
      v-if="cart.items.length === 0"
      class="flex flex-col items-center justify-center py-24 text-center px-6"
    >
      <span class="material-symbols-outlined text-4xl text-[#C9A84C]/40 mb-3">shopping_bag</span>
      <p class="text-sm text-[#fbf9f8]/40 mb-5">購物袋是空的，先去挑點餐點吧</p>
      <button
        @click="router.push('/')"
        class="px-6 py-2.5 bg-[#C9A84C] text-[#1A1814] text-sm font-bold rounded-full hover:bg-[#e0b94e] transition-colors"
      >
        回到菜單
      </button>
    </div>

    <div v-else class="px-5 md:px-10 py-6 max-w-2xl mx-auto space-y-8">
      <!-- ── Order Summary ── -->
      <section>
        <h2 class="text-sm font-semibold text-[#C9A84C] tracking-wide mb-4">訂單明細</h2>
        <div
          class="bg-[#211e19] border border-[#C9A84C]/10 rounded-2xl divide-y divide-[#C9A84C]/10"
        >
          <div v-for="ci in cart.items" :key="ci.menuItem.id" class="flex items-center gap-3 p-4">
            <img
              :src="ci.menuItem.image_url"
              :alt="ci.menuItem.name"
              class="w-12 h-12 rounded-lg object-cover flex-shrink-0"
            />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-[#fbf9f8] truncate">{{ ci.menuItem.name }}</p>
              <p class="text-xs text-[#fbf9f8]/40">${{ ci.menuItem.price }} × {{ ci.quantity }}</p>
            </div>
            <span class="text-sm font-bold text-[#C9A84C]"
              >${{ ci.menuItem.price * ci.quantity }}</span
            >
          </div>
        </div>

        <div class="mt-3 space-y-1.5 px-1">
          <div class="flex justify-between text-base pt-2 border-t border-[#C9A84C]/10">
            <span class="font-semibold text-[#fbf9f8]">合計</span>
            <span class="font-bold text-[#C9A84C] text-xl">${{ cart.total }}</span>
          </div>
        </div>
      </section>

      <!-- ── Pickup Info ── -->
      <section>
        <h2 class="text-sm font-semibold text-[#C9A84C] tracking-wide mb-3">取貨方式</h2>
        <div
          class="p-4 rounded-xl border border-[#C9A84C]/30 bg-[#C9A84C]/5 flex items-center gap-3"
        >
          <span class="material-symbols-outlined text-[#C9A84C] text-xl">bolt</span>
          <div>
            <p class="text-sm font-semibold text-[#fbf9f8]">立即取貨</p>
            <p class="text-xs text-[#fbf9f8]/40 mt-0.5">下單後約 15-20 分鐘可至店取餐</p>
          </div>
        </div>
      </section>

      <!-- ── Payment Method ── -->
      <!--
        目前只開放現金，純資訊卡片呈現（不暗示可互動），
        跟上面「取貨方式」用一致的視覺語言。
        之後要加 LinePay 時，把這裡換成跟原本的可選按鈕群組
        （v-for + @click 切換 form.payment_method）即可，
        CheckoutForm.payment_method 的 type 已經包含 "linepay"，
        不需要再改 type。
      -->
      <section>
        <h2 class="text-sm font-semibold text-[#C9A84C] tracking-wide mb-3">付款方式</h2>
        <div
          class="p-4 rounded-xl border border-[#C9A84C]/30 bg-[#C9A84C]/5 flex items-center gap-3"
        >
          <span class="material-symbols-outlined text-[#C9A84C] text-xl">payments</span>
          <div>
            <p class="text-sm font-semibold text-[#fbf9f8]">現金</p>
            <p class="text-xs text-[#fbf9f8]/40 mt-0.5">到店取餐時付款</p>
          </div>
        </div>
      </section>

      <!-- ── Customer Info ── -->
      <section>
        <h2 class="text-sm font-semibold text-[#C9A84C] tracking-wide mb-3">顧客資訊</h2>
        <div class="space-y-3">
          <div>
            <input
              v-model="form.customer_name"
              type="text"
              placeholder="姓名(必填)"
              class="w-full px-4 py-3 bg-[#2a2620] border rounded-xl text-sm text-[#fbf9f8] placeholder-[#fbf9f8]/30 focus:outline-none transition-colors"
              :class="
                errors.customer_name
                  ? 'border-red-400/60'
                  : 'border-[#C9A84C]/25 focus:border-[#C9A84C]/70'
              "
            />
            <p v-if="errors.customer_name" class="text-xs text-red-400 mt-1">
              {{ errors.customer_name }}
            </p>
          </div>

          <div>
            <input
              v-model="form.customer_phone"
              type="tel"
              placeholder="聯絡電話(必填)"
              class="w-full px-4 py-3 bg-[#2a2620] border rounded-xl text-sm text-[#fbf9f8] placeholder-[#fbf9f8]/30 focus:outline-none transition-colors"
              :class="
                errors.customer_phone
                  ? 'border-red-400/60'
                  : 'border-[#C9A84C]/25 focus:border-[#C9A84C]/70'
              "
            />
            <p v-if="errors.customer_phone" class="text-xs text-red-400 mt-1">
              {{ errors.customer_phone }}
            </p>
          </div>

          <div>
            <input
              v-model="form.customer_email"
              type="email"
              placeholder="電子郵件(選填)"
              class="w-full px-4 py-3 bg-[#2a2620] border rounded-xl text-sm text-[#fbf9f8] placeholder-[#fbf9f8]/30 focus:outline-none transition-colors"
              :class="
                errors.customer_email
                  ? 'border-red-400/60'
                  : 'border-[#C9A84C]/25 focus:border-[#C9A84C]/70'
              "
            />
            <p v-if="errors.customer_email" class="text-xs text-red-400 mt-1">
              {{ errors.customer_email }}
            </p>
          </div>

          <textarea
            v-model="form.note"
            rows="3"
            placeholder="備註（例如：不要香菜、餐具數量...）"
            class="w-full px-4 py-3 bg-[#2a2620] border border-[#C9A84C]/25 rounded-xl text-sm text-[#fbf9f8] placeholder-[#fbf9f8]/30 focus:outline-none focus:border-[#C9A84C]/70 transition-colors resize-none"
          ></textarea>
        </div>
      </section>

      <p v-if="orderError" class="text-sm text-red-400 text-center">{{ orderError }}</p>
    </div>

    <!-- ── Sticky Submit Bar ── -->
    <div
      v-if="cart.items.length > 0"
      class="fixed bottom-0 left-0 right-0 bg-[#1A1814]/95 backdrop-blur-md border-t border-[#C9A84C]/15 p-4"
    >
      <div class="max-w-2xl mx-auto flex items-center gap-4">
        <div class="flex-shrink-0">
          <p class="text-[10px] text-[#fbf9f8]/40 leading-none">合計</p>
          <p class="text-lg font-bold text-[#C9A84C] leading-tight">${{ cart.total }}</p>
        </div>
        <button
          @click="submit"
          :disabled="isSubmitting"
          class="flex-1 py-3.5 bg-[#C9A84C] text-[#1A1814] font-bold rounded-xl hover:bg-[#e0b94e] transition-colors active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <span v-if="isSubmitting" class="material-symbols-outlined text-sm animate-spin"
            >progress_activity</span
          >
          {{ isSubmitting ? "送出中..." : "確認送出訂單" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart";
import { useOrder } from "@/composables/useOrder";
import type { CheckoutForm, OrderItem } from "@/types";

const router = useRouter();
const cart = useCartStore();
const { isSubmitting, error: orderError, createOrder } = useOrder();

// 表單狀態
const form = reactive<CheckoutForm>({
  customer_name: "",
  customer_phone: "",
  customer_email: "",
  note: "",
  payment_method: "cash",
  pickup_type: "immediate",
});

// 姓名/電話/email 驗證
const errors = reactive<{
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string;
}>({});

const validate = () => {
  errors.customer_name = form.customer_name.trim() ? undefined : "請輸入姓名";

  errors.customer_phone = /^09\d{8}$/.test(form.customer_phone.trim())
    ? undefined
    : "請輸入正確的手機號碼格式";

  // email 選填：沒填就不驗證；有填才檢查格式對不對。
  const email = form.customer_email?.trim() ?? "";
  errors.customer_email =
    email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? undefined
      : "請輸入正確的電子郵件格式";

  return !errors.customer_name && !errors.customer_phone && !errors.customer_email;
};

// 將訂單提交給後端API，成功後清空購物車並導向訂單完成頁面
const submit = async () => {
  if (!validate()) return;

  const orderItems: OrderItem[] = cart.items.map((ci) => ({
    id: ci.menuItem.id,
    name: ci.menuItem.name,
    price: ci.menuItem.price,
    quantity: ci.quantity,
  }));

  const order = await createOrder(orderItems, form, cart.total);
  if (order) {
    cart.clearCart();
    router.push({ name: "OrderComplete", params: { id: order.id } });
  }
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

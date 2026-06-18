<template>
  <transition name="drawer">
    <div
      v-if="cart.isOpen"
      class="fixed inset-0 z-50 flex justify-end"
      @click.self="cart.closeCart()"
    >
      <div class="absolute inset-0 bg-black/60" @click="cart.closeCart()"></div>
      <div
        class="relative w-full max-w-sm bg-[#211e19] border-l border-[#C9A84C]/20 flex flex-col z-10"
      >
        <!-- Header -->
        <div class="flex items-center justify-between p-5 border-b border-[#C9A84C]/15">
          <h2 class="text-lg font-bold text-[#fbf9f8]">購物袋</h2>
          <button @click="cart.closeCart()">
            <span class="material-symbols-outlined text-[#fbf9f8]/50">close</span>
          </button>
        </div>

        <!-- Items -->
        <div class="flex-1 overflow-y-auto p-5 space-y-4">
          <p v-if="cart.items.length === 0" class="text-sm text-[#fbf9f8]/30 text-center py-12">
            購物袋是空的
          </p>
          <div v-for="ci in cart.items" :key="ci.menuItem.id" class="flex items-center gap-3">
            <img
              :src="ci.menuItem.image_url"
              :alt="ci.menuItem.name"
              class="w-14 h-14 rounded-xl object-cover flex-shrink-0"
            />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-[#fbf9f8] truncate">{{ ci.menuItem.name }}</p>
              <p class="text-sm text-[#C9A84C] font-bold mt-0.5">${{ ci.menuItem.price }}</p>
            </div>
            <div class="flex items-center gap-2">
              <button
                @click="cart.decreaseQuantity(ci.menuItem.id)"
                class="w-7 h-7 rounded-full border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C]"
              >
                <span class="material-symbols-outlined text-xs">remove</span>
              </button>
              <span class="text-sm font-bold text-[#fbf9f8] w-4 text-center">{{
                ci.quantity
              }}</span>
              <button
                @click="cart.increaseQuantity(ci.menuItem.id)"
                class="w-7 h-7 rounded-full border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C]"
              >
                <span class="material-symbols-outlined text-xs">add</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div v-if="cart.items.length > 0" class="p-5 border-t border-[#C9A84C]/15 space-y-2">
          <!-- <div class="flex justify-between text-xs text-[#fbf9f8]/50">
            <span>小計</span>
            <span>${{ cart.subtotal }}</span>
          </div>
          <div class="flex justify-between text-xs text-[#fbf9f8]/50">
            <span>外帶袋</span>
            <span>$5</span>
          </div> -->
          <div class="flex justify-between text-sm pt-2 border-[#C9A84C]/10">
            <span class="text-[#fbf9f8]/70 font-medium">合計</span>
            <span class="font-bold text-[#C9A84C] text-lg">${{ cart.total }}</span>
          </div>
          <button
            @click="goToCheckout"
            class="w-full mt-3 py-3.5 bg-[#C9A84C] text-[#1A1814] font-bold rounded-xl hover:bg-[#e0b94e] transition-colors active:scale-[.98]"
          >
            前往結帳
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();
const router = useRouter();

const goToCheckout = () => {
  cart.closeCart();
  router.push("/checkout");
};
</script>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
</style>

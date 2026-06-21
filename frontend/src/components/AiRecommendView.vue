<script setup lang="ts">
import { ref, computed } from "vue";
import { useAI } from "@/composables/useAi";
import { useCartStore } from "@/stores/cart";
import { useMenu } from "@/composables/useMenu";
import type { MenuItem } from "@/types";

const isOpen = ref(false);
const userInput = ref("");
const { recommendations, isLoading, error, getRecommendations } = useAI();
const cart = useCartStore();
const { menuItems } = useMenu();

const toggle = () => {
  isOpen.value = !isOpen.value;
};

const recommendedItems = computed<MenuItem[]>(() =>
  recommendations.value
    .map((name) => menuItems.value.find((item) => item.name === name))
    .filter((item): item is MenuItem => !!item),
);

const handleRecommend = () => {
  if (!userInput.value.trim() || isLoading.value) return;
  getRecommendations(userInput.value);
};

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === "Enter") handleRecommend();
};
</script>

<template>
  <!-- 面板 -->
  <Transition name="panel">
    <div
      v-if="isOpen"
      class="fixed left-0 right-0 z-40 flex flex-col"
      style="top: 64px; bottom: 76px"
    >
      <!-- 面板本體 -->
      <div
        class="mx-0 flex h-full flex-col bg-[#211e19] border-t border-[#C9A84C]/20 md:absolute md:right-6 md:left-auto md:w-80 md:bottom-0 md:top-0 md:border md:rounded-2xl md:shadow-2xl"
      >
        <!-- Header -->
        <div
          class="flex items-center justify-between px-4 py-3 border-b border-[#C9A84C]/15 flex-shrink-0"
        >
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#C9A84C] text-base">auto_awesome</span>
            <span class="text-sm font-semibold text-[#C9A84C] tracking-wide">AI 幫你點餐</span>
          </div>
          <button
            @click="toggle"
            class="w-7 h-7 rounded-full bg-[#C9A84C]/10 flex items-center justify-center text-[#C9A84C]/70 hover:text-[#C9A84C] hover:bg-[#C9A84C]/20 transition-colors"
            aria-label="關閉 AI 推薦"
          >
            <span class="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        <!-- 輸入區 -->
        <div class="flex gap-2 px-4 py-3 border-b border-[#C9A84C]/10 flex-shrink-0">
          <input
            v-model="userInput"
            @keydown="handleKeydown"
            type="text"
            placeholder="例如：我想吃清淡一點"
            class="flex-1 bg-[#1A1814] border border-[#C9A84C]/20 rounded-full px-4 py-2 text-xs text-[#fbf9f8] placeholder-[#fbf9f8]/30 outline-none focus:border-[#C9A84C]/50 transition-colors"
          />
          <button
            @click="handleRecommend"
            :disabled="isLoading || !userInput.trim()"
            class="flex-shrink-0 px-4 py-2 bg-[#C9A84C] text-[#1A1814] text-xs font-semibold rounded-full disabled:opacity-40 hover:bg-[#e0b94e] transition-colors active:scale-95"
          >
            {{ isLoading ? "推薦中..." : "推薦" }}
          </button>
        </div>

        <!-- 內容區 -->
        <div class="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          <!-- 錯誤訊息 -->
          <p v-if="error" class="text-xs text-red-400 text-center py-2">{{ error }}</p>

          <!-- 空白提示 -->
          <div
            v-else-if="!isLoading && recommendedItems.length === 0"
            class="flex flex-col items-center justify-center h-full text-center py-8 gap-2"
          >
            <span class="material-symbols-outlined text-3xl text-[#C9A84C]/30"
              >restaurant_menu</span
            >
            <p class="text-xs text-[#fbf9f8]/30">告訴我你的口味或需求<br />我來幫你推薦</p>
          </div>

          <!-- 載入中 -->
          <div
            v-else-if="isLoading"
            class="flex flex-col items-center justify-center h-full gap-3 py-8"
          >
            <span class="material-symbols-outlined text-2xl text-[#C9A84C] animate-spin"
              >progress_activity</span
            >
            <p class="text-xs text-[#fbf9f8]/40">AI 正在幫你搭配...</p>
          </div>

          <!-- 推薦結果 -->
          <template v-else>
            <div
              v-for="item in recommendedItems"
              :key="item.id"
              class="flex gap-3 bg-[#1A1814] border border-[#C9A84C]/15 rounded-xl p-3 items-center"
            >
              <!-- 圖片 -->
              <img
                :src="item.image_url"
                :alt="item.name"
                class="w-14 h-14 rounded-lg object-cover flex-shrink-0"
              />

              <!-- 資訊 -->
              <div class="flex-1 min-w-0">
                <p class="text-sm font-semibold text-[#fbf9f8] leading-snug line-clamp-1">
                  {{ item.name }}
                </p>
                <p class="text-[11px] text-[#fbf9f8]/40 mt-0.5 line-clamp-2 leading-relaxed">
                  {{ item.description }}
                </p>
                <div class="flex items-center justify-between mt-2">
                  <span class="text-sm font-bold text-[#C9A84C]">${{ item.price }}</span>
                  <button
                    @click="cart.addItem(item)"
                    class="text-[11px] font-semibold text-[#1A1814] bg-[#C9A84C] px-3 py-1 rounded-full hover:bg-[#e0b94e] transition-colors active:scale-95"
                  >
                    + 加入購物車
                  </button>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </Transition>

  <!-- 右下角固定按鈕 -->
  <button
    @click="toggle"
    :class="[
      'fixed right-4 bottom-4 z-50 w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all active:scale-90',
      isOpen
        ? 'bg-[#2a2620] border border-[#C9A84C]/40 text-[#C9A84C]'
        : 'bg-[#C9A84C] text-[#1A1814]',
    ]"
    :aria-label="isOpen ? '關閉 AI 推薦' : '開啟 AI 推薦'"
  >
    <span class="material-symbols-outlined text-xl">
      {{ isOpen ? "close" : "auto_awesome" }}
    </span>
  </button>
</template>

<style scoped>
.panel-enter-active,
.panel-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.panel-enter-from,
.panel-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.animate-spin {
  animation: spin 1s linear infinite;
}
</style>

<script setup lang="ts">
import { ref } from "vue";
import { useAI } from "@/composables/useAi";
import { useCartStore } from "@/stores/cart";

const userInput = ref("");
const { recommendations, isLoading, error, getRecommendations } = useAI();
const cart = useCartStore();
</script>

<template>
  <div class="rounded-xl border border-gray-200 p-4">
    <h2 class="mb-3 text-base font-medium">AI 幫你點餐</h2>

    <div class="flex gap-2">
      <input
        v-model="userInput"
        placeholder="例如：我想吃清淡一點"
        class="flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-400"
      />
      <button
        :disabled="isLoading || !userInput"
        @click="getRecommendations(userInput)"
        class="rounded-lg bg-green-500 px-4 py-2 text-sm text-white disabled:opacity-50 hover:bg-green-600 transition-colors"
      >
        {{ isLoading ? "推薦中..." : "推薦" }}
      </button>
    </div>

    <p v-if="error" class="mt-2 text-sm text-red-500">{{ error }}</p>

    <ul v-if="recommendations.length" class="mt-3 flex flex-col gap-2">
      <li
        v-for="name in recommendations"
        :key="name"
        class="flex items-center justify-between rounded-lg bg-green-50 px-3 py-2 text-sm"
      >
        <span>{{ name }}</span>
        <button
          @click="cart.addByName(name, [])"
          class="text-green-600 hover:text-green-800 font-medium"
        >
          + 加入購物車
        </button>
      </li>
    </ul>
  </div>
</template>

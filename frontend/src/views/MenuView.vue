<template>
  <div class="min-h-screen bg-[#1A1814] text-[#fbf9f8]">
    <!-- ── Top ── -->
    <header
      class="sticky top-0 z-40 flex items-center justify-between px-5 md:px-10 h-16 bg-[#1A1814]/90 backdrop-blur-md border-b border-[#C9A84C]/15"
    >
      <div class="flex items-center gap-2 flex-shrink-0">
        <img
          src="/tavola_logo.png"
          alt="TAVOLA Logo"
          class="w-10 h-10 lg:w-14 lg:h-14 object-cover"
        />
        <div>
          <h1 class="text-lg font-bold text-[#C9A84C] tracking-widest uppercase leading-none">
            TAVOLA
          </h1>
          <p class="text-[10px] text-[#C9A84C]/50 tracking-widest uppercase mt-0.5">線上點餐平台</p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <!-- Search -->
        <div class="relative flex items-center">
          <span class="material-symbols-outlined absolute left-3 text-[#C9A84C]/60 text-base"
            >search</span
          >
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜尋菜色..."
            class="pl-9 pr-4 py-1.5 bg-[#2a2620] border border-[#C9A84C]/20 rounded-full w-36 sm:w-52 text-xs text-[#fbf9f8] placeholder-[#fbf9f8]/30 focus:outline-none focus:border-[#C9A84C]/60 transition-colors"
          />
        </div>

        <!-- Cart -->
        <button
          @click="cart.openCart()"
          class="relative p-2.5 bg-[#2a2620] border border-[#C9A84C]/20 rounded-full hover:border-[#C9A84C]/60 transition-colors active:scale-95"
        >
          <span class="material-symbols-outlined text-[#C9A84C] text-xl">shopping_bag</span>
          <span
            v-if="cartCount > 0"
            class="absolute -top-1 -right-1 bg-[#C9A84C] text-[#1A1814] text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full"
            >{{ cartCount }}</span
          >
        </button>
      </div>
    </header>

    <!-- ── Category Tab Bar ── -->
    <nav
      v-if="!isLoading && categories.length"
      class="sticky top-16 z-30 bg-[#1A1814]/95 backdrop-blur-md border-b border-[#C9A84C]/10"
    >
      <div class="flex gap-0 overflow-x-auto scrollbar-hide px-4 md:px-10">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="scrollToSection(cat)"
          :class="[
            'flex-shrink-0 px-4 py-3 text-xs font-semibold tracking-wide border-b-2 transition-all',
            activeSection === cat
              ? 'border-[#C9A84C] text-[#C9A84C]'
              : 'border-transparent text-[#fbf9f8]/40 hover:text-[#fbf9f8]/70',
          ]"
        >
          {{ cat }}
        </button>
      </div>
    </nav>

    <!-- ── Main Content ── -->
    <main class="px-4 md:px-10 py-6 pb-32 max-w-screen-xl mx-auto">
      <!-- Loading -->
      <div v-if="isLoading" class="flex flex-col items-center justify-center py-24 text-center">
        <span class="material-symbols-outlined text-3xl text-[#C9A84C] animate-spin"
          >progress_activity</span
        >
        <p class="text-sm text-[#fbf9f8]/40 mt-3">菜單載入中...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="flex flex-col items-center justify-center py-24 text-center">
        <span class="material-symbols-outlined text-3xl text-red-400">error</span>
        <p class="text-sm text-[#fbf9f8]/50 mt-3">{{ error }}</p>
        <button
          @click="fetchMenu"
          class="mt-4 px-5 py-2 bg-[#C9A84C] text-[#1A1814] text-sm font-bold rounded-full hover:bg-[#e0b94e] transition-colors"
        >
          重試
        </button>
      </div>

      <template v-else>
        <!-- Search Results -->
        <section v-if="searchQuery.trim()" class="mb-10">
          <h2 class="text-xs font-semibold text-[#fbf9f8]/40 tracking-widest uppercase mb-4">
            搜尋「{{ searchQuery }}」的結果
          </h2>
          <div
            v-if="searchResults.length > 0"
            class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            <div
              v-for="item in searchResults"
              :key="item.id"
              class="group bg-[#211e19] border border-[#C9A84C]/10 rounded-2xl overflow-hidden hover:border-[#C9A84C]/40 hover:shadow-xl hover:shadow-[#C9A84C]/5 transition-all duration-300"
            >
              <div class="relative h-36 sm:h-44 overflow-hidden">
                <img
                  :src="item.image_url"
                  :alt="item.name"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div class="absolute top-2 left-2 flex flex-wrap gap-1">
                  <span
                    v-if="item.tags?.includes('素食')"
                    class="px-1.5 py-0.5 bg-emerald-600 text-white text-[9px] font-bold rounded-md"
                    >素食</span
                  >
                  <span
                    v-if="item.tags?.includes('辣')"
                    class="px-1.5 py-0.5 bg-red-600 text-white text-[9px] font-bold rounded-md"
                    >辣</span
                  >
                  <span
                    v-if="item.is_recommended"
                    class="px-1.5 py-0.5 bg-[#C9A84C] text-[#1A1814] text-[9px] font-bold rounded-md"
                    >招牌</span
                  >
                </div>
              </div>
              <div class="p-3">
                <h3 class="text-sm font-semibold text-[#fbf9f8] leading-snug line-clamp-1">
                  {{ item.name }}
                </h3>
                <p class="text-[11px] text-[#fbf9f8]/40 mt-0.5 line-clamp-2">
                  {{ item.description }}
                </p>
                <div class="flex items-center justify-between mt-3">
                  <span class="text-sm font-bold text-[#C9A84C]">${{ item.price }}</span>
                  <button
                    @click.stop="addToCart(item)"
                    class="w-7 h-7 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#1A1814] transition-all active:scale-90"
                  >
                    <span class="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <p v-else class="text-sm text-[#fbf9f8]/30 py-8 text-center">找不到相關菜色</p>
        </section>

        <!-- Category Sections -->
        <template v-else>
          <section
            v-for="cat in categories"
            :key="cat"
            :ref="
              (el) => {
                if (el) sectionRefs[cat] = el as HTMLElement;
              }
            "
            class="mb-12"
          >
            <div class="flex items-center gap-3 mb-5">
              <h2 class="text-lg font-bold text-[#fbf9f8] leading-none">{{ cat }}</h2>
              <div class="flex-1 h-px bg-[#C9A84C]/10 ml-2"></div>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <div
                v-for="item in itemsByCategory(cat)"
                :key="item.id"
                class="group bg-[#211e19] border border-[#C9A84C]/10 rounded-2xl overflow-hidden hover:border-[#C9A84C]/40 hover:shadow-xl hover:shadow-[#C9A84C]/5 transition-all duration-300"
              >
                <!-- Image -->
                <div class="relative h-36 sm:h-44 overflow-hidden">
                  <img
                    :src="item.image_url"
                    :alt="item.name"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div class="absolute top-2 left-2 flex flex-wrap gap-1">
                    <span
                      v-if="item.tags?.includes('素食')"
                      class="px-1.5 py-0.5 bg-emerald-600 text-white text-[9px] font-bold rounded-md"
                      >素食</span
                    >
                    <span
                      v-if="item.tags?.includes('辣')"
                      class="px-1.5 py-0.5 bg-red-600 text-white text-[9px] font-bold rounded-md"
                      >辣</span
                    >
                    <span
                      v-if="item.is_recommended"
                      class="px-1.5 py-0.5 bg-[#C9A84C] text-[#1A1814] text-[9px] font-bold rounded-md"
                      >招牌</span
                    >
                  </div>
                  <div
                    v-if="!item.is_available"
                    class="absolute inset-0 bg-black/60 flex items-center justify-center"
                  >
                    <span class="text-xs font-bold text-white/80 tracking-widest">已售完</span>
                  </div>
                </div>

                <!-- Info -->
                <div class="p-3">
                  <h3 class="text-sm font-semibold text-[#fbf9f8] leading-snug line-clamp-1">
                    {{ item.name }}
                  </h3>
                  <p class="text-[11px] text-[#fbf9f8]/40 mt-0.5 line-clamp-2">
                    {{ item.description }}
                  </p>
                  <div class="flex items-center justify-between mt-3">
                    <span class="text-sm font-bold text-[#C9A84C]">${{ item.price }}</span>
                    <button
                      @click.stop="addToCart(item)"
                      :disabled="!item.is_available"
                      class="w-7 h-7 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#1A1814] transition-all active:scale-90 disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <span class="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </template>
      </template>
    </main>

    <!-- ── Cart Drawer ── -->
    <CartDrawer />

    <AiRecommend />

    <!-- ── Toast ── -->
    <transition name="toast">
      <div
        v-if="showToast"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 bg-[#2a2620] border border-[#C9A84C]/40 rounded-full shadow-xl"
      >
        <span class="material-symbols-outlined text-[#C9A84C] text-base">check_circle</span>
        <span class="text-sm font-semibold text-[#fbf9f8]">已加入購物袋</span>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from "vue";
import { useMenu } from "@/composables/useMenu";
import { useCartStore } from "@/stores/cart";
import type { MenuItem } from "@/types";
import CartDrawer from "@/components/CartDrawer.vue";
import AiRecommend from "@/components/AiRecommendView.vue";

const cart = useCartStore();

// 菜單資料呼叫API
const { menuItems, isLoading, error, fetchMenu } = useMenu();

onMounted(() => {
  fetchMenu();
});

// 菜單分類
const CATEGORY_ORDER = ["義大利麵", "燉飯", "披薩", "點心", "飲品"];

const categories = computed(() => {
  const present = new Set(menuItems.value.map((i) => i.category_name));
  return CATEGORY_ORDER.filter((c) => present.has(c));
});

const itemsByCategory = (cat: string) => menuItems.value.filter((i) => i.category_name === cat);

// 商品區塊、scroll
const sectionRefs = ref<Record<string, HTMLElement>>({});
const activeSection = ref("");

const scrollToSection = (cat: string) => {
  const el = sectionRefs.value[cat];
  if (el) {
    const offset = 120;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
};

let observer: IntersectionObserver | null = null;
const setupObserver = () => {
  observer?.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (visible.length) {
        const top = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
        );
        const key = Object.keys(sectionRefs.value).find((k) => sectionRefs.value[k] === top.target);
        if (key) activeSection.value = key;
      }
    },
    { rootMargin: "-120px 0px -60% 0px", threshold: 0 },
  );
  Object.values(sectionRefs.value).forEach((el) => observer!.observe(el));
};

watch(isLoading, async (loading) => {
  if (!loading) {
    await nextTick();
    if (categories.value.length) activeSection.value = categories.value[0] ?? "";
    setTimeout(setupObserver, 200);
  }
});
onBeforeUnmount(() => observer?.disconnect());

// 搜尋欄
const searchQuery = ref("");
const searchResults = computed(() => {
  if (!searchQuery.value.trim()) return [];
  const q = searchQuery.value.trim().toLowerCase();
  return menuItems.value.filter(
    (i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q),
  );
});

// 購物車
const cartCount = computed(() => cart.totalItems);
const showToast = ref(false);
let toastTimer: ReturnType<typeof setTimeout> | null = null;

const addToCart = (item: MenuItem, qty = 1) => {
  if (!item.is_available) return;
  for (let i = 0; i < qty; i++) cart.addItem(item);

  showToast.value = true;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    showToast.value = false;
  }, 2500);
};
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.toast-enter-active,
.toast-leave-active {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  transform: translateX(-50%) translateY(1rem);
  opacity: 0;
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

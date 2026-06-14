<template>
  <div class="min-h-screen bg-[#fbf9f8]">
    <!-- Desktop Sidebar (lg+) -->
    <aside
      class="hidden lg:flex fixed inset-y-0 left-0 flex-col h-full py-8 bg-[#303030] w-64 border-r border-white/10 shadow-xl z-50"
    >
      <!-- Logo -->
      <div class="px-6 mb-12">
        <h1 class="text-5xl font-bold text-[#ffdea1] leading-tight tracking-tight">Tavolo</h1>
        <p class="text-xs font-semibold text-[#fcbc0c]/80 tracking-widest uppercase mt-1">
          Italian Kitchen
        </p>
      </div>

      <!-- Nav Links -->
      <nav class="flex-grow space-y-1">
        <a
          v-for="item in navItems"
          :key="item.name"
          href="#"
          :class="[
            'flex items-center gap-4 p-4 mx-4 rounded-lg transition-colors duration-200',
            item.active
              ? 'bg-white/10 text-[#ffdea1] border-l-4 border-[#ffdea1]'
              : 'text-[#594139] hover:text-white hover:bg-white/5 border-l-4 border-transparent',
          ]"
        >
          <span class="material-symbols-outlined text-xl">{{ item.icon }}</span>
          <span class="text-sm font-semibold tracking-wide">{{ item.label }}</span>
        </a>
      </nav>

      <!-- Bottom Actions -->
      <div class="mt-auto space-y-1 border-t border-white/10 pt-6">
        <button
          class="w-full flex items-center gap-4 text-[#594139] hover:text-white hover:bg-white/5 p-4 px-8 transition-colors duration-200"
        >
          <span class="material-symbols-outlined text-[#ffdea1]">notifications</span>
          <span class="text-sm font-semibold">Service Bell</span>
        </button>
        <button
          class="w-full flex items-center gap-4 text-[#594139] hover:text-white hover:bg-white/5 p-4 px-8 transition-colors duration-200"
        >
          <span class="material-symbols-outlined">language</span>
          <span class="text-sm font-semibold">Language</span>
        </button>
      </div>
    </aside>

    <!-- Mobile Bottom Nav -->
    <nav
      class="lg:hidden fixed bottom-0 left-0 right-0 bg-[#e4e2e2] border-t border-[#e1bfb5]/30 flex justify-around items-center h-20 px-4 z-50"
    >
      <a
        v-for="item in mobileNavItems"
        :key="item.name"
        href="#"
        :class="[
          'flex flex-col items-center gap-1',
          item.active ? 'text-[#ab3500]' : 'text-[#594139]',
        ]"
      >
        <span class="material-symbols-outlined">{{ item.icon }}</span>
        <span class="text-[10px] font-medium">{{ item.label }}</span>
      </a>
    </nav>

    <!-- Main Content -->
    <main class="lg:ml-64 min-h-screen flex flex-col bg-[#fbf9f8] pb-24 lg:pb-0">
      <!-- Top App Bar -->
      <header
        class="sticky lg:fixed top-0 right-0 left-0 lg:left-64 flex justify-between items-center px-6 md:px-12 h-20 z-40 bg-[#fbf9f8]/80 backdrop-blur-md border-b border-[#e1bfb5]/30"
      >
        <h2 class="text-2xl md:text-3xl font-bold text-[#ab3500]">主菜單</h2>

        <div class="flex items-center gap-3 md:gap-6">
          <!-- Search -->
          <div class="relative flex items-center group">
            <span
              class="material-symbols-outlined absolute left-4 text-[#594139] group-focus-within:text-[#ab3500] transition-colors text-xl"
              >search</span
            >
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜尋..."
              class="pl-12 pr-4 py-2 bg-[#eae8e7] border-none rounded-full w-36 sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#ab3500]/20 transition-all text-sm text-[#594139] placeholder-[#594139]/50"
            />
          </div>

          <!-- Cart Button -->
          <button
            class="relative p-3 bg-[#eae8e7] rounded-full hover:bg-[#ab3500]/10 transition-all group active:scale-95"
            @click="openCart"
          >
            <span class="material-symbols-outlined text-[#594139] group-hover:text-[#ab3500]"
              >shopping_cart</span
            >
            <span
              v-if="cartCount > 0"
              class="absolute top-0 right-0 bg-[#ab3500] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#fbf9f8]"
              >{{ cartCount }}</span
            >
          </button>
        </div>
      </header>

      <!-- Content Body -->
      <section class="lg:mt-20 px-6 md:px-12 py-8 flex-grow overflow-y-auto">
        <!-- Category Tabs -->
        <div class="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            :class="[
              'px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors',
              selectedCategory === cat
                ? 'bg-[#ab3500] text-white shadow-md shadow-[#ab3500]/20'
                : 'bg-[#eae8e7] text-[#594139] hover:bg-[#e4e2e2]',
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Menu Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-20">
          <div
            v-for="item in filteredItems"
            :key="item.id"
            class="group bg-white rounded-xl overflow-hidden border border-[#e1bfb5]/30 hover:shadow-2xl hover:shadow-[#ab3500]/5 transition-all duration-300 hover:-translate-y-1"
          >
            <!-- Food Image -->
            <div class="h-48 sm:h-56 overflow-hidden">
              <img
                :src="item.image"
                :alt="item.name"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <!-- Card Content -->
            <div class="p-5 flex flex-col justify-between h-40">
              <div>
                <h3 class="text-lg font-semibold text-gray-900 mb-1">{{ item.name }}</h3>
                <p class="text-sm text-[#594139] line-clamp-1">{{ item.description }}</p>
              </div>
              <div class="flex justify-between items-center mt-4">
                <span class="text-lg font-semibold text-[#ab3500]">${{ item.price }}</span>
                <button
                  @click="addToCart(item)"
                  class="w-10 h-10 rounded-lg border-2 border-[#e1bfb5] text-[#ab3500] flex items-center justify-center hover:bg-[#ab3500] hover:text-white hover:border-[#ab3500] transition-all active:scale-90"
                >
                  <span class="material-symbols-outlined text-lg">add</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Cart Toast -->
    <transition name="toast">
      <div
        v-if="showToast"
        class="fixed bottom-24 lg:bottom-8 right-4 lg:right-8 bg-[#fbf9f8] px-6 py-4 rounded-xl border border-[#ab3500]/20 shadow-xl z-50 flex items-center gap-4"
      >
        <div class="bg-[#ab3500] text-white p-2 rounded-lg">
          <span class="material-symbols-outlined">check_circle</span>
        </div>
        <div>
          <p class="text-sm font-semibold text-gray-900">已加入購物車</p>
          <p class="text-xs text-[#594139]">商品正在等候結帳</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// --- Nav Data ---
const navItems = ref([
  { name: "menu", label: "Menu", icon: "restaurant_menu", active: true },
  { name: "recommend", label: "Recommendations", icon: "star", active: false },
  { name: "orders", label: "My Orders", icon: "receipt_long", active: false },
  { name: "ai", label: "AI Recommendations", icon: "smart_toy", active: false },
]);

const mobileNavItems = ref([
  { name: "menu", label: "Menu", icon: "restaurant_menu", active: true },
  { name: "suggest", label: "Suggest", icon: "star", active: false },
  { name: "orders", label: "Orders", icon: "receipt_long", active: false },
  { name: "service", label: "Service", icon: "notifications", active: false },
]);

// --- Category ---
const categories = [
  "全部",
  "開胃菜",
  "湯品",
  "沙拉",
  "義大利麵",
  "燉飯",
  "披薩",
  "主菜",
  "甜點",
  "飲品",
];
const selectedCategory = ref("全部");

// --- Search ---
const searchQuery = ref("");

// --- Cart ---
const cartCount = ref(0);
const showToast = ref(false);
let toastTimer = null;

const addToCart = (item) => {
  cartCount.value++;
  showToast.value = true;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    showToast.value = false;
  }, 3000);
};

const openCart = () => {
  // 接購物車 store / drawer
};

// --- Menu Items ---
const menuItems = ref([
  {
    id: 1,
    name: "波隆那肉醬義大利麵",
    description: "慢火熬煮牛肉肉醬，搭配鮮採香料",
    price: 240,
    category: "義大利麵",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBiWmtVIH-0ZN9yLg6PX997Zm4wPSUot0e7r8ulFWbA2gjCcmtvCrV_KpaVO7VHz_X5wXZbzYhcYR0vJ6FZTUXZOvz7l0IkC7xf13SZS__LcmNTtWuJBCmubmEnZGPiQiEnMvi7tefSq4T1X4Trpgi_nnWQX_OFUsQqoSmuucv8cLB_kAKspV1zIczcXpr9zfDQXHsu0bVWHnGnhaQqaIiihl8-6WfqRJ_V8cjXY8SH2kRYyVaqhlB1rJB5eqIe9tM_aESDhSuRC9wJ",
  },
  {
    id: 2,
    name: "奶油培根蛋黃義大利麵",
    description: "傳統羅馬風味，香醇蛋黃與脆培根",
    price: 260,
    category: "義大利麵",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBbM1ZG6RwC_rUuVQizgmJwMQBSdMaRLiyvK_Xplix1TQGBLrMBtXZ5fdUEhdewxdKedcNjtqvjpJHM99OkY1MCp2oTq0DLKaLBo1S6AND-d6bU8beRE8bsCzRsBlaP_-7WErJdjphmSnb5ultYxDRlx7XYjRUhp7hKPg3Qg737DGPpp2Hku1FzK0CMODE8W_v__x0BITteM4kkf9ZlaLMd1h9cA4elyFCbY6FZXKw8VaN0jdqATtHYSvkV_2ECxPr9Jwp6LB2JL8Kc",
  },
  {
    id: 3,
    name: "青醬雞肉義大利麵",
    description: "現磨羅勒青醬，鮮嫩烤雞胸肉",
    price: 260,
    category: "義大利麵",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpXLnO8pFgM5ADmObLTFhn9KsdMwYBDLRA1A6lltiIb2qJ_wNAnfcO6GUlfTM1H_0UFAMhgwbVRf-sF-0mgky8zCVpH6nSF_56MmBUERkHupPJ-mvYpGMJJLlnmHFOMXlAzZCi0vnH1NaLNmqDZ6p5L54yh4k6ioid_tuRA0ZZ6NCexkDNjreDrSytSkknRui4GDEMkvfi4ZsocbcP-EEV-t0RYQjCsY0LBvmRKZeC3aPWRvT0Ye0XzwYwDCaggnafRKbgeqR3OpDb",
  },
  {
    id: 4,
    name: "義式海鮮義大利麵",
    description: "嚴選白蝦、淡菜與深海花枝",
    price: 320,
    category: "義大利麵",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAV8ddOXvs77fSufmA6ie42c4xKiAzTLmTwY1bUGu544HdEkjnvlORyFd7ODkcP-DoM7sZqpeqTrhutvc12sJBJnugcU66n-KFq-VRfDUn63_mrpz3FBdhwEDt27Ihzrm_yvfeKa_TFhbNQuwEr6livSKyArwsLrSFaTRVoD4ebLnqLxVIoibtgEOBsoWXGgXxvbOu2iex9iihsHk1zSTNFbkXBlKic1MQjvlm3w-P9uR3moi83G_Eznsk4891RjDZ973JCh1Qb13wN",
  },
  {
    id: 5,
    name: "野菇起司燉飯",
    description: "義大利米與綜合野菇慢熬，層次豐富",
    price: 280,
    category: "燉飯",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAxNa4uM-00MVkfLkcDh1QOBqtqaSpCLbBcCV7puvG1WzlPgaMlARfYcWmZc3rsvRVkmM7oZJlS-WS4O5pfnnJJuyRQSeR8EW9J-OsNnIA8Zj5g5OSdWg8rbiPgUKajLXm9_5UrgozO4uadlmlm4Zwfmtjxw0zvrJluJ6algoQoQNug1fiamZUGfH1fauHvcTefUemOPmcsTPFvgjroDpU5WK58Ra_J8Ujq3Io62bURb498COQQA7kOHHTPaL9YtqYFZPhLFexmQCdc",
  },
  {
    id: 6,
    name: "番茄海鮮燉飯",
    description: "主廚特調紅醬，完美鎖住海鮮鮮甜",
    price: 320,
    category: "燉飯",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnUuIT6NNL5vhU_VYBUW6wwN5-NNNwI0OCHef555XRRYvdWusrHajFQXdd6YlVJuxmU7xpR_waApgCHT7DPjP6pe1ml3oK5G6SksxtiXAY-A2zDoOBk8XUREeQbmzcfgHvdxZZUzo1tJD2NqYYus1BcsyevE4VgSun8Vr1MN_28E5pXybE307WnWa6y5iKx0PNKb2pPy-FZ0LBoV2L1wXnDf4EagE_pr_TNu0SXDdh3rCrACJWVD5uV99332byOgy9rZCJVTUJwDWW",
  },
  {
    id: 7,
    name: "瑪格麗特披薩",
    description: "經典拿坡里，莫札瑞拉起司與鮮羅勒",
    price: 260,
    category: "披薩",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC2BgYaigONhajZ0M4PMskQMjzvzCOE-iU_u1Z8Ulfqzu0--4oXU1hluGZv4FYgrZYiUSEEVBjFJCNiOwggLOvUhg_8-tK2Dxl3m1uGRe7Y1Y_JTp0vW-eradtr7ukHPxGmUpLVN-1ixhYoAlWYXB_F5yezNItfiZ9qjOfGZkojh-O4_W6kuSXuujFL_5c1iK8rK6uTmBIJjUO1CbIWFnalNrBqAkrUNsv0Qe-VuhDVGEfz0aujQ_4aGWprYnN8K7v6FnM0jKw4oe99",
  },
  {
    id: 8,
    name: "義式臘腸披薩",
    description: "美式經典再進化，微辣臘腸超滿足",
    price: 280,
    category: "披薩",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCTTMQT6eIXXtPUBibFSOZ2oCkbVQU4dJDRiOtV94wNgTr4GfWfBEqarTQlQjT9Fp-omUIlVMBg-DF0R-ZFK-bW7vmxDt7t4KGgwSHkunb1yPKg4s8rjDd403y7J7f-_RvZri9geZeJdwI_j62AkC0hkooR2UvblBMfGA4yaqA1QEgTwbtXl8C45ZC4n1TIP5FW_3xx27L4sTElYOfRqEivxRHB16KRUxVCf3hiZeRDyypY7yQjH-yGCnLQZO4j5NsUPjitjwKS6W4U",
  },
]);

const filteredItems = computed(() => {
  let result = menuItems.value;

  if (selectedCategory.value !== "全部") {
    result = result.filter((item) => item.category === selectedCategory.value);
  }

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase();
    result = result.filter(
      (item) => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q),
    );
  }

  return result;
});
</script>

<style scoped>
/* Hide scrollbar for category tabs */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Toast transition */
.toast-enter-active,
.toast-leave-active {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  transform: translateY(2rem);
  opacity: 0;
}
</style>

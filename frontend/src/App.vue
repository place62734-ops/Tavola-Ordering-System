<script setup lang="ts">
// import IntroView from "../src/views/IntroView.vue";
// import { useRoute } from "vue-router";
// import { computed, onMounted, watch } from "vue";

// 取得當前路由
// const route = useRoute();

// 確保動畫完成後頁面可見
// const onAfterEnter = (e) => {
//   e.style.opacity = "1";
// };
</script>

<template>
  <main class="flex-1">
    <RouterView />
    <!-- <router-view v-slot="{ Component, route }">
      <transition name="fade" mode="out-in" @after-enter="onAfterEnter">
        <div :key="route.path" class="page-container">
          <component :is="Component" />
        </div>
      </transition>
    </router-view> -->
  </main>
</template>

<style scoped></style>

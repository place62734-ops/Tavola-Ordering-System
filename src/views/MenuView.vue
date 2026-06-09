<script setup lang="ts">
import Sidebar from "@/components/TheSidebar.vue";
</script>

<template>
  <section class="flex h-screen bg-[#f9f8f6]">
    <aside class="fixed top-0 left-0 bottom-0 w-64">
      <Sidebar />
    </aside>
    <main class="w-full overflow-y-auto lg:ml-64">
      <router-view />
    </main>
  </section>
</template>

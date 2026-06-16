import { createRouter, createWebHistory } from "vue-router";
import IntroView from "../views/IntroView.vue";
import MenuView from "../views/MenuView.vue";
import CheckoutView from "../views/CheckoutView.vue";
import OrderCompleteView from "../views/OrderCompleteView.vue";

const routes = [
  {
    path: "/", // URL 地址，使用者訪問此頁面時的路徑
    name: "Intro", // 路由名稱，可用來程式跳頁（router.push({ name: "HomePage" })）
    component: IntroView, // 對應的頁面元件，會渲染到 <router-view />
  },
  {
    path: "/menu",
    name: "Menu",
    component: MenuView,
    meta: { title: "菜單" },
  },
  {
    path: "/checkout",
    name: "Checkout",
    component: CheckoutView,
    meta: { title: "結帳" },
  },
  {
    path: "/order-complete/:id",
    name: "OrderComplete",
    component: OrderCompleteView,
    meta: { title: "訂單完成" },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_API_BASE_URL),
  routes: routes,

  // 🎯 頁面切換時永遠回到頂部
  scrollBehavior() {
    return { top: 0, behavior: "smooth" };
  },
});

export default router;

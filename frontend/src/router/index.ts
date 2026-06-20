import { createRouter, createWebHistory } from "vue-router";
import MenuView from "../views/MenuView.vue";
import CheckoutView from "../views/CheckoutView.vue";
import OrderCompleteView from "../views/OrderCompleteView.vue";

const routes = [
  {
    path: "/", // URL 地址，使用者訪問此頁面時的路徑
    name: "Menu", // 路由名稱，可用來程式跳頁（router.push({ name: "HomePage" })）
    component: MenuView, // 對應的頁面元件，會渲染到 <router-view />
    meta: { title: "菜單" },
  },
  {
    path: "/checkout",
    name: "Checkout",
    component: CheckoutView,
    meta: { title: "結帳" },
  },
  {
    path: "/orders/:id",
    name: "OrderComplete",
    component: OrderCompleteView,
    meta: { title: "訂單完成" },
  },
  {
    path: "/gemini/recommend",
    name: "GeminiRecommendation",
    component: () => import("../views/AiRecommendView.vue"),
    meta: { title: "AI 推薦" },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,

  // 🎯 頁面切換時永遠回到頂部
  scrollBehavior() {
    return { top: 0, behavior: "smooth" };
  },
});

export default router;

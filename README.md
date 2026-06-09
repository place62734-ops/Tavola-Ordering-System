# SuSuDian-Ordering-System

🍽 Restaurant Ordering System

- Vue 3 + TypeScript + Vite + Tailwind CSS + Node.js + Express + Supabase
- 本專案為前後端分離的餐廳點餐系統，提供菜單瀏覽、購物車管理、結帳流程，並整合 Gemini AI 依照使用者喜好推薦餐點。
- 前端採用 Vue 3 + TypeScript，後端使用 Node.js + Express，資料庫使用 Supabase（PostgreSQL）。

# 📌 專案功能概述

- 🛒 核心功能

- 菜單瀏覽與分類篩選
- 購物車管理（新增、修改數量、刪除）
- 結帳流程與訂單確認
- 訂單歷史查詢

- 🤖 AI 功能

- 使用者輸入喜好（例如「我想吃清淡一點」）
- Gemini AI 根據當日菜單推薦 2–3 道餐點
- 推薦結果一鍵加入購物車

# 🧱 技術架構（Tech Stack）

- 前端

- Vue 3（Composition API）
- TypeScript
- Vite
- Pinia（狀態管理）
- Vue Router
- Tailwind CSS
- Axios

- 後端

- Node.js
- Express
- TypeScript
- @google/generative-ai（Gemini API）
- @supabase/supabase-js

- 資料庫

- Supabase（PostgreSQL）

- orders 資料表：儲存訂單資料
- menu 資料表：儲存菜單品項（選用）

- 部署

- 前端：Vercel
- 後端：Railway（Docker 容器化）

# 📁 專案結構

- restaurant-ordering/
- ├── frontend/
- │ ├── public/
- │ └── src/
- │ ├── assets/
- │ ├── components/
- │ │ ├── MenuItem.vue
- │ │ ├── CartDrawer.vue
- │ │ └── AiRecommend.vue # AI 推薦元件
- │ ├── views/
- │ │ ├── MenuView.vue # 菜單頁
- │ │ ├── CartView.vue # 購物車頁
- │ │ └── CheckoutView.vue # 結帳頁
- │ ├── stores/
- │ │ ├── cart.ts # 購物車狀態
- │ │ └── order.ts # 訂單狀態
- │ ├── composables/
- │ │ ├── useCart.ts # 購物車邏輯
- │ │ └── useAI.ts # AI 推薦 API 呼叫
- │ ├── services/
- │ │ └── api.ts # axios 封裝
- │ ├── router/
- │ │ └── index.ts
- │ ├── types/
- │ │ └── index.ts # MenuItem、Order 等型別定義
- │ ├── App.vue
- │ └── main.ts
- │
- └── backend/
- ├── src/
- │ ├── routes/
- │ │ ├── menu.ts # GET /menu
- │ │ ├── orders.ts # POST /orders
- │ │ └── ai.ts # POST /ai/recommend
- │ ├── controllers/
- │ │ ├── menuController.ts
- │ │ ├── orderController.ts
- │ │ └── aiController.ts
- │ ├── services/
- │ │ ├── geminiService.ts # Gemini AI 推薦邏輯
- │ │ └── orderService.ts # Supabase 訂單寫入
- │ ├── middleware/
- │ │ └── cors.ts
- │ ├── data/
- │ │ └── menu.json # 菜單假資料
- │ └── index.ts
- ├── .env
- └── Dockerfile

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

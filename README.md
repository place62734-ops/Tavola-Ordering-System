# Restaurant Ordering System

# 🍝 TAVOLA｜義式餐廳線上點餐系統

- Vue 3 + TypeScript + Vite + Tailwind CSS + Node.js + Express + Supabase
- 本專案為前後端分離的餐廳點餐系統，提供菜單瀏覽、購物車管理、結帳流程。
- 前端採用 Vue 3 + TypeScript，後端使用 Node.js + Express，資料庫使用 Supabase（PostgreSQL）。

# 📌 專案功能概述

## 🛒 核心功能

- 菜單瀏覽與分類篩選
- 購物車管理（新增、修改數量、刪除）
- 結帳流程與訂單確認

## 🧱 技術架構（Tech Stack）

### 前端

- Vue 3（Composition API）
- TypeScript
- Vite
- Pinia（狀態管理）
- Vue Router
- Tailwind CSS
- Axios

### 後端

- Node.js
- Express
- TypeScript
- @supabase/supabase-js
- dotenv

### 資料庫

- **Supabase（PostgreSQL）**
  - `menu_items`：菜單品項
  - `orders`：訂單記錄

### 部署

- 前端：Vercel
- 後端：Render（Docker 容器化）

---

## 🗂️ 專案結構

```
Tavola-Ordering-System/
├── frontend/                   # Vue 3 前端
│   ├── public/                 # 靜態資源
│   └── src/                    # 專案主要程式碼
│   │   ├── assets/
│   │   ├── views/
│   │   │   ├── MenuView.vue        # 菜單主頁面
│   │   │   ├── CheckoutView.vue    # 結帳頁面
│   │   ├── components/
│   │   │   └── OrderCompleteView.vue # 訂單完成頁面
│   │   │   ├── CartDrawer.vue      # 購物車抽屜
│   │   │   └── AiRecommend.vue     # AI 推薦元件（開發中）
│   │   ├── stores/
│   │   │   └── cart.ts             # Pinia 購物車 store
│   │   ├── routes/
│   │   │   └── index.ts            # 路由定義
│   │   ├── composables/
│   │   │   ├── useMenu.ts          # 菜單資料抓取
│   │   │   └── useOrder.ts         # 訂單提交
│   │   ├── services/
│   │   │   ├── api.ts              # axios instance
│   │   │   ├── menuService.ts      # GET /menu
│   │   │   └── orderService.ts     # POST /orders、GET /orders/:id
│   │   ├── types/
│   │   │   └── index.ts            # 共用 TypeScript 型別定義
│   │   ├── App.vue
│   │   └── main.ts
│   └── index.html
│
└── backend/                    # Express 後端
    ├── src/
    │   ├── routes/
    │   │   └── index.ts            # 路由定義
    │   ├── controllers/
    │   │   ├── menuController.ts   # 菜單邏輯
    │   │   └── orderController.ts  # 訂單邏輯
    │   ├── services/
    │   │   ├── menuService.ts      # 菜單邏輯
    │   │   └── orderService.ts     # 訂單邏輯
    │   ├── types/
    │   │   └── index.ts            # 共用 TypeScript 型別定義
    │   └── index.ts                # 伺服器入口
    └── Dockerfile
```

---

## 🔌 API 路由

| Method | Path          | 說明             |
| ------ | ------------- | ---------------- |
| GET    | `/menu`       | 取得所有菜單品項 |
| GET    | `/orders`     | 取得所有訂單     |
| GET    | `/orders/:id` | 取得單一訂單     |
| POST   | `/orders`     | 建立新訂單       |

---

## 🚀 本機啟動

### 前端

```bash
cd frontend
npm install
npm run dev
```

### 後端

```bash
cd backend
npm install
npm run dev
```

### 後端（Docker）

```bash
cd backend
docker build -t tavola-backend .
docker run -p 3000:3000 --env-file .env tavola-backend
```

---

## 🔮 後續規劃

- [ ] AI 推薦：輸入喜好描述，由 Gemini API 從菜單中推薦菜色
- [ ] LinePay 付款整合
- [ ] 預約取貨時段選擇

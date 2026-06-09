# SuSuDian-Ordering-System

🍽 Restaurant Ordering System
Vue 3 + TypeScript + Vite + Tailwind CSS + Node.js + Express + Supabase
本專案為前後端分離的餐廳點餐系統，提供菜單瀏覽、購物車管理、結帳流程，並整合 Gemini AI 依照使用者喜好推薦餐點。
前端採用 Vue 3 + TypeScript，後端使用 Node.js + Express，資料庫使用 Supabase（PostgreSQL）。

# 📌 專案功能概述

🛒 核心功能

菜單瀏覽與分類篩選
購物車管理（新增、修改數量、刪除）
結帳流程與訂單確認
訂單歷史查詢

🤖 AI 功能

使用者輸入喜好（例如「我想吃清淡一點」）
Gemini AI 根據當日菜單推薦 2–3 道餐點
推薦結果一鍵加入購物車

# 🧱 技術架構（Tech Stack）

前端

Vue 3（Composition API）
TypeScript
Vite
Pinia（狀態管理）
Vue Router
Tailwind CSS
Axios

後端

Node.js
Express
TypeScript
@google/generative-ai（Gemini API）
@supabase/supabase-js

資料庫

Supabase（PostgreSQL）

orders 資料表：儲存訂單資料
menu 資料表：儲存菜單品項（選用）

部署

前端：Vercel
後端：Railway（Docker 容器化）

# 📁 專案結構

restaurant-ordering/
├── frontend/
│ ├── public/
│ └── src/
│ ├── assets/
│ ├── components/
│ │ ├── MenuItem.vue
│ │ ├── CartDrawer.vue
│ │ └── AiRecommend.vue # AI 推薦元件
│ ├── views/
│ │ ├── MenuView.vue # 菜單頁
│ │ ├── CartView.vue # 購物車頁
│ │ └── CheckoutView.vue # 結帳頁
│ ├── stores/
│ │ ├── cart.ts # 購物車狀態
│ │ └── order.ts # 訂單狀態
│ ├── composables/
│ │ ├── useCart.ts # 購物車邏輯
│ │ └── useAI.ts # AI 推薦 API 呼叫
│ ├── services/
│ │ └── api.ts # axios 封裝
│ ├── router/
│ │ └── index.ts
│ ├── types/
│ │ └── index.ts # MenuItem、Order 等型別定義
│ ├── App.vue
│ └── main.ts
│
└── backend/
├── src/
│ ├── routes/
│ │ ├── menu.ts # GET /menu
│ │ ├── orders.ts # POST /orders
│ │ └── ai.ts # POST /ai/recommend
│ ├── controllers/
│ │ ├── menuController.ts
│ │ ├── orderController.ts
│ │ └── aiController.ts
│ ├── services/
│ │ ├── geminiService.ts # Gemini AI 推薦邏輯
│ │ └── orderService.ts # Supabase 訂單寫入
│ ├── middleware/
│ │ └── cors.ts
│ ├── data/
│ │ └── menu.json # 菜單假資料
│ └── index.ts
├── .env
└── Dockerfile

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

### 每天開發流程 (每次開發都要做)

-說明: 切換到分支 → 在自己本機完成修改 → commit → push 自己的分支到遠端（線上）

- git branch
- git checkout issue/編號
- git add .
- git commit -m "fix: 修正測驗頁面跳轉錯誤" (範例)
- git push origin issue/編號

---

### 如何開 issue (以此方法為主)

1. 開 issue 接票
2. 右下角 create branch（名稱 issue/編號）
3. git fetch origin 　　 git checkout issue/4
4. 更新檔案
5. git add .
6. git commit
7. git push origin issue/編號
8. 去 github 上面點選 compare & pull request
9. Add a description，寫 close #選擇 issue
10. create pull request
11. 等大家 review（去 files changed）
12. 等大家看完就可以 Rebase and merge
13. 按完記得去按 git graph 有沒有
14. 最後 git fetch

---

## 命名規則（Naming Conventions）

| 類型                  | 命名規則   | 範例                 |
| --------------------- | ---------- | -------------------- |
| HTML / CSS / Tailwind | kebab-case | `product-card`       |
| TypeScript 變數       | camelCase  | `productName`        |
| Vue Component         | PascalCase | `CoffeeCard.vue`     |
| Assets（圖片/字體）   | kebab-case | `ethiopia-beans.jpg` |

---

## RWD 標準（Responsive Design）

| 裝置    | px       | Tailwind Class |
| ------- | -------- | -------------- |
| Desktop | ≥ 1024px | lg:            |
| Tablet  | ≥ 768px  | md:            |
| Mobile  | < 768px  | base           |

---

## Git Commit 規範

| 前綴      | 用途                   |
| --------- | ---------------------- |
| feat:     | 新功能                 |
| fix:      | 修 bug                 |
| docs:     | 文件更新               |
| style:    | 格式調整（不影響邏輯） |
| refactor: | 程式重構               |
| perf:     | 效能優化               |
| test:     | 測試新增或修改         |
| build:    | 打包 / CI / config     |
| chore:    | 雜項（套件、工具更新） |

範例：
feat: 新增商品列表 API 串接
fix: 修正 Coffee ID 測驗頁面跳轉錯誤
style: 調整首頁排版間距

# Restaurant Ordering System

- Vue 3 + TypeScript + Vite + Tailwind CSS + Node.js + Express + Supabase
- 本專案為前後端分離的餐廳點餐系統，提供菜單瀏覽、購物車管理、結帳流程。
- 前端採用 Vue 3 + TypeScript，後端使用 Node.js + Express，資料庫使用 Supabase（PostgreSQL）。

# 📌 專案功能概述

- 🛒 核心功能

- 菜單瀏覽與分類篩選
- 購物車管理（新增、修改數量、刪除）
- 結帳流程與訂單確認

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
- @supabase/supabase-js

- 資料庫

- Supabase（PostgreSQL）

- orders 資料表：儲存訂單資料
- menu_items 資料表：儲存菜單品項

- 部署

- 前端：Vercel
- 後端：Railway（Docker 容器化）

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

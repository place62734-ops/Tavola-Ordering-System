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

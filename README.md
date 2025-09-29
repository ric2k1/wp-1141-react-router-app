# React Router 教學範例

這是一個展示 React Router 各種功能的教學應用程式，適合用於學習和教學 React Router 的核心概念。

## 功能特色

### 🚀 基本路由

- 使用 `Routes` 和 `Route` 組件設置基本路由
- 展示頁面間的導航功能

### 🔗 動態路由

- 使用 URL 參數 (`:id`) 創建動態路由
- 展示 `useParams()` hook 的使用方式

### 🏗️ 嵌套路由

- 展示多層級路由結構
- 使用 `<Outlet />` 渲染子路由內容

### 🧭 程式化導航

- 使用 `useNavigate()` hook 進行程式化導航
- 展示前進、後退和指定路徑導航

### 🔍 查詢參數

- 使用 `useSearchParams()` hook 管理 URL 查詢參數
- 展示不重新載入頁面的狀態更新

### 🚫 404 處理

- 使用 `path="*"` 捕獲未匹配的路由
- 提供友好的錯誤頁面

## 專案結構

```
src/
├── components/          # 可重用的組件
├── layouts/            # 布局組件
│   ├── Layout.tsx      # 主要布局組件
│   └── Layout.css      # 布局樣式
├── pages/              # 頁面組件
│   ├── Home.tsx        # 首頁
│   ├── About.tsx       # 關於我們
│   ├── Products.tsx    # 商品列表
│   ├── ProductDetail.tsx # 商品詳情
│   ├── Contact.tsx    # 聯絡我們
│   └── NotFound.tsx     # 404 頁面
├── App.tsx             # 主應用組件（路由配置）
├── main.tsx            # 應用入口點
└── index.css           # 全域樣式
```

## 安裝和運行

1. 安裝依賴：

```bash
npm install
```

2. 啟動開發服務器：

```bash
npm run dev
```

3. 在瀏覽器中打開 `http://localhost:3000`

## 教學重點

### 1. 基本路由設置

```tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
</Routes>
```

### 2. 動態路由

```tsx
<Route path="/products/:id" element={<ProductDetail />} />;

// 在組件中使用
const { id } = useParams<{ id: string }>();
```

### 3. 嵌套路由

```tsx
<Route path="/products/:id/*" element={<ProductDetail />}>
  <Route path="reviews" element={<Reviews />} />
  <Route path="specs" element={<Specs />} />
</Route>

// 在父組件中使用
<Outlet />
```

### 4. 程式化導航

```tsx
const navigate = useNavigate();

// 導航到指定路徑
navigate("/products");

// 返回上一頁
navigate(-1);

// 前進一頁
navigate(1);
```

### 5. 查詢參數

```tsx
const [searchParams, setSearchParams] = useSearchParams();

// 讀取參數
const tab = searchParams.get("tab");

// 更新參數
setSearchParams({ tab: "form" });
```

### 6. 導航組件

```tsx
import { Link } from 'react-router-dom'

<Link to="/products">商品</Link>
<Link to="/products/123">商品詳情</Link>
```

## 技術棧

- **React 18** - 前端框架
- **TypeScript** - 類型安全
- **React Router v6** - 路由管理
- **Vite** - 構建工具
- **CSS3** - 樣式設計

## 學習目標

通過這個範例，學生可以學習到：

1. ✅ React Router 的基本概念和設置
2. ✅ 路由配置和導航組件的使用
3. ✅ 動態路由和參數傳遞
4. ✅ 嵌套路由的實現方式
5. ✅ 程式化導航的使用場景
6. ✅ 查詢參數的管理
7. ✅ 404 頁面的處理
8. ✅ 響應式設計和用戶體驗

這個專案提供了完整的 React Router 學習環境，適合初學者理解路由概念，也適合進階學習者參考最佳實踐。


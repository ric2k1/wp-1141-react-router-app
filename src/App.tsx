import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Debug from './pages/Debug'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* 基本路由 */}
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="contact" element={<Contact />} />
        <Route path="debug" element={<Debug />} />
        
        {/* 動態路由 - 使用參數 */}
        <Route path="products/:id" element={<ProductDetail />}>
          {/* 嵌套路由範例 */}
          <Route path="reviews" element={<div className="page"><h2>商品評論</h2><p>這裡是商品評論內容</p></div>} />
          <Route path="specs" element={<div className="page"><h2>商品規格</h2><p>這裡是商品規格內容</p></div>} />
        </Route>
        
        {/* 404 頁面 - 必須放在最後 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App


import { Link } from 'react-router-dom'

const Home: React.FC = () => {
  return (
    <div className="page">
      <h1>歡迎來到 React Router 教學範例</h1>
      <p>這是一個展示 React Router 各種功能的教學應用程式。</p>
      
      <div className="feature-grid">
        <div className="feature-card">
          <h3>基本路由</h3>
          <p>學習如何使用 Routes 和 Route 組件來設置基本路由。</p>
          <Link to="/about" className="btn">查看關於我們</Link>
        </div>
        
        <div className="feature-card">
          <h3>動態路由</h3>
          <p>學習如何使用 URL 參數來創建動態路由。</p>
          <Link to="/products" className="btn">查看商品列表</Link>
        </div>
        
        <div className="feature-card">
          <h3>程式化導航</h3>
          <p>學習如何使用 useNavigate hook 進行程式化導航。</p>
          <Link to="/contact" className="btn">聯絡我們</Link>
        </div>
      </div>
    </div>
  )
}

export default Home


import { useNavigate } from 'react-router-dom'

const About: React.FC = () => {
  const navigate = useNavigate()

  const handleGoBack = () => {
    navigate(-1) // 返回上一頁
  }

  const handleGoToProducts = () => {
    navigate('/products') // 導航到商品頁面
  }

  return (
    <div className="page">
      <h1>關於我們</h1>
      <p>這個頁面展示了 React Router 的基本路由功能。</p>
      
      <div className="content">
        <h2>React Router 主要功能：</h2>
        <ul>
          <li><strong>聲明式路由：</strong>使用 JSX 語法定義路由</li>
          <li><strong>動態路由：</strong>支援 URL 參數和查詢字串</li>
          <li><strong>嵌套路由：</strong>支援多層級的路由結構</li>
          <li><strong>程式化導航：</strong>使用 hooks 進行導航</li>
          <li><strong>路由守衛：</strong>控制頁面訪問權限</li>
        </ul>
        
        <div className="demo-buttons">
          <button onClick={handleGoBack} className="btn">
            返回上一頁 (navigate(-1))
          </button>
          <button onClick={handleGoToProducts} className="btn">
            前往商品頁面 (navigate('/products'))
          </button>
        </div>
      </div>
    </div>
  )
}

export default About


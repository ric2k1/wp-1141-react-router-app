import { Link } from 'react-router-dom'

const NotFound: React.FC = () => {
  return (
    <div className="page not-found">
      <h1>404 - 頁面不存在</h1>
      <p>抱歉，您訪問的頁面不存在。</p>
      <div className="not-found-content">
        <p>可能的原因：</p>
        <ul>
          <li>URL 輸入錯誤</li>
          <li>頁面已被移動或刪除</li>
          <li>您沒有訪問權限</li>
        </ul>
        
        <div className="actions">
          <Link to="/" className="btn">返回首頁</Link>
          <Link to="/products" className="btn">查看商品</Link>
        </div>
      </div>
      
      <div className="routing-info">
        <h3>404 頁面說明：</h3>
        <p>使用 <code>path="*"</code> 來捕獲所有未匹配的路由，這必須放在路由配置的最後。</p>
      </div>
    </div>
  )
}

export default NotFound


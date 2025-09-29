import { Link } from 'react-router-dom'

const Products: React.FC = () => {
  const products = [
    { id: 1, name: 'iPhone 15', price: 29900, description: '最新款 iPhone' },
    { id: 2, name: 'MacBook Pro', price: 59900, description: '專業級筆記型電腦' },
    { id: 3, name: 'iPad Air', price: 18900, description: '輕薄平板電腦' },
    { id: 4, name: 'AirPods Pro', price: 7490, description: '主動降噪耳機' }
  ]

  return (
    <div className="page">
      <h1>商品列表</h1>
      <p>這個頁面展示了動態路由的使用方式。點擊商品可以查看詳細資訊。</p>
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="price">NT$ {product.price.toLocaleString()}</p>
            <p className="description">{product.description}</p>
            <Link 
              to={`/products/${product.id}`} 
              className="btn"
            >
              查看詳情
            </Link>
          </div>
        ))}
      </div>
      
      <div className="routing-info">
        <h3>路由說明：</h3>
        <p>每個商品連結都使用動態路由：<code>/products/:id</code></p>
        <p>在商品詳情頁面中，我們可以使用 <code>useParams()</code> hook 來取得 URL 參數。</p>
      </div>
    </div>
  )
}

export default Products


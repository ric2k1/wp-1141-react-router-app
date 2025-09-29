import { useParams, Link, Outlet, useLocation } from 'react-router-dom'

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  
  const products = [
    { id: 1, name: 'iPhone 15', price: 29900, description: '最新款 iPhone，搭載 A17 Pro 晶片' },
    { id: 2, name: 'MacBook Pro', price: 59900, description: '專業級筆記型電腦，M3 晶片' },
    { id: 3, name: 'iPad Air', price: 18900, description: '輕薄平板電腦，M2 晶片' },
    { id: 4, name: 'AirPods Pro', price: 7490, description: '主動降噪耳機，空間音訊' }
  ]

  const product = products.find(p => p.id === parseInt(id || '0'))

  if (!product) {
    return (
      <div className="page">
        <h1>商品不存在</h1>
        <p>找不到 ID 為 {id} 的商品。</p>
        <Link to="/products" className="btn">返回商品列表</Link>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="breadcrumb">
        <Link to="/">首頁</Link> &gt; 
        <Link to="/products">商品</Link> &gt; 
        <span>{product.name}</span>
      </div>
      
      <h1>{product.name}</h1>
      <div className="product-detail">
        <div className="product-info">
          <p className="price">NT$ {product.price.toLocaleString()}</p>
          <p className="description">{product.description}</p>
        </div>
        
        <div className="product-tabs">
          <Link 
            to={`/products/${id}`} 
            className={location.pathname === `/products/${id}` ? 'active' : ''}
          >
            基本資訊
          </Link>
          <Link 
            to={`/products/${id}/reviews`} 
            className={location.pathname === `/products/${id}/reviews` ? 'active' : ''}
          >
            評論
          </Link>
          <Link 
            to={`/products/${id}/specs`} 
            className={location.pathname === `/products/${id}/specs` ? 'active' : ''}
          >
            規格
          </Link>
        </div>
        
        <div className="tab-content">
          <Outlet />
          {location.pathname === `/products/${id}` && (
            <div>
              <h3>基本資訊</h3>
              <p>這是商品的基本資訊頁面。</p>
              <p>使用 <code>useParams()</code> 取得的商品 ID: <strong>{id}</strong></p>
            </div>
          )}
        </div>
      </div>
      
      <div className="routing-info">
        <h3>嵌套路由說明：</h3>
        <p>這個頁面展示了嵌套路由的使用：</p>
        <ul>
          <li>主路由：<code>/products/:id</code></li>
          <li>子路由：<code>/products/:id/reviews</code> 和 <code>/products/:id/specs</code></li>
          <li>使用 <code>&lt;Outlet /&gt;</code> 來渲染子路由內容</li>
        </ul>
      </div>
    </div>
  )
}

export default ProductDetail


import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const Contact: React.FC = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 模擬表單提交
    alert('表單已提交！')
    navigate('/')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const updateSearchParams = (key: string, value: string) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev)
      if (value) {
        newParams.set(key, value)
      } else {
        newParams.delete(key)
      }
      return newParams
    })
  }

  return (
    <div className="page">
      <h1>聯絡我們</h1>
      <p>這個頁面展示了 React Router 的查詢參數功能。</p>
      
      <div className="contact-content">
        <div className="search-params-demo">
          <h3>查詢參數示範</h3>
          <p>當前 URL 查詢參數：</p>
          <div className="search-params">
            <button 
              onClick={() => updateSearchParams('tab', 'form')}
              className={searchParams.get('tab') === 'form' ? 'active' : ''}
            >
              表單
            </button>
            <button 
              onClick={() => updateSearchParams('tab', 'info')}
              className={searchParams.get('tab') === 'info' ? 'active' : ''}
            >
              資訊
            </button>
            <button 
              onClick={() => updateSearchParams('tab', 'map')}
              className={searchParams.get('tab') === 'map' ? 'active' : ''}
            >
              地圖
            </button>
          </div>
          
          {searchParams.get('tab') === 'form' && (
            <form onSubmit={handleSubmit} className="contact-form">
              <h4>聯絡表單</h4>
              <div className="form-group">
                <label htmlFor="name">姓名：</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">電子郵件：</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">訊息：</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  required
                />
              </div>
              <button type="submit" className="btn">提交</button>
            </form>
          )}
          
          {searchParams.get('tab') === 'info' && (
            <div className="contact-info">
              <h4>聯絡資訊</h4>
              <p>電話：02-1234-5678</p>
              <p>電子郵件：contact@example.com</p>
              <p>地址：台北市信義區信義路五段7號</p>
            </div>
          )}
          
          {searchParams.get('tab') === 'map' && (
            <div className="map-placeholder">
              <h4>地圖</h4>
              <div className="map-demo">
                <p>這裡會顯示地圖</p>
                <p>使用 <code>useSearchParams()</code> hook 來管理 URL 查詢參數</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="routing-info">
          <h3>查詢參數說明：</h3>
          <p>使用 <code>useSearchParams()</code> hook 來：</p>
          <ul>
            <li>讀取 URL 查詢參數</li>
            <li>更新查詢參數而不重新載入頁面</li>
            <li>保持瀏覽器歷史記錄</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Contact


import { Link, Outlet, useLocation } from 'react-router-dom'
import './Layout.css'

interface LayoutProps {
  children?: React.ReactNode
}

const Layout: React.FC<LayoutProps> = () => {
  const location = useLocation()

  return (
    <div className="layout">
      <header className="header">
        <nav className="nav">
          <div className="nav-brand">
            <Link to="/">React Router 教學</Link>
          </div>
          <ul className="nav-links">
            <li>
              <Link 
                to="/" 
                className={location.pathname === '/' ? 'active' : ''}
              >
                首頁
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className={location.pathname === '/about' ? 'active' : ''}
              >
                關於我們
              </Link>
            </li>
            <li>
              <Link 
                to="/products" 
                className={location.pathname.startsWith('/products') ? 'active' : ''}
              >
                商品
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className={location.pathname === '/contact' ? 'active' : ''}
              >
                聯絡我們
              </Link>
            </li>
            <li>
              <Link 
                to="/debug" 
                className={location.pathname === '/debug' ? 'active' : ''}
              >
                調試
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      
      <main className="main">
        <Outlet />
      </main>
      
      <footer className="footer">
        <p>&copy; 2024 React Router 教學範例</p>
      </footer>
    </div>
  )
}

export default Layout

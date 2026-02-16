import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import './AdminLayout.css'

const AdminLayout = ({ children }) => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/admin')
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2 className="admin-logo">
            D<span>.</span>B
          </h2>
          <p className="admin-subtitle">Admin Portal</p>
        </div>

        <nav className="admin-nav">
          <NavLink to="/admin/dashboard" className="admin-nav-link">
            <span className="admin-nav-icon">📊</span>
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/admin/products" className="admin-nav-link">
            <span className="admin-nav-icon">📦</span>
            <span>Products</span>
          </NavLink>
          <NavLink to="/admin/blog" className="admin-nav-link">
            <span className="admin-nav-icon">📝</span>
            <span>Blog Posts</span>
          </NavLink>
          <NavLink to="/admin/messages" className="admin-nav-link">
            <span className="admin-nav-icon">💬</span>
            <span>Messages</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user">
            <div className="admin-user-avatar">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
            <div className="admin-user-info">
              <div className="admin-user-email">{user?.email}</div>
              <button onClick={handleLogout} className="admin-logout-btn">
                Logout →
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {children}
      </main>
    </div>
  )
}

export default AdminLayout
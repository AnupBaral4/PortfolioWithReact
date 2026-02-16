import { useState, useEffect } from 'react'
import AdminLayout from '../../components/admin/AdminLayout'
import { db } from '../../utils/supabase'
import './Dashboard.css'

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    posts: 0,
    messages: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
  try {
    const [products, posts, messages] = await Promise.all([
      db.getProducts(),
      db.getPosts(),
      supabase.from('messages').select('*')
    ])

    setStats({
      products: products?.length || 0,
      posts: posts?.length || 0,
      messages: messages.data?.length || 0
    })
  } catch (error) {
    console.error('Error loading stats:', error)
  } finally {
    setLoading(false)
  }
}

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1 className="admin-title">Dashboard</h1>
        <p className="admin-description">Welcome to your cosmic content management system</p>
      </div>

      {loading ? (
        <div className="dashboard-loading">
          Loading stats...
        </div>
      ) : (
        <div className="dashboard-stats">
          {/* Products Card */}
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-number">{stats.products}</div>
            <div className="stat-label">Products</div>
          </div>

          {/* Blog Posts Card */}
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <div className="stat-number">{stats.posts}</div>
            <div className="stat-label">Blog Posts</div>
          </div>

          {/* Messages Card */}
          <div className="stat-card">
            <div className="stat-icon">💬</div>
            <div className="stat-number">{stats.messages}</div>
            <div className="stat-label">Messages</div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="dashboard-actions">
        <h2 className="actions-title">Quick Actions</h2>
        <div className="actions-buttons">
          <a href="/admin/products/new" className="admin-btn">
            + New Product
          </a>
          <a href="/admin/blog/new" className="admin-btn admin-btn-secondary">
            + New Blog Post
          </a>
        </div>
      </div>
    </AdminLayout>
  )
}

export default Dashboard
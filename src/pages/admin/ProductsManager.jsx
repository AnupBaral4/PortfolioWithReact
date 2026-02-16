import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../../components/admin/AdminLayout'
import { db, supabase } from '../../utils/supabase'
import './ProductsManager.css'

const ProductsManager = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const data = await db.getProducts()
      setProducts(data || [])
    } catch (error) {
      console.error('Error loading products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)

      if (error) throw error

      loadProducts()
      alert('Product deleted successfully!')
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Failed to delete product')
    }
  }

  return (
    <AdminLayout>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Products</h1>
          <p className="admin-description">Manage your portfolio projects</p>
        </div>
        <button 
          onClick={() => navigate('/admin/products/new')}
          className="admin-btn"
        >
          + Add New Product
        </button>
      </div>

      {loading ? (
        <div className="products-loading">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="products-empty">
          <div className="empty-icon">📦</div>
          <h3>No products yet</h3>
          <p>Create your first project to showcase your work</p>
          <button 
            onClick={() => navigate('/admin/products/new')}
            className="admin-btn"
          >
            + Add Your First Product
          </button>
        </div>
      ) : (
        <div className="products-list">
          {products.map((product) => (
            <div key={product.id} className="product-item">
              <div className="product-info">
                <div className="product-status">
                  <span className={`status-badge status-${product.status}`}>
                    {product.status === 'live' && '● Live'}
                    {product.status === 'building' && '◈ Building'}
                    {product.status === 'planned' && '○ Planned'}
                  </span>
                </div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <div className="product-tags">
                  {product.tech_tags?.map((tag, i) => (
                    <span key={i} className="product-tag">{tag}</span>
                  ))}
                </div>
                <div className="product-links">
                  {product.demo_url && (
                    <a href={product.demo_url} target="_blank" rel="noopener noreferrer" className="product-link">
                      🌐 Demo
                    </a>
                  )}
                  {product.github_url && (
                    <a href={product.github_url} target="_blank" rel="noopener noreferrer" className="product-link">
                      💻 GitHub
                    </a>
                  )}
                </div>
              </div>
              <div className="product-actions">
                <button 
                  onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                  className="action-btn action-edit"
                >
                  ✏️ Edit
                </button>
                <button 
                  onClick={() => handleDelete(product.id, product.name)}
                  className="action-btn action-delete"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}

export default ProductsManager
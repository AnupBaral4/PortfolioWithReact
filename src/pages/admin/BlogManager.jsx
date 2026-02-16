import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../../components/admin/AdminLayout'
import { supabase } from '../../utils/supabase'
import './BlogManager.css'

const BlogManager = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, published, draft
  const navigate = useNavigate()

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      let query = supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })

      const { data, error } = await query

      if (error) throw error
      setPosts(data || [])
    } catch (error) {
      console.error('Error loading posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, title) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return

    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id)

      if (error) throw error

      loadPosts()
      alert('Post deleted successfully!')
    } catch (error) {
      console.error('Error deleting post:', error)
      alert('Failed to delete post')
    }
  }

  const togglePublish = async (post) => {
    try {
      const { error } = await supabase
        .from('posts')
        .update({ published: !post.published })
        .eq('id', post.id)

      if (error) throw error

      loadPosts()
      alert(`Post ${!post.published ? 'published' : 'unpublished'} successfully!`)
    } catch (error) {
      console.error('Error toggling publish:', error)
      alert('Failed to update post')
    }
  }

  const filteredPosts = posts.filter(post => {
    if (filter === 'published') return post.published
    if (filter === 'draft') return !post.published
    return true
  })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <AdminLayout>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Blog Posts</h1>
          <p className="admin-description">Manage your journal entries</p>
        </div>
        <button 
          onClick={() => navigate('/admin/blog/new')}
          className="admin-btn"
        >
          + Write New Post
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="blog-filters">
        <button 
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >
          All ({posts.length})
        </button>
        <button 
          className={filter === 'published' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('published')}
        >
          Published ({posts.filter(p => p.published).length})
        </button>
        <button 
          className={filter === 'draft' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('draft')}
        >
          Drafts ({posts.filter(p => !p.published).length})
        </button>
      </div>

      {loading ? (
        <div className="blog-loading">Loading posts...</div>
      ) : filteredPosts.length === 0 ? (
        <div className="blog-empty">
          <div className="empty-icon">📝</div>
          <h3>{filter === 'all' ? 'No posts yet' : `No ${filter} posts`}</h3>
          <p>Start writing your first blog post to share your thoughts</p>
          <button 
            onClick={() => navigate('/admin/blog/new')}
            className="admin-btn"
          >
            + Write Your First Post
          </button>
        </div>
      ) : (
        <div className="blog-list">
          {filteredPosts.map((post) => (
            <div key={post.id} className="blog-item">
              <div className="blog-info">
                <div className="blog-meta">
                  <span className={`publish-badge ${post.published ? 'published' : 'draft'}`}>
                    {post.published ? '✓ Published' : '○ Draft'}
                  </span>
                  <span className="blog-date">{formatDate(post.created_at)}</span>
                </div>
                <h3 className="blog-title">{post.title}</h3>
                {post.excerpt && <p className="blog-excerpt">{post.excerpt}</p>}
              </div>
              <div className="blog-actions">
                <button 
                  onClick={() => togglePublish(post)}
                  className="action-btn action-toggle"
                  title={post.published ? 'Unpublish' : 'Publish'}
                >
                  {post.published ? '👁️ Unpublish' : '🚀 Publish'}
                </button>
                <button 
                  onClick={() => navigate(`/admin/blog/edit/${post.id}`)}
                  className="action-btn action-edit"
                >
                  ✏️ Edit
                </button>
                <button 
                  onClick={() => handleDelete(post.id, post.title)}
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

export default BlogManager
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '../../components/admin/AdminLayout'
import { supabase } from '../../utils/supabase'
import './BlogForm.css'

const BlogForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    published: false
  })

  useEffect(() => {
    if (isEdit) {
      loadPost()
    }
  }, [id])

  const loadPost = async () => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      setFormData(data)
    } catch (error) {
      console.error('Error loading post:', error)
      alert('Failed to load post')
      navigate('/admin/blog')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }))

    // Auto-generate slug from title
    if (name === 'title' && !isEdit) {
      const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      setFormData(prev => ({ ...prev, slug }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      if (isEdit) {
        const { error } = await supabase
          .from('posts')
          .update(formData)
          .eq('id', id)

        if (error) throw error
        alert('Post updated successfully!')
      } else {
        const { error } = await supabase
          .from('posts')
          .insert([formData])

        if (error) throw error
        alert('Post created successfully!')
      }

      navigate('/admin/blog')
    } catch (error) {
      console.error('Error saving post:', error)
      alert('Failed to save post: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const renderMarkdown = (text) => {
    // Simple markdown renderer for preview
    return text
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/\n/gim, '<br>')
  }

  if (loading) {
    return (
      <AdminLayout>
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-mid)' }}>
          Loading post...
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">{isEdit ? 'Edit' : 'Write'} Post</h1>
          <p className="admin-description">
            {isEdit ? 'Update your blog post' : 'Share your thoughts with the world'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="admin-btn admin-btn-secondary"
          >
            {showPreview ? '✏️ Edit' : '👁️ Preview'}
          </button>
        </div>
      </div>

      {showPreview ? (
        // Preview Mode
        <div className="blog-preview">
          <div className="preview-header">
            <h1 className="preview-title">{formData.title || 'Untitled Post'}</h1>
            {formData.excerpt && (
              <p className="preview-excerpt">{formData.excerpt}</p>
            )}
          </div>
          <div 
            className="preview-content"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(formData.content) }}
          />
          <button 
            onClick={() => setShowPreview(false)}
            className="admin-btn"
            style={{ marginTop: '32px' }}
          >
            ← Back to Editing
          </button>
        </div>
      ) : (
        // Edit Mode
        <form onSubmit={handleSubmit} className="blog-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Building Without Noise"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="slug">Slug *</label>
              <input
                type="text"
                id="slug"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="building-without-noise"
                required
              />
              <small>URL-friendly version</small>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="excerpt">Excerpt</label>
            <textarea
              id="excerpt"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="A short preview of your post..."
              rows="2"
            />
            <small>Brief description shown in listings</small>
          </div>

          <div className="form-group">
            <label htmlFor="content">Content (Markdown) *</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="# Your Post Title

Write your content here using **markdown** formatting.

## Subheading

- List item 1
- List item 2

You can use *italic*, **bold**, and more!"
              rows="20"
              required
              className="markdown-editor"
            />
            <small>
              Supports markdown: **bold**, *italic*, # headings, - lists
            </small>
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="published"
                checked={formData.published}
                onChange={handleChange}
              />
              <span>Publish immediately</span>
            </label>
            <small>Uncheck to save as draft</small>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/admin/blog')}
              className="admin-btn admin-btn-secondary"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-btn"
              disabled={saving}
            >
              {saving ? 'Saving...' : (isEdit ? 'Update Post' : 'Create Post')}
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  )
}

export default BlogForm
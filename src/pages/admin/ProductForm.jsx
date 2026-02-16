import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '../../components/admin/AdminLayout'
import { supabase } from '../../utils/supabase'
import './ProductForm.css'

const ProductForm = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    tech_tags: [],
    status: 'building',
    demo_url: '',
    github_url: '',
    display_order: 0,
    featured_image: ''
  })
  const [techInput, setTechInput] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')

  useEffect(() => {
    if (isEdit) {
      loadProduct()
    }
  }, [id])

  const loadProduct = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      setFormData(data)
      if (data.featured_image) {
        setImagePreview(data.featured_image)
      }
    } catch (error) {
      console.error('Error loading product:', error)
      alert('Failed to load product')
      navigate('/admin/products')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Auto-generate slug from name
    if (name === 'name' && !isEdit) {
      const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      setFormData(prev => ({ ...prev, slug }))
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be less than 5MB')
      return
    }

    setImageFile(file)
    
    // Show preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const uploadImage = async () => {
    if (!imageFile) return formData.featured_image

    setUploading(true)
    try {
      const fileExt = imageFile.name.split('.').pop()
      const fileName = `${formData.slug}-${Date.now()}.${fileExt}`
      const filePath = `${fileName}`

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, imageFile)

      if (uploadError) throw uploadError

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath)

      return publicUrl
    } catch (error) {
      console.error('Error uploading image:', error)
      throw error
    } finally {
      setUploading(false)
    }
  }

  const handleAddTag = () => {
    if (techInput.trim() && !formData.tech_tags.includes(techInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tech_tags: [...prev.tech_tags, techInput.trim()]
      }))
      setTechInput('')
    }
  }

  const handleRemoveTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tech_tags: prev.tech_tags.filter(t => t !== tag)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      // Upload image if new file selected
      let imageUrl = formData.featured_image
      if (imageFile) {
        imageUrl = await uploadImage()
      }

      const dataToSave = {
        ...formData,
        featured_image: imageUrl
      }

      if (isEdit) {
        // Update existing
        const { error } = await supabase
          .from('products')
          .update(dataToSave)
          .eq('id', id)

        if (error) throw error
        alert('Product updated successfully!')
      } else {
        // Create new
        const { error } = await supabase
          .from('products')
          .insert([dataToSave])

        if (error) throw error
        alert('Product created successfully!')
      }

      navigate('/admin/products')
    } catch (error) {
      console.error('Error saving product:', error)
      alert('Failed to save product: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-mid)' }}>
          Loading product...
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="admin-header">
        <div>
          <h1 className="admin-title">{isEdit ? 'Edit' : 'Add'} Product</h1>
          <p className="admin-description">
            {isEdit ? 'Update product details' : 'Create a new portfolio project'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="product-form">
        {/* Featured Image Upload */}
        <div className="form-group">
          <label htmlFor="featured_image">Featured Image</label>
          <div className="image-upload-area">
            {imagePreview ? (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
                <button 
                  type="button" 
                  onClick={() => {
                    setImageFile(null)
                    setImagePreview('')
                    setFormData(prev => ({ ...prev, featured_image: '' }))
                  }}
                  className="remove-image-btn"
                >
                  × Remove
                </button>
              </div>
            ) : (
              <label htmlFor="image-input" className="image-upload-label">
                <div className="upload-placeholder">
                  <span className="upload-icon">📸</span>
                  <span>Click to upload image</span>
                  <small>PNG, JPG up to 5MB</small>
                </div>
              </label>
            )}
            <input
              id="image-input"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="AI Assistant"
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
              placeholder="ai-assistant"
              required
            />
            <small>URL-friendly version (lowercase, no spaces)</small>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="A complete AI content generation suite..."
            rows="4"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Status *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="live">Live</option>
              <option value="building">Building</option>
              <option value="planned">Planned</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="display_order">Display Order</label>
            <input
              type="number"
              id="display_order"
              name="display_order"
              value={formData.display_order}
              onChange={handleChange}
              placeholder="0"
            />
            <small>Lower numbers appear first</small>
          </div>
        </div>

        <div className="form-group">
          <label>Tech Stack</label>
          <div className="tech-input-group">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
              placeholder="React"
            />
            <button type="button" onClick={handleAddTag} className="add-tag-btn">
              + Add
            </button>
          </div>
          <div className="tech-tags-list">
            {formData.tech_tags.map((tag, i) => (
              <span key={i} className="tech-tag">
                {tag}
                <button type="button" onClick={() => handleRemoveTag(tag)}>×</button>
              </span>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="demo_url">Demo URL</label>
            <input
              type="url"
              id="demo_url"
              name="demo_url"
              value={formData.demo_url}
              onChange={handleChange}
              placeholder="https://your-demo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="github_url">GitHub URL</label>
            <input
              type="url"
              id="github_url"
              name="github_url"
              value={formData.github_url}
              onChange={handleChange}
              placeholder="https://github.com/username/repo"
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="admin-btn admin-btn-secondary"
            disabled={saving || uploading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="admin-btn"
            disabled={saving || uploading}
          >
            {uploading ? 'Uploading Image...' : saving ? 'Saving...' : (isEdit ? 'Update Product' : 'Create Product')}
          </button>
        </div>
      </form>
    </AdminLayout>
  )
}

export default ProductForm
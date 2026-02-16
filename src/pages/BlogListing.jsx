import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import FadeIn from '../components/ui/FadeIn'
import { db } from '../utils/supabase'
import '../styles/Blog.css'

const BlogListing = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      const data = await db.getPosts()
      const published = data?.filter(p => p.published) || []
      setPosts(published)
    } catch (error) {
      console.error('Error loading posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getReadTime = (content) => {
    if (!content) return '1 min read'
    const words = content.split(/\s+/).length
    const mins = Math.max(1, Math.ceil(words / 200))
    return `${mins} min read`
  }

  return (
    <>
      <Navigation />
      <div className="blog-page">
        <FadeIn>
          <div className="blog-header">
            <div className="blog-header-tag">Journal</div>
            <h1>Thoughts & <i>reflections.</i></h1>
            <p className="blog-header-desc">
              Ideas, learnings, and perspectives on design, development, and the craft of building.
            </p>
            <div className="blog-header-line" />
          </div>
        </FadeIn>

        {loading ? (
          <div className="blog-loading">Loading posts...</div>
        ) : posts.length === 0 ? (
          <div className="blog-empty">
            No posts yet. Check back soon.
          </div>
        ) : (
          <div className="blog-grid">
            {posts.map((post, index) => (
              <FadeIn key={post.id} delay={index * 80}>
                <Link
                  to={`/blog/${post.slug}`}
                  className={`blog-card ${index === 0 ? 'blog-card-featured' : ''}`}
                >
                  <div className="blog-card-meta">
                    {index === 0 && (
                      <span className="blog-featured-badge">Latest</span>
                    )}
                    <span className="blog-card-date">{formatDate(post.created_at)}</span>
                    <span className="blog-card-read-time">{getReadTime(post.content)}</span>
                    {index > 0 && (
                      <span className="blog-card-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    )}
                  </div>
                  <div className="blog-card-content">
                    <h2 className="blog-card-title">{post.title}</h2>
                    {post.excerpt && (
                      <p className="blog-card-excerpt">{post.excerpt}</p>
                    )}
                    <div className="blog-card-arrow">
                      Read more <span>→</span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}

export default BlogListing

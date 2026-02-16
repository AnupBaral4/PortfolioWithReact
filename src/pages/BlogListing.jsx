import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import { db } from '../utils/supabase'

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

  return (
    <>
      <Navigation />
      <div style={{ 
        minHeight: '100vh', 
        padding: '160px 48px 100px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        <h1 style={{ 
          fontFamily: 'Playfair Display', 
          fontSize: 'clamp(42px, 6vw, 64px)',
          fontWeight: 300,
          color: 'var(--gold)',
          marginBottom: '16px'
        }}>
          Journal
        </h1>
        <p style={{ 
          fontSize: '18px', 
          color: 'var(--text-mid)',
          marginBottom: '64px'
        }}>
          Thoughts, reflections, and learnings
        </p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-mid)' }}>
            Loading posts...
          </div>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-mid)' }}>
            No posts yet. Check back soon!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {posts.map(post => (
              <Link 
                key={post.id}
                to={`/blog/${post.slug}`}
                style={{
                  padding: '32px',
                  background: 'rgba(11, 11, 21, 0.6)',
                  border: '1px solid rgba(201, 168, 76, 0.1)',
                  textDecoration: 'none',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.currentTarget.style.borderColor = 'rgba(201, 168, 76, 0.3)'}
                onMouseOut={(e) => e.currentTarget.style.borderColor = 'rgba(201, 168, 76, 0.1)'}
              >
                <div style={{ fontSize: '13px', color: 'var(--text-faint)', marginBottom: '12px' }}>
                  {formatDate(post.created_at)}
                </div>
                <h2 style={{
                  fontFamily: 'Playfair Display',
                  fontSize: '32px',
                  fontWeight: 300,
                  color: 'var(--text)',
                  marginBottom: '12px'
                }}>
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p style={{ color: 'var(--text-mid)', lineHeight: 1.7 }}>
                    {post.excerpt}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}

export default BlogListing
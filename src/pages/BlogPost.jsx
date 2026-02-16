import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navigation from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import { supabase } from '../utils/supabase'

const BlogPost = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPost()
  }, [slug])

  const loadPost = async () => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .single()

      if (error) throw error
      setPost(data)
    } catch (error) {
      console.error('Error loading post:', error)
      navigate('/blog')
    } finally {
      setLoading(false)
    }
  }

  const renderMarkdown = (text) => {
    if (!text) return ''
    return text
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      .replace(/\n\n/gim, '</p><p>')
      .replace(/\n/gim, '<br>')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <>
        <Navigation />
        <div style={{ 
          minHeight: '100vh', 
          padding: '160px 48px',
          textAlign: 'center',
          color: 'var(--text-mid)'
        }}>
          Loading post...
        </div>
        <Footer />
      </>
    )
  }

  if (!post) return null

  return (
    <>
      <Navigation />
      <article style={{ 
        minHeight: '100vh', 
        padding: '160px 48px 100px',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <div style={{ marginBottom: '48px' }}>
          <div style={{ 
            fontSize: '13px', 
            color: 'var(--text-faint)', 
            marginBottom: '16px',
            letterSpacing: '1px'
          }}>
            {formatDate(post.created_at)}
          </div>
          <h1 style={{ 
            fontFamily: 'Playfair Display', 
            fontSize: 'clamp(36px, 5vw, 52px)',
            fontWeight: 300,
            color: 'var(--gold)',
            marginBottom: '24px',
            lineHeight: 1.2
          }}>
            {post.title}
          </h1>
          {post.excerpt && (
            <p style={{ 
              fontSize: '18px', 
              color: 'var(--text-mid)',
              lineHeight: 1.7
            }}>
              {post.excerpt}
            </p>
          )}
        </div>

        <div 
          style={{ 
            color: 'var(--text)',
            fontSize: '16px',
            lineHeight: 1.8
          }}
          dangerouslySetInnerHTML={{ 
            __html: `<p>${renderMarkdown(post.content)}</p>` 
          }}
        />

        <div style={{ 
          marginTop: '80px',
          paddingTop: '40px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
          <a 
            href="/blog"
            style={{
              color: 'var(--gold)',
              textDecoration: 'none',
              fontSize: '14px',
              letterSpacing: '1px'
            }}
          >
            ← Back to Journal
          </a>
        </div>
      </article>
      <Footer />
    </>
  )
}

export default BlogPost
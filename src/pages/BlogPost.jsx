import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import Navigation from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import FadeIn from '../components/ui/FadeIn'
import { supabase } from '../utils/supabase'
import '../styles/Blog.css'

const BlogPost = () => {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    loadPost()
    window.scrollTo(0, 0)
  }, [slug])

  // Reading progress bar
  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    if (docHeight > 0) {
      setProgress((scrollTop / docHeight) * 100)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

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
      // Code blocks (```)
      .replace(/```([\s\S]*?)```/gim, '<pre><code>$1</code></pre>')
      // Inline code
      .replace(/`([^`]+)`/gim, '<code>$1</code>')
      // Blockquotes
      .replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>')
      // Headings
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      // Horizontal rule
      .replace(/^---$/gim, '<hr>')
      // Bold & italic
      .replace(/\*\*\*(.*?)\*\*\*/gim, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      // Images
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/gim, '<img src="$2" alt="$1" />')
      // Unordered lists
      .replace(/^[\-\*] (.*$)/gim, '<li>$1</li>')
      // Ordered lists
      .replace(/^\d+\. (.*$)/gim, '<li>$1</li>')
      // Paragraphs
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

  const getReadTime = (content) => {
    if (!content) return '1 min read'
    const words = content.split(/\s+/).length
    const mins = Math.max(1, Math.ceil(words / 200))
    return `${mins} min read`
  }

  if (loading) {
    return (
      <>
        <Navigation />
        <div className="post-page">
          <div className="post-wrapper">
            <div className="blog-loading">Loading post...</div>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  if (!post) return null

  return (
    <>
      {/* Reading Progress */}
      <div className="blog-progress" style={{ width: `${progress}%` }} />

      <Navigation />
      <article className="post-page">
        <div className="post-wrapper">
          <FadeIn>
            <div className="post-header">
              <Link to="/blog" className="post-back">
                <span>←</span> Back to Journal
              </Link>

              <div className="post-meta">
                <span className="post-date">{formatDate(post.created_at)}</span>
                <span className="post-meta-dot" />
                <span className="post-read-time">{getReadTime(post.content)}</span>
              </div>

              <h1 className="post-title">{post.title}</h1>

              {post.excerpt && (
                <p className="post-excerpt">{post.excerpt}</p>
              )}

              <div className="post-header-line" />
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div
              className="post-content"
              dangerouslySetInnerHTML={{
                __html: `<p>${renderMarkdown(post.content)}</p>`
              }}
            />
          </FadeIn>

          <FadeIn delay={300}>
            <div className="post-footer">
              <Link to="/blog" className="post-footer-back">
                <span>←</span> Back to Journal
              </Link>
              <span className="post-footer-end">fin.</span>
            </div>
          </FadeIn>
        </div>
      </article>
      <Footer />
    </>
  )
}

export default BlogPost

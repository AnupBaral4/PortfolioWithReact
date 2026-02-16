import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import FadeIn from '../ui/FadeIn'
import { db } from '../../utils/supabase'

const Journal = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      const data = await db.getPosts()
      // Get only published posts, limit to 4 most recent
      const published = data?.filter(p => p.published).slice(0, 4) || []
      setPosts(published)
    } catch (error) {
      console.error('Error loading posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <section className="sec" id="journal">
      <FadeIn>
        <div className="st">Journal</div>
        <h2 className="sh">Thoughts & <i>reflections.</i></h2>
      </FadeIn>
      
      {loading ? (
        <div style={{ marginTop: '64px', textAlign: 'center', color: 'var(--text-mid)' }}>
          Loading posts...
        </div>
      ) : posts.length === 0 ? (
        <div style={{ marginTop: '64px', textAlign: 'center', color: 'var(--text-mid)' }}>
          <p>No posts yet. Check back soon!</p>
        </div>
      ) : (
        <div className="jl">
          {posts.map((post, index) => (
            <FadeIn key={post.id} delay={index * 100}>
              <Link to={`/blog/${post.slug}`} className="je">
                <span className="jd">{formatDate(post.created_at)}</span>
                <span className="jt">{post.title}</span>
                <span className="ja">→</span>
              </Link>
            </FadeIn>
          ))}
        </div>
      )}
    </section>
  )
}

export default Journal
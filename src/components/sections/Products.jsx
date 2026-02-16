import { useState, useEffect } from 'react'
import FadeIn from '../ui/FadeIn'
import { db } from '../../utils/supabase'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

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

  const getProductEmoji = (product, index) => {
    const name = product.name.toLowerCase()
    if (name.includes('ai') || name.includes('assistant')) return '🤖'
    if (name.includes('hrm') || name.includes('human')) return '🏢'
    if (name.includes('blog') || name.includes('cms')) return '📝'
    if (name.includes('shop') || name.includes('store')) return '🛍️'
    if (name.includes('chat') || name.includes('message')) return '💬'
    const defaultEmojis = ['🚀', '⚡', '🌟', '💎', '🔥', '✨']
    return defaultEmojis[index % defaultEmojis.length]
  }

  if (loading) {
    return (
      <section className="sec" id="products">
        <FadeIn>
          <div className="st">Products</div>
          <h2 className="sh">Things I've <i>built.</i></h2>
        </FadeIn>
        <div style={{ marginTop: '64px', textAlign: 'center', color: 'var(--text-mid)' }}>
          Loading products...
        </div>
      </section>
    )
  }

  if (products.length === 0) {
    return (
      <section className="sec" id="products">
        <FadeIn>
          <div className="st">Products</div>
          <h2 className="sh">Things I've <i>built.</i></h2>
        </FadeIn>
        <div style={{ marginTop: '64px', textAlign: 'center', color: 'var(--text-mid)' }}>
          <p>No products yet. Add some from the admin panel!</p>
        </div>
      </section>
    )
  }

  return (
    <section className="sec" id="products">
      <FadeIn>
        <div className="st">Products</div>
        <h2 className="sh">Things I've <i>built.</i></h2>
      </FadeIn>
      
      <div style={{ marginTop: '64px' }}>
        {products.map((product, index) => (
          <FadeIn key={product.id} delay={index * 200}>
            <div className="prod">
              <div className="pc">
                <div className={`p-st ${product.status}`}>
                  {product.status === 'live' && '● Live'}
                  {product.status === 'building' && '◈ Building'}
                  {product.status === 'planned' && '○ Planned'}
                </div>
                <h3 className="p-ti">{product.name}</h3>
                <p className="p-de">{product.description}</p>
                <div className="p-tg">
                  {product.tech_tags?.map((tag, i) => (
                    <span key={i}>{tag}</span>
                  ))}
                </div>
                <div className="p-lk">
                  {product.demo_url && (
                    <a href={product.demo_url} target="_blank" rel="noopener noreferrer" className="pl pl-g">
                      Live Demo →
                    </a>
                  )}
                  {product.github_url && (
                    <a href={product.github_url} target="_blank" rel="noopener noreferrer" className="pl pl-o">
                      GitHub
                    </a>
                  )}
                  {!product.demo_url && !product.github_url && (
                    <span className="pl pl-o" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
              <div className="pv">
                <div className="pv-bg"></div>
                <div className="pvi">
                  {product.featured_image ? (
                    <img 
                      src={product.featured_image} 
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                    />
                  ) : (
                    <>
                      <span className="pvi-e">{getProductEmoji(product, index)}</span>
                      <span className="pvi-l">{product.status}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

export default Products
import { useState } from 'react'
import FadeIn from '../ui/FadeIn'
import { supabase } from '../../utils/supabase'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setSuccess(false)

    try {
      const { error } = await supabase
        .from('messages')
        .insert([{
          name: formData.name,
          email: formData.email,
          message: formData.message,
          read: false
        }])

      if (error) throw error

      // Success!
      setSuccess(true)
      setFormData({ name: '', email: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000)
    } catch (error) {
      console.error('Error sending message:', error)
      alert('Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="sec" id="contact">
      <FadeIn>
        <div className="st">Contact</div>
        <h2 className="sh">Let's <i>connect.</i></h2>
      </FadeIn>
      
      <div className="cl">
        <div className="ct">
          <FadeIn>
            <h3>Have a project in mind?<br />Or just want to talk?</h3>
            <p>I'm open to freelance work, collaborations, and conversations about building with AI.</p>
            
            <a href="https://wa.me/9779800000000" target="_blank" rel="noopener noreferrer" className="ck">
              <span className="ci">💬</span>
              <span className="cn">WhatsApp — Message Me</span>
            </a>
            <a href="https://instagram.com/dipeshbaral" target="_blank" rel="noopener noreferrer" className="ck">
              <span className="ci">📷</span>
              <span className="cn">Instagram — @dipeshbaral</span>
            </a>
            <a href="https://x.com/dipeshbaral" target="_blank" rel="noopener noreferrer" className="ck">
              <span className="ci">𝕏</span>
              <span className="cn">X — @dipeshbaral</span>
            </a>
            <a href="https://github.com/dipeshbaral" target="_blank" rel="noopener noreferrer" className="ck">
              <span className="ci">⌨</span>
              <span className="cn">GitHub — dipeshbaral</span>
            </a>
          </FadeIn>
        </div>
        
        <div className="cf">
          <FadeIn>
            {success && (
              <div style={{
                padding: '16px',
                background: 'rgba(92, 189, 123, 0.15)',
                border: '1px solid rgba(92, 189, 123, 0.3)',
                color: '#5cbd7b',
                marginBottom: '24px',
                borderRadius: '4px'
              }}>
                ✓ Message sent successfully! I'll get back to you soon.
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="ff">
                <label>Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="What should I call you?" 
                  required
                  disabled={sending}
                />
              </div>
              <div className="ff">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com" 
                  required
                  disabled={sending}
                />
              </div>
              <div className="ff">
                <label>Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me what you're thinking..."
                  required
                  disabled={sending}
                ></textarea>
              </div>
              <button className="fb" type="submit" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

export default Contact
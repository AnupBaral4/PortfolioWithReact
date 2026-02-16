import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, user } = useAuth()
  const navigate = useNavigate()

  if (user) {
    navigate('/admin/dashboard')
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signIn(email, password)
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err.message || 'Failed to login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
      padding: '20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: 'rgba(11, 11, 21, 0.6)',
        border: '1px solid rgba(201, 168, 76, 0.1)',
        padding: '48px 40px',
        backdropFilter: 'blur(20px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{
            fontFamily: 'Playfair Display',
            fontSize: '36px',
            fontWeight: 300,
            color: 'var(--text)',
            marginBottom: '8px'
          }}>
            Admin <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Portal</span>
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-mid)' }}>
            Enter the cosmos of content management
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {error && (
            <div style={{
              padding: '14px',
              background: 'rgba(220, 60, 60, 0.1)',
              border: '1px solid rgba(220, 60, 60, 0.3)',
              color: '#ff6b6b',
              fontSize: '13px'
            }}>
              ⚠️ {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--text-faint)'
            }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@dipeshbaral.com"
              required
              disabled={loading}
              style={{
                padding: '14px 0',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--text)',
                fontFamily: 'Outfit',
                fontSize: '15px',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--text-faint)'
            }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              disabled={loading}
              style={{
                padding: '14px 0',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--text)',
                fontFamily: 'Outfit',
                fontSize: '15px',
                outline: 'none'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: '16px',
              padding: '16px 32px',
              background: 'var(--gold)',
              color: 'var(--bg)',
              fontFamily: 'Outfit',
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? 'Authenticating...' : 'Access Dashboard →'}
          </button>
        </form>

        <div style={{
          marginTop: '40px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          textAlign: 'center'
        }}>
          <div style={{
            fontFamily: 'Noto Sans Devanagari',
            fontSize: '12px',
            color: 'var(--gold)',
            opacity: 0.3
          }}>
            ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
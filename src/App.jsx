import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './styles/globals.css'
import BlogManager from './pages/admin/BlogManager'
import BlogForm from './pages/admin/BlogForm'
import MessagesViewer from './pages/admin/MessagesViewer'



// Auth
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/admin/ProtectedRoute'

// Layout components
import IntroSequence from './components/layout/IntroSequence'
import CosmosCanvas from './components/layout/CosmosCanvas'
import Jupiter from './components/layout/Jupiter'

// Pages
import Home from './pages/Home'
import BlogListing from './pages/BlogListing'
import BlogPost from './pages/BlogPost'

// Admin Pages
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import ProductsManager from './pages/admin/ProductsManager'
import ProductForm from './pages/admin/ProductForm'

function AppContent() {
  const [introComplete, setIntroComplete] = useState(false)
  const [skipIntro, setSkipIntro] = useState(false)
  const location = useLocation()

  // Check if we're on admin pages
  const isAdminRoute = location.pathname.startsWith('/admin')

  // Skip intro for admin routes
  const shouldShowIntro = !isAdminRoute && location.pathname === '/'

  useEffect(() => {
    // Prevent scrolling during intro
    if (!introComplete && shouldShowIntro) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [introComplete, shouldShowIntro])

  const handleIntroComplete = () => {
    setIntroComplete(true)
  }

  const handleSkipIntro = () => {
    setSkipIntro(true)
    setIntroComplete(true)
  }

  // Auto-complete intro for non-home pages
  useEffect(() => {
    if (!shouldShowIntro && !introComplete) {
      setIntroComplete(true)
    }
  }, [shouldShowIntro, introComplete])

  return (
    <>
      {/* Cosmic background - ONLY on public pages */}
      {!isAdminRoute && <CosmosCanvas introComplete={introComplete} />}

      {/* Jupiter planet - ONLY on public pages */}
      {!isAdminRoute && <Jupiter show={introComplete} />}

      {/* Intro sequence - only on home page */}
      {!skipIntro && shouldShowIntro && (
        <IntroSequence
          onComplete={handleIntroComplete}
          onSkip={handleSkipIntro}
        />
      )}

      {/* Main content */}
      <div
        id="site"
        className={introComplete || !shouldShowIntro ? 'live' : ''}
        style={{
          position: 'relative',
          zIndex: 1,
          opacity: introComplete || !shouldShowIntro ? 1 : 0,
          transition: shouldShowIntro ? 'opacity 1.5s ease' : 'none'
        }}
      >
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogListing />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          <Route
            path="/admin/blog/new"
            element={
              <ProtectedRoute>
                <BlogForm />
              </ProtectedRoute>
            }
          />
          <Route 
  path="/admin/messages" 
  element={
    <ProtectedRoute>
      <MessagesViewer />
    </ProtectedRoute>
  } 
/>
          <Route
            path="/admin/blog/edit/:id"
            element={
              <ProtectedRoute>
                <BlogForm />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route path="/admin" element={<Login />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/blog"
            element={
              <ProtectedRoute>
                <BlogManager />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products"
            element={
              <ProtectedRoute>
                <ProductsManager />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products/new"
            element={
              <ProtectedRoute>
                <ProductForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products/edit/:id"
            element={
              <ProtectedRoute>
                <ProductForm />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  )
}

export default App
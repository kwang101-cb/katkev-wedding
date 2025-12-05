import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState } from 'react'
import { siteConfig } from './siteConfig'
import HomePage from './pages/HomePage'
import RSVPPage from './pages/RSVPPage'
import DetailsPage from './pages/DetailsPage'
import TravelPage from './pages/TravelPage'
import RegistryPage from './pages/RegistryPage'
import FAQPage from './pages/FAQPage'
import PhotosPage from './pages/PhotosPage'
import GenericPage from './pages/GenericPage'
import MonogramLogo from './components/MonogramLogo'
import ProtectedLayout from './components/ProtectedLayout'
import AccessPage from './pages/AccessPage'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const themeVars: React.CSSProperties = {
    backgroundColor: siteConfig.theme.backgroundColor,
    color: siteConfig.theme.textColor,
  }
  const accent = siteConfig.theme.accentColor

  const navLinkStyle = {
    color: themeVars.color,
    textDecoration: 'none',
    padding: '8px 12px',
    display: 'block'
  }

  return (
    <BrowserRouter>
      <div style={themeVars}>
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          borderBottom: `1px solid ${accent}20`,
          position: 'relative'
        }}>
          <Link to="/" style={{ textDecoration: 'none', color: themeVars.color }} onClick={() => setMobileMenuOpen(false)}>
            <MonogramLogo size={56} />
          </Link>

          {/* Desktop Navigation */}
          <nav style={{
            display: 'flex',
            gap: 16,
          }} className="desktop-nav">
            <Link to="/" style={{ color: themeVars.color, textDecoration: 'none' }}>Home</Link>
            <Link to="/details" style={{ color: themeVars.color, textDecoration: 'none' }}>Details</Link>
            <Link to="/travel" style={{ color: themeVars.color, textDecoration: 'none' }}>Travel</Link>
            <Link to="/registry" style={{ color: themeVars.color, textDecoration: 'none' }}>Registry</Link>
            <Link to="/faq" style={{ color: themeVars.color, textDecoration: 'none' }}>FAQ</Link>
            <Link to="/photos" style={{ color: themeVars.color, textDecoration: 'none' }}>Photos</Link>
            <Link to="/rsvp" style={{ color: themeVars.color, textDecoration: 'none' }}>RSVP</Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 24,
              cursor: 'pointer',
              color: themeVars.color,
              padding: 8,
              display: 'none'
            }}
            className="mobile-menu-button"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: siteConfig.theme.backgroundColor,
              borderBottom: `1px solid ${accent}20`,
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              zIndex: 1000
            }} className="mobile-nav">
              <Link to="/" style={navLinkStyle} onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/details" style={navLinkStyle} onClick={() => setMobileMenuOpen(false)}>Details</Link>
              <Link to="/travel" style={navLinkStyle} onClick={() => setMobileMenuOpen(false)}>Travel</Link>
              <Link to="/registry" style={navLinkStyle} onClick={() => setMobileMenuOpen(false)}>Registry</Link>
              <Link to="/faq" style={navLinkStyle} onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
              <Link to="/photos" style={navLinkStyle} onClick={() => setMobileMenuOpen(false)}>Photos</Link>
              <Link to="/rsvp" style={navLinkStyle} onClick={() => setMobileMenuOpen(false)}>RSVP</Link>
            </nav>
          )}
        </header>
        <Routes>
          <Route path="/unlock" element={<AccessPage />} />
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/details" element={<DetailsPage />} />
            <Route path="/travel" element={<TravelPage />} />
            <Route path="/registry" element={<RegistryPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/photos" element={<PhotosPage />} />
            <Route path="/rsvp" element={<RSVPPage />} />
            <Route path=":pageId" element={<GenericPage />} />
            <Route path="*" element={<GenericPage />} />
          </Route>
        </Routes>
        <footer style={{
          textAlign: 'center',
          padding: typeof window !== 'undefined' && window.innerWidth <= 768 ? 16 : 24,
          borderTop: `1px solid ${accent}20`,
          fontSize: typeof window !== 'undefined' && window.innerWidth <= 768 ? 12 : 14
        }}>
          <small>
            {siteConfig.content.title} • {siteConfig.content.weddingDate} • {siteConfig.content.location}
          </small>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App

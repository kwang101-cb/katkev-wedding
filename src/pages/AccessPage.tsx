import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { grantAccess, validatePassword, getSitePassword } from '../auth'
import { siteConfig } from '../siteConfig'

export default function AccessPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const configured = getSitePassword()

  const themeVars: React.CSSProperties = {
    backgroundColor: siteConfig.theme.backgroundColor,
    color: siteConfig.theme.textColor,
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (validatePassword(password)) {
      grantAccess()
      const state = location.state as any
      const from = state?.from
      if (from && typeof from === 'object') {
        const path = `${from.pathname ?? '/'}${from.search ?? ''}${from.hash ?? ''}`
        navigate(path, { replace: true })
      } else if (typeof from === 'string') {
        navigate(from || '/', { replace: true })
      } else {
        navigate('/', { replace: true })
      }
    } else {
      setError('Incorrect password. Please try again.')
    }
  }

  return (
    <div style={{ ...themeVars, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: '100%',
        maxWidth: 420,
        background: '#ffffffcc',
        backdropFilter: 'blur(6px)',
        border: `1px solid ${siteConfig.theme.accentColor}33`,
        borderRadius: 12,
        padding: 24,
        boxShadow: '0 6px 24px rgba(0,0,0,0.08)'
      }}>
        <h1 style={{
          marginTop: 0,
          marginBottom: 8,
          fontFamily: siteConfig.theme.headingFont,
          color: siteConfig.theme.textColor
        }}>
          Enter Site Password
        </h1>
        <p style={{ marginTop: 0, opacity: 0.8 }}>
          This site is for guests only. Please enter the password to continue.
        </p>

        {!configured && (
          <div style={{
            background: '#fff3cd',
            color: '#664d03',
            border: '1px solid #ffecb5',
            borderRadius: 8,
            padding: 12,
            marginBottom: 12
          }}>
            No password configured. Set VITE_SITE_PASSWORD to enable the lock.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="site-password" style={{ display: 'block', marginBottom: 8 }}>
            Password
          </label>
          <input
            id="site-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoFocus
            style={{
              width: '100%',
              padding: '10px 12px',
              fontSize: 16,
              borderRadius: 8,
              border: `1px solid ${siteConfig.theme.accentColor}66`,
              outline: 'none',
              marginBottom: 12,
              background: '#fff',
              color: siteConfig.theme.textColor
            }}
          />
          {error && (
            <div style={{ color: '#b00020', marginBottom: 12 }}>
              {error}
            </div>
          )}
          <button
            type="submit"
            style={{
              width: '100%',
              background: siteConfig.theme.accentColor,
              color: '#fff',
              border: 'none',
              padding: '10px 12px',
              fontSize: 16,
              borderRadius: 8,
              cursor: 'pointer'
            }}
          >
            Unlock
          </button>
        </form>
      </div>
    </div>
  )
}




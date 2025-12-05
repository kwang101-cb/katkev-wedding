import { siteConfig } from '../siteConfig'

export default function RegistryPage() {
  const accent = siteConfig.theme.accentColor
  const headingFont = siteConfig.theme.headingFont || 'serif'
  const bodyFont = siteConfig.theme.bodyFont || 'serif'

  // Check if mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

  return (
    <main style={{
      padding: isMobile ? '32px 16px 48px' : '48px 16px 64px',
      maxWidth: 700,
      margin: '0 auto'
    }}>
      <h1 style={{
        fontFamily: headingFont,
        fontSize: isMobile ? 36 : 48,
        marginTop: 8,
        marginBottom: 8,
        color: accent,
        textAlign: 'center',
        letterSpacing: isMobile ? 2 : 3
      }}>
        Registry
      </h1>

      <div style={{
        textAlign: 'center',
        marginTop: isMobile ? 32 : 64,
        marginBottom: isMobile ? 32 : 64,
        padding: isMobile ? 24 : 48,
        backgroundColor: `${accent}08`,
        borderRadius: 16,
        border: `2px solid ${accent}30`
      }}>
        <p style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 18 : 24,
          lineHeight: 1.8,
          marginBottom: isMobile ? 16 : 24,
          color: siteConfig.theme.textColor
        }}>
          Your presence at our wedding in France is the greatest gift we could ask for.
        </p>
        <p style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 17 : 20,
          lineHeight: 1.8,
          color: '#666',
          marginBottom: 0
        }}>
          We do not have an official registry.
        </p>
      </div>

      <div style={{
        textAlign: 'center',
        padding: isMobile ? 20 : 32,
        backgroundColor: `${accent}05`,
        borderRadius: 12,
        border: `1px solid ${accent}20`
      }}>
        <p style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 16 : 18,
          lineHeight: 1.8,
          marginBottom: 16,
          fontStyle: 'italic'
        }}>
          If you would like to honor us with a gift, a contribution toward our honeymoon adventures
          or a bottle of wine to share would be greatly appreciated, but is not expected.
        </p>
        <p style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 15 : 16,
          color: '#888',
          marginBottom: 0
        }}>
          Most importantly, we simply can't wait to celebrate with you in France!
        </p>
      </div>
    </main>
  )
}

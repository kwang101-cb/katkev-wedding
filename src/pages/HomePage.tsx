import { siteConfig } from '../siteConfig'

export default function HomePage() {
  const hero = siteConfig.images.hero
  const accent = siteConfig.theme.accentColor
  const headingFont = siteConfig.theme.headingFont || 'serif'
  const bodyFont = siteConfig.theme.bodyFont || 'serif'

  // Check if mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

  return (
    <main>
      <section style={{
        position: 'relative',
        minHeight: isMobile ? '50vh' : '60vh',
        display: 'grid',
        placeItems: 'center',
        backgroundImage: hero ? `url(${hero})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: isMobile ? '32px 12px' : '64px 16px'
      }}>
        <div style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.86), rgba(255,255,255,0.75))',
          padding: isMobile ? '20px 24px' : '28px 36px',
          borderRadius: 14,
          border: `1px solid ${accent}55`,
          maxWidth: isMobile ? '100%' : 760,
          width: isMobile ? 'calc(100% - 24px)' : 'auto',
          boxShadow: '0 30px 60px rgba(0,0,0,0.10)'
        }}>
          <h1 style={{
            margin: 0,
            fontSize: isMobile ? 32 : 56,
            letterSpacing: isMobile ? 2 : 4,
            fontFamily: headingFont,
            textTransform: 'uppercase',
            lineHeight: 1.2
          }}>{siteConfig.content.coupleNames}</h1>
          <p style={{
            marginTop: 6,
            fontFamily: bodyFont,
            fontSize: isMobile ? 14 : 18,
            letterSpacing: isMobile ? 1 : 2,
            color: '#5c5c5c'
          }}>{siteConfig.content.title}</p>
          <p style={{
            marginTop: 6,
            fontFamily: bodyFont,
            fontSize: isMobile ? 14 : 16
          }}>
            {siteConfig.content.weddingDate} {siteConfig.content.location ? `• ${siteConfig.content.location}` : ''}
          </p>
        </div>
      </section>

      <section style={{
        padding: isMobile ? '24px 16px' : '32px 16px',
        maxWidth: 960,
        margin: '0 auto'
      }}>
        <p style={{
          fontSize: isMobile ? 16 : 20,
          lineHeight: 1.8,
          fontFamily: bodyFont
        }}>{siteConfig.content.welcomeMessage}</p>
      </section>

      {siteConfig.images.gallery && siteConfig.images.gallery.length > 0 && (
        <section style={{
          padding: isMobile ? '8px 12px 32px' : '8px 16px 48px',
          maxWidth: 1100,
          margin: '0 auto'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: isMobile ? 10 : 12
          }}>
            {siteConfig.images.gallery.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt="Gallery"
                style={{
                  width: '100%',
                  height: isMobile ? 280 : 220,
                  objectFit: 'cover',
                  borderRadius: 8
                }}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}



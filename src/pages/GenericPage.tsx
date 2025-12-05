import { useParams } from 'react-router-dom'
import { siteConfig } from '../siteConfig'

const friendlyTitles: Record<string, string> = {
  details: 'Wedding Details',
  rsvp: 'RSVP',
  travel: 'Travel & Stay',
  registry: 'Registry',
}

export default function GenericPage() {
  const { pageId } = useParams()
  const title = pageId ? (friendlyTitles[pageId] || pageId) : 'Page'

  // Check if mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

  return (
    <main style={{
      padding: isMobile ? '24px 16px' : '32px 16px',
      maxWidth: 960,
      margin: '0 auto'
    }}>
      <h1 style={{
        marginTop: 8,
        fontSize: isMobile ? 32 : 40
      }}>{title}</h1>
      <p style={{
        lineHeight: 1.8,
        fontSize: isMobile ? 16 : 18
      }}>
        This is a placeholder for the <strong>{title}</strong> page. You can customize content later or create a dedicated component.
      </p>
      <p style={{
        color: siteConfig.theme.accentColor,
        fontSize: isMobile ? 15 : 16
      }}>
        Tip: add any images for this page to <code>public/</code> and reference them by path.
      </p>
    </main>
  )
}




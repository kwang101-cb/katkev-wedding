import { siteConfig } from '../siteConfig'

type Props = {
  size?: number
}

export default function MonogramLogo({ size = 56 }: Props) {
  const accent = siteConfig.theme.accentColor
  const { monogram } = siteConfig.content
  const flower = siteConfig.images.logoFlower
  const headingFont = siteConfig.theme.headingFont || 'serif'

  // Check if mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 6 : 10 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg
          viewBox="0 0 100 100"
          width={size}
          height={size}
          aria-label="Monogram"
        >
          <circle cx="50" cy="50" r="48" fill="white" stroke={accent} strokeWidth="2" />
          <text x="50" y="60" textAnchor="middle" fill={accent} fontSize="44" fontFamily={headingFont}>
            {(monogram?.leftInitial || siteConfig.content.coupleNames[0] || '').toUpperCase()}
            {(monogram?.rightInitial || siteConfig.content.coupleNames.split('&')[1]?.trim()?.[0] || '').toUpperCase()}
          </text>
        </svg>
        {flower && (
          <img src={flower} alt="" style={{ position: 'absolute', top: -8, left: -8, width: size * 0.5, height: 'auto' }} />
        )}
      </div>
      {!isMobile && (
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontFamily: headingFont, fontWeight: 600, letterSpacing: 6 }}>{siteConfig.content.coupleNames.toUpperCase()}</div>
        </div>
      )}
    </div>
  )
}




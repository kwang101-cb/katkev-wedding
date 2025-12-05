import { siteConfig } from '../siteConfig'

export default function DetailsPage() {
  const accent = siteConfig.theme.accentColor
  const headingFont = siteConfig.theme.headingFont || 'serif'
  const bodyFont = siteConfig.theme.bodyFont || 'serif'

  // Check if mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

  const sectionStyle = {
    marginBottom: isMobile ? 32 : 48
  }

  const headingStyle = {
    fontFamily: headingFont,
    fontSize: isMobile ? 24 : 32,
    color: accent,
    marginBottom: isMobile ? 12 : 16,
    letterSpacing: isMobile ? 1 : 2
  }

  const subheadingStyle = {
    fontFamily: headingFont,
    fontSize: isMobile ? 18 : 20,
    fontWeight: 600,
    marginTop: isMobile ? 16 : 24,
    marginBottom: 8
  }

  const textStyle = {
    fontFamily: bodyFont,
    fontSize: isMobile ? 16 : 18,
    lineHeight: 1.8,
    marginBottom: 12
  }

  return (
    <main style={{
      padding: isMobile ? '32px 16px 48px' : '48px 16px 64px',
      maxWidth: 800,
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
        Wedding Details
      </h1>

      <p style={{
        textAlign: 'center',
        fontFamily: bodyFont,
        fontSize: isMobile ? 16 : 20,
        marginBottom: isMobile ? 32 : 48,
        color: '#666'
      }}>
        Everything you need to know about our celebration in France
      </p>

      {/* Event Schedule */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Event Schedule</h2>

        <div style={{
          backgroundColor: `${accent}08`,
          padding: isMobile ? 16 : 24,
          borderRadius: 12,
          border: `1px solid ${accent}30`
        }}>
          <div style={{ marginBottom: 20 }}>
            <h3 style={subheadingStyle}>Thursday, October 1st, 2026</h3>
            <p style={textStyle}>
              <strong>Welcome Reception</strong><br />
              6:00 PM - 9:00 PM<br />
              Villa Terrace<br />
              Aperitivo, light bites, and live music to kick off the weekend
            </p>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={subheadingStyle}>Friday, October 2nd, 2026</h3>
            <p style={textStyle}>
              <strong>Wedding Ceremony & Reception</strong><br />
              <em>Ceremony:</em> 4:30 PM<br />
              <em>Cocktail Hour:</em> 5:30 PM<br />
              <em>Reception & Dinner:</em> 7:00 PM - Midnight<br />
              Villa Gardens & Main Hall<br />
              The main event! Ceremony in the Chateau, followed by dinner and dancing in the French Countryside

            </p>
          </div>

          <div style={{ marginBottom: 20 }}>
            <h3 style={subheadingStyle}>Saturday, October 3rd, 2026</h3>
            <p style={textStyle}>
              <strong>Free Day</strong><br />
              2:00 PM - 6:00 PM<br />
              Vineyard / Hiking / Relaxing<br />
              We've booked an extra day to relax and enjoy at Chateau Valouze for everyone! Feel free to come and go as you please. More details to follow
            </p>
          </div>

          <div>
            <h3 style={subheadingStyle}>Sunday, September 20, 2026</h3>
            <p style={textStyle}>
              <strong>Farewell</strong><br />
              10:00 AM - 1:00 PM<br />
              Cheateau de La Valozue Terrace<br />
              Details to follow.
            </p>
          </div>
        </div>
      </section>

      {/* Location */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Location</h2>
        <p style={textStyle}>
          <strong>Château de la Valouze</strong><br />
          24490 La Roche-Chalais, France<br />
        </p>
        <p style={textStyle}>
          Near Bordeaux and in the heart of Dordogne, Chateau de la Valouze is an impressive chateau that we like for its elegance and versatility.
          Chateau de la Valouze is located in one of the most beautiful regions of South France, Dordogne, and sits in 34 hectares of parkland. There you’ll find 3 lakes, many exotic trees and even the oldest oak tree in France!
        </p>
      </section>

      {/* Dress Code */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Dress Code</h2>
        <p style={textStyle}>
          <strong>Ceremony & Reception:</strong> Formal / Black Tie Optional<br />
          The ceremony will be held outdoors in lawn of the chateau. We recommend elegant attire suitable for
          grass and cobblestones. Ladies, consider wearing block heels or wedges!
        </p>
        <p style={textStyle}>
          <strong>Other Events:</strong> Smart Casual<br />
          Comfortable and stylish attire appropriate for cool October weather in France.
        </p>
      </section>

      {/* Weather */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Weather & What to Bring</h2>
        <p style={textStyle}>
          Late September / Early October in Tuscany is beautiful! Expect daytime temperatures around 60-70°F (16-21°C) with
          cooler evenings around 55 (13°C). We recommend:
        </p>
        <ul style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 16 : 18,
          lineHeight: 1.8,
          marginLeft: isMobile ? 16 : 20
        }}>
          <li>Light layers for evening events</li>
          <li>Sunscreen and sunglasses</li>
          <li>Comfortable walking shoes for exploring</li>
          <li>A light jacket or wrap for cooler evenings</li>
        </ul>
      </section>

      {/* Getting There */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Getting There</h2>
        <p style={textStyle}>
          <strong>Nearest Airports:</strong><br />
          • Paris Airport (CDG) - 6 Hours<br />
          • Bordeaux Train Station (PSA) - 1 hour<br />
        </p>
        <p style={textStyle}>
          <strong>Transportation:</strong><br />
          We strongly recommend renting a car. The Chateau is about an hour away from Bordeaux, so you will need to rent a car from there. We wil be working with you all directly to coordinate if needed!
        </p>
      </section>

      {/* Accommodations */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Accommodations</h2>
        <p style={textStyle}>
          Don't worry about accommodations! We have reserved the entire chateau for the duration of the wedding. Room arrangements will be sent out closer to the date.
        </p>
      </section>

      {/* FAQ Highlights */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Important Notes</h2>

        <div style={{ marginBottom: 16 }}>
          <h3 style={subheadingStyle}>Children</h3>
          <p style={textStyle}>
            We love your little ones, but this will be an adults-only celebration. We hope this allows
            parents to relax and enjoy the weekend!
          </p>
        </div>

        <div style={{ marginBottom: 16 }}>
          <h3 style={subheadingStyle}>Photography</h3>
          <p style={textStyle}>
            We have hired a professional photographer to capture the ceremony. We kindly ask that you enjoy
            the moment unplugged during the ceremony. Please feel free to take photos during the reception!
          </p>
        </div>

        <div style={{ marginBottom: 16 }}>
          <h3 style={subheadingStyle}>Dietary Restrictions</h3>
          <p style={textStyle}>
            Please let us know about any dietary restrictions or allergies on your RSVP. Our chef will
            accommodate vegetarian, vegan, gluten-free, and other dietary needs.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Questions?</h2>
        <p style={textStyle}>
          If you have any questions or need assistance with planning your trip, please don't hesitate to
          reach out to us directly. We're here to help make your journey to France as smooth as possible!
        </p>
      </section>

      <div style={{
        textAlign: 'center',
        marginTop: isMobile ? 32 : 48,
        padding: isMobile ? 16 : 24,
        backgroundColor: `${accent}10`,
        borderRadius: 12,
        border: `1px solid ${accent}30`
      }}>
        <p style={{
          fontFamily: headingFont,
          fontSize: isMobile ? 20 : 24,
          marginBottom: 8,
          color: accent
        }}>
          We can't wait to celebrate with you in France!
        </p>
        <p style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 16 : 18,
          margin: 0
        }}>
          Kat & Kev
        </p>
      </div>
    </main>
  )
}

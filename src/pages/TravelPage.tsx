import { siteConfig } from '../siteConfig'

export default function TravelPage() {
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

  const boxStyle = {
    backgroundColor: `${accent}08`,
    padding: isMobile ? 16 : 24,
    borderRadius: 12,
    border: `1px solid ${accent}30`,
    marginBottom: 20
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
        Travel & Stay
      </h1>

      <p style={{
        textAlign: 'center',
        fontFamily: bodyFont,
        fontSize: isMobile ? 16 : 20,
        marginBottom: isMobile ? 32 : 48,
        color: '#666'
      }}>
        Your guide to getting to France and enjoying your stay
      </p>

      {/* Accommodations */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Accommodations</h2>
        <div style={boxStyle}>
          <p style={{
            ...textStyle,
            fontSize: 20,
            fontWeight: 600,
            color: accent,
            marginBottom: 16
          }}>
            Good news! Lodging is on us.
          </p>
          <p style={textStyle}>
            All guests will be accommodated at <strong>Cheateau de La Valouze</strong> for the duration of the
            wedding celebration (October 1-4, 2026). The chateau features beautiful guest rooms and suites,
            each with private bathrooms and stunning views of the French countryside.
          </p>
          <p style={textStyle}>
            Room assignments will be sent out closer to the wedding date. If you have any special requests
            or accessibility needs, please let us know as soon as possible.
          </p>
          <p style={{
            ...textStyle,
            fontSize: 16,
            fontStyle: 'italic',
            marginTop: 16,
            marginBottom: 0
          }}>
            Note: If you'd like to extend your stay in France before or after the wedding weekend, we're
            happy to provide recommendations for nearby hotels and agriturismos!
          </p>
        </div>
      </section>

      {/* Getting There */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Getting to France</h2>

        <div style={{ marginBottom: 24 }}>
          <h3 style={subheadingStyle}>✈️ Flying to Bordeaux</h3>
          <p style={textStyle}>
            We recommend flying into <strong>Bordeaux Airport (Bordeaux–Mérignac Airport, BOD)</strong>.
            It's the closest airport to our venue and offers the most convenient access to the French countryside.
          </p>
          <div style={boxStyle}>
            <p style={textStyle}>
              <strong>Bordeaux Airport (FLR)</strong><br/>
              Distance to Chateau: ~1 hour<br/>
              Airlines: American Airlines, Iberia, Turkish Airlines, KLM, Delta,and more<br/>
              Note: Most US travelers will connect through major European hubs (Paris)
            </p>
          </div>

          <p style={textStyle}>
            <strong>Alternative Airports:</strong>
          </p>
          <ul style={{
            fontFamily: bodyFont,
            fontSize: isMobile ? 16 : 18,
            lineHeight: 1.8,
            marginLeft: isMobile ? 16 : 20,
            marginBottom: 16
          }}>
            <li><strong>Paris Airport (CDG)</strong> - 6 hour drive, may take train to Bordeaux</li>
            <li><strong>Bergerac Dordogne Périgord Airport (EGC)</strong> - 1 hour drive as well from chateau</li>
          </ul>
        </div>

        <div style={{ marginBottom: 24 }}>
          <h3 style={subheadingStyle}>🚗 Car Rentals</h3>
          <p style={textStyle}>
            A rental car is <strong>highly recommended</strong> for getting to the chateau and exploring France
            at your leisure. The drive to the Chateau takes about 1 hour through beautiful countryside.
          </p>
          <p style={textStyle}>
            <strong>Recommended Rental Companies:</strong>
          </p>

          <div style={boxStyle}>
            <p style={textStyle}>
              <strong>Europcar Bordeaux Gare Saint Jean</strong><br/>
              📍 Bordeaux Airport & Downtown Bordeaux<br/>
              ✓ Great rates for multi-day rentals<br/>
              🌐 <a href="#" style={{ color: accent }}>Franceautorentals.com</a>
            </p>
          </div>

          <div style={boxStyle}>
            <p style={textStyle}>
              <strong>Enterprise Location Voiture</strong><br/>
              📍 All major airports<br/>
              ✓ Wide selection of vehicles including automatics<br/>
              🌐 <a href="#" style={{ color: accent }}>europcar.it</a>
            </p>
          </div>

          <div style={{
            backgroundColor: `${accent}15`,
            padding: isMobile ? 16 : 20,
            borderRadius: 8,
            border: `2px solid ${accent}40`,
            marginTop: 20
          }}>
            <p style={{
              ...textStyle,
              marginBottom: 8,
              fontWeight: 600
            }}>
              💡 Driving Tips for Europe:
            </p>
            <ul style={{
              fontFamily: bodyFont,
              fontSize: isMobile ? 15 : 16,
              lineHeight: 1.6,
              marginLeft: isMobile ? 16 : 20,
              marginBottom: 0
            }}>
              <li>Request an automatic transmission if you're not comfortable with manual</li>
              <li>GPS is essential for navigating rural France</li>
              <li>International Driver's Permit recommended (check with rental company)</li>
              <li>Consider comprehensive insurance - French roads can be narrow!</li>
              <li>Parking at the chateau is plentiful and free</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Directions to chateau */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Directions to Chateau de La Valouze</h2>
        <div style={boxStyle}>
          <p style={textStyle}>
            <strong>Address:</strong><br/>
            Château de la Valouze<br/>
            24490 La Roche-Chalais<br/>
            France
          </p>
          <p style={textStyle}>
            <strong>GPS Coordinates:</strong> 45.0830 N, 0.0016° E
          </p>
          <p style={textStyle}>
            <strong>From Bordeaux Airport (FLR):</strong><br/>
            Please see this <a href="https://www.google.com/maps/dir/Bordeaux+A%C3%A9roport+(BOD),+M%C3%A9rignac,+France/Ch%C3%A2teau+de+la+Valouze,+24490+La+Roche-Chalais,+France/@45.1279199,-0.2140204,10.86z/data=!4m14!4m13!1m5!1m1!1s0xd54daf55f7d4389:0x610c52b21795ac26!2m2!1d-0.7129039!2d44.82968!1m5!1m1!1s0x47fffd5733be2973:0x2505176c062c4961!2m2!1d0.0111972!2d45.140968!5i2?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D" target="_blank" style={{ color: accent }}>route</a> for driving directions
          </p>
          <p style={{
            ...textStyle,
            fontSize: 16,
            fontStyle: 'italic',
            marginBottom: 0
          }}>
            Detailed driving directions with photos will be emailed to all guests one month before
            the wedding.
          </p>
        </div>
      </section>

      {/* Travel Documents */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Travel Documents</h2>
        <p style={textStyle}>
          <strong>For US Citizens:</strong> Starting in 2026, travel to Europe for US passport holders will require an ETIAS form. These are good for three years, and can be applied for online.
          Passports must be valid for at least 3 months beyond your planned departure from France.
        </p>
        <p style={textStyle}>
          <strong>For Non-US Citizens:</strong> Please check visa requirements for France based on your
          nationality. Visit the French Ministry of Foreign Affairs website or consult your local
          French consulate.
        </p>
      </section>

      {/* Arrival Times */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>When to Arrive</h2>
        <p style={textStyle}>
          We recommend arriving at the chateau by <strong>Thursday, October 1st</strong> in time for
          the Welcome Reception at 6:00 PM. This gives you time to settle in and shake off any jet lag
          before the weekend festivities begin!
        </p>
        <p style={textStyle}>
          Most guests depart on <strong>Sunday, October 4th</strong> after the Farewell Brunch.
          If you need to leave earlier or want to stay longer in the area, please let us know and
          we can help coordinate.
        </p>
      </section>

      {/* Extending Your Trip */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Extending Your Stay</h2>
        <p style={textStyle}>
          France is magical in October! If you're traveling all the way to France, we highly recommend
          extending your trip to explore the region. Here are some nearby highlights:
        </p>
        <ul style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 16 : 18,
          lineHeight: 1.8,
          marginLeft: isMobile ? 16 : 20
        }}>
          <li><strong>Bordeaux</strong> (1 hour) - Historic city center, riverfront quays, world-class wine</li>
          <li><strong>Saint‑Émilion</strong> (45 min) - UNESCO medieval village surrounded by premier vineyards</li>
          <li><strong>Arcachon & Dune du Pilat</strong> (1.5 hours) - Beaches, oyster huts, Europe’s tallest sand dune</li>
          <li><strong>Médoc Wine Route</strong> (1.5–2 hours) - Margaux, Pauillac, and grand château tastings</li>
          <li><strong>Dordogne Valley (Sarlat, Beynac)</strong> (1.5–2 hours) - Castles, rivers, prehistoric caves</li>
          <li><strong>Cognac</strong> (1.5 hours) - Historic houses and distillery tours</li>
        </ul>
        <p style={textStyle}>
          We're happy to share our favorite restaurants, wineries, and hidden gems - just ask!
        </p>
      </section>

      {/* Contact */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>Questions About Travel?</h2>
        <p style={textStyle}>
          Planning international travel can be complex. If you have any questions or need help with
          your travel arrangements, please don't hesitate to reach out. We want to make your journey
          to France as smooth and stress-free as possible!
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
          See you in France!
        </p>
      </div>
    </main>
  )
}

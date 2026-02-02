import { siteConfig } from '../siteConfig'
import type { ReactNode } from 'react'

type FAQItem = {
  question: string
  answer: string | ReactNode
}

export default function FAQPage() {
  const accent = siteConfig.theme.accentColor
  const headingFont = siteConfig.theme.headingFont || 'serif'
  const bodyFont = siteConfig.theme.bodyFont || 'serif'

  const faqs: FAQItem[] = [
    {
      question: "What is the dress code?",
      answer: "The ceremony and reception are Formal/Black Tie Optional. The ceremony will be outdoors, weather pending, so please consider comfortable footwear for grass and cobblestones. Ladies, block heels or wedges are recommended! For other events throughout the weekend, smart casual attire is appropriate."
    },
    {
      question: "Are children welcome?",
      answer: "We love your little ones, but we've decided to make this an adults-only celebration. We hope this allows parents to relax and enjoy the weekend in beautiful France!"
    },
    {
      question: "When should I arrive and depart?",
      answer: "We recommend arriving at the chateau by Thursday, October 1st in time for the Welcome Reception at 6:00 PM. Most guests will depart on Sunday, October 4 after the Farewell Brunch. If you need to adjust your schedule, please let us know and we can help coordinate."
    },
    {
      question: "What airport should I fly into?",
      answer: "There are two options. You can fly into Bordeaux Airport (BOD) or Paris Airport (CDG). We recommend Bordeaux Airport as it's the closest and offers the most convenient access to the French countryside, but this will likely require a connecting flight for most of you. From the Bordeaux Airport, its a one hour drive to the chateau!"
    },
    {
      question: "Do I need to rent a car?",
      answer: "A rental car is highly recommended for exploring France at your own pace. However, we will work to coordinate transportation for Bordeaux to the chateau on Thursday afternoon and back to Bordeaux on Sunday afternoon. More details to come."
    },
    {
      question: "Where will I be staying?",
      answer: "All accommodations are provided at Chateau de La Valouze for the duration of the wedding weekend (October 1st - 4th). Room assignments will be sent closer to the date. If you'd like to extend your stay in France before or after the wedding, we're happy to provide recommendations!"
    },
    {
      question: "Do I need a visa to travel to France?",
      answer: "YES! While not formally a visa, travel to Europe for US passport holders will require an ETIAS form. These are good for three years, and can be applied for online. "
    },
    {
      question: "What's the weather like in October?",
      answer: "October in France is beautiful! Expect daytime temperatures around 60-70°F (16-21°C) with cooler evenings around 55 (13). We recommend bringing layers for the evening and comfortable walking shoes for exploring."
    },
    {
      question: "Can I take photos during the ceremony?",
      answer: "We have hired a professional photographer to capture the ceremony. We kindly ask that you enjoy the moment unplugged during the ceremony itself - no phones or cameras please! Feel free to take all the photos you'd like during the reception and other events. We'd also love for you to share your photos on our Photos page!"
    },
    {
      question: "What if I have dietary restrictions?",
      answer: "Please let us know about any dietary restrictions, allergies, or special dietary needs on your RSVP form. Our chef can accommodate vegetarian, vegan, gluten-free, and other requirements. We want to make sure everyone has a wonderful dining experience!"
    },
    {
      question: "What should I do if I need to extend my stay?",
      answer: "We highly encourage you to explore France and Bordeaux while you're here! There are many vineyards and wineries nearby. We're happy to share our favorite restaurants, wineries, and hidden gems - just ask!"
    },
    {
      question: "Will there be Wi-Fi at the chateau?",
      answer: "Yes, the chateau has Wi-Fi available throughout the property. However, we encourage you to disconnect when possible and enjoy the beautiful surroundings and great company!"
    },
    {
      question: "What if I have accessibility needs?",
      answer: "Please let us know about any accessibility requirements when you RSVP. The chateau has some accessibility features, and we want to ensure everyone can fully enjoy the celebration."
    },
    {
      question: "Can I bring a plus one?",
      answer: "Plus ones are indicated on your invitation. When you RSVP, you'll have the opportunity to let us know if you're bringing a guest and provide their name."
    },
    {
      question: "Is there parking at the chateau?",
      answer: "Yes! There is plentiful free parking at the chateau. You won't need to worry about finding a spot."
    },
    {
      question: "What if I can't make it?",
      answer: "We'll miss you! Please let us know as soon as possible via the RSVP form so we can plan accordingly. We completely understand that international travel isn't always possible."
    },
    {
      question: "Who do I contact if I have more questions?",
      answer: <>Feel free to reach out to us directly with any questions or concerns. We're here to help make your journey to France as smooth as possible! You can also check our <a href="/details" style={{ color: accent, textDecoration: 'underline' }}>Details</a> and <a href="/travel" style={{ color: accent, textDecoration: 'underline' }}>Travel</a> pages for more information.</>
    }
  ]

  // Check if mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

  return (
    <main style={{
      padding: isMobile ? '32px 16px 48px' : '48px 16px 64px',
      maxWidth: 800,
      margin: '0 auto'
    }}>
      <h1 style={{
        fontFamily: headingFont,
        fontSize: isMobile ? 32 : 48,
        marginTop: 8,
        marginBottom: 8,
        color: accent,
        textAlign: 'center',
        letterSpacing: isMobile ? 1 : 3
      }}>
        Frequently Asked Questions
      </h1>

      <p style={{
        textAlign: 'center',
        fontFamily: bodyFont,
        fontSize: isMobile ? 16 : 20,
        marginBottom: isMobile ? 32 : 48,
        color: '#666'
      }}>
        Everything you need to know about celebrating with us in France
      </p>

      <div style={{ marginTop: isMobile ? 24 : 32 }}>
        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              marginBottom: isMobile ? 24 : 32,
              paddingBottom: isMobile ? 24 : 32,
              borderBottom: index < faqs.length - 1 ? `1px solid ${accent}20` : 'none'
            }}
          >
            <h3 style={{
              fontFamily: bodyFont,
              fontSize: isMobile ? 18 : 20,
              fontWeight: 600,
              color: accent,
              marginTop: 0,
              marginBottom: 12
            }}>
              {faq.question}
            </h3>
            <p style={{
              fontFamily: bodyFont,
              fontSize: isMobile ? 16 : 17,
              lineHeight: 1.8,
              color: '#444',
              margin: 0
            }}>
              {faq.answer}
            </p>
          </div>
        ))}
      </div>

      <div style={{
        textAlign: 'center',
        marginTop: isMobile ? 40 : 64,
        padding: isMobile ? 20 : 32,
        backgroundColor: `${accent}10`,
        borderRadius: 12,
        border: `1px solid ${accent}30`
      }}>
        <p style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 16 : 18,
          lineHeight: 1.8,
          marginBottom: 0
        }}>
          Still have questions? Don't hesitate to reach out to us directly!
        </p>
      </div>
    </main>
  )
}

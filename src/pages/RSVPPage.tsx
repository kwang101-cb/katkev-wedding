import { useState } from 'react'
import type { FormEvent } from 'react'
import { siteConfig } from '../siteConfig'

export default function RSVPPage() {
  const [formData, setFormData] = useState({
    name: '',
    attending: '',
    plusOne: '',
    plusOneName: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const accent = siteConfig.theme.accentColor
  const headingFont = siteConfig.theme.headingFont || 'serif'
  const bodyFont = siteConfig.theme.bodyFont || 'serif'

  // Check if mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

  // Replace this URL with your Google Apps Script web app URL
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby-MLzQNmz5LMvzvBvRgs2AajNIx2e0-T6UTwveTIE5B2bRIlsF38iuD1RkIx6_L1G3/exec'

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.attending) {
      alert('Please fill in all required fields')
      return
    }

    if (formData.attending === 'yes' && !formData.plusOne) {
      alert('Please indicate if you will bring a plus one')
      return
    }

    if (formData.plusOne === 'yes' && !formData.plusOneName.trim()) {
      alert('Please enter your plus one\'s name')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          attending: formData.attending,
          plusOne: formData.attending === 'yes' ? formData.plusOne : 'N/A',
          plusOneName: formData.plusOne === 'yes' ? formData.plusOneName : 'N/A',
          timestamp: new Date().toISOString()
        })
      })

      // Note: no-cors mode doesn't allow reading the response
      // We'll assume success if no error is thrown
      setSubmitStatus('success')
      setFormData({ name: '', attending: '', plusOne: '', plusOneName: '' })
    } catch (error) {
      console.error('Error submitting RSVP:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main style={{
      padding: isMobile ? '24px 16px 48px' : '32px 16px 64px',
      maxWidth: 600,
      margin: '0 auto'
    }}>
      <h1 style={{
        fontFamily: headingFont,
        fontSize: isMobile ? 36 : 48,
        marginTop: 8,
        marginBottom: 8,
        color: accent
      }}>
        RSVP
      </h1>

      <p style={{
        lineHeight: 1.8,
        fontFamily: bodyFont,
        fontSize: isMobile ? 16 : 18,
        marginBottom: isMobile ? 24 : 32
      }}>
        We can't wait to celebrate with you! Please let us know if you'll be joining us in Tuscany.
      </p>

      {submitStatus === 'success' && (
        <div style={{
          padding: '16px 20px',
          backgroundColor: '#d4edda',
          border: '1px solid #c3e6cb',
          borderRadius: 8,
          marginBottom: 24,
          fontFamily: bodyFont
        }}>
          Thank you for your RSVP! We're excited to celebrate with you.
        </div>
      )}

      {submitStatus === 'error' && (
        <div style={{
          padding: '16px 20px',
          backgroundColor: '#f8d7da',
          border: '1px solid #f5c6cb',
          borderRadius: 8,
          marginBottom: 24,
          fontFamily: bodyFont
        }}>
          Oops! There was an error submitting your RSVP. Please try again or contact us directly.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ fontFamily: bodyFont }}>
        {/* Name Field */}
        <div style={{ marginBottom: 24 }}>
          <label style={{
            display: 'block',
            marginBottom: 8,
            fontWeight: 600,
            fontSize: 16
          }}>
            Your Name(s) <span style={{ color: accent }}>*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="First and Last Name"
            required
            style={{
              width: '100%',
              padding: '12px 16px',
              fontSize: 16,
              fontFamily: bodyFont,
              border: `1px solid ${accent}40`,
              borderRadius: 8,
              boxSizing: 'border-box',
              backgroundColor: siteConfig.theme.backgroundColor
            }}
          />
        </div>

        {/* Attending Field */}
        <div style={{ marginBottom: 24 }}>
          <label style={{
            display: 'block',
            marginBottom: 12,
            fontWeight: 600,
            fontSize: 16
          }}>
            Will you be attending? <span style={{ color: accent }}>*</span>
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              padding: '12px 16px',
              border: `2px solid ${formData.attending === 'yes' ? accent : `${accent}30`}`,
              borderRadius: 8,
              backgroundColor: formData.attending === 'yes' ? `${accent}10` : 'transparent',
              transition: 'all 0.2s'
            }}>
              <input
                type="radio"
                name="attending"
                value="yes"
                checked={formData.attending === 'yes'}
                onChange={(e) => setFormData({ ...formData, attending: e.target.value, plusOne: '', plusOneName: '' })}
                style={{ marginRight: 12, accentColor: accent }}
              />
              <span style={{ fontSize: 16 }}>Yes, I'll be there!</span>
            </label>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              padding: '12px 16px',
              border: `2px solid ${formData.attending === 'no' ? accent : `${accent}30`}`,
              borderRadius: 8,
              backgroundColor: formData.attending === 'no' ? `${accent}10` : 'transparent',
              transition: 'all 0.2s'
            }}>
              <input
                type="radio"
                name="attending"
                value="no"
                checked={formData.attending === 'no'}
                onChange={(e) => setFormData({ ...formData, attending: e.target.value, plusOne: '', plusOneName: '' })}
                style={{ marginRight: 12, accentColor: accent }}
              />
              <span style={{ fontSize: 16 }}>Sorry, I can't make it</span>
            </label>
          </div>
        </div>

        {/* Plus One Field - Only show if attending */}
        {formData.attending === 'yes' && (
          <div style={{ marginBottom: 32 }}>
            <label style={{
              display: 'block',
              marginBottom: 12,
              fontWeight: 600,
              fontSize: 16
            }}>
              Will you be bringing a plus one? <span style={{ color: accent }}>*</span>
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                padding: '12px 16px',
                border: `2px solid ${formData.plusOne === 'yes' ? accent : `${accent}30`}`,
                borderRadius: 8,
                backgroundColor: formData.plusOne === 'yes' ? `${accent}10` : 'transparent',
                transition: 'all 0.2s'
              }}>
                <input
                  type="radio"
                  name="plusOne"
                  value="yes"
                  checked={formData.plusOne === 'yes'}
                  onChange={(e) => setFormData({ ...formData, plusOne: e.target.value })}
                  style={{ marginRight: 12, accentColor: accent }}
                />
                <span style={{ fontSize: 16 }}>Yes, bringing a guest</span>
              </label>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                padding: '12px 16px',
                border: `2px solid ${formData.plusOne === 'no' ? accent : `${accent}30`}`,
                borderRadius: 8,
                backgroundColor: formData.plusOne === 'no' ? `${accent}10` : 'transparent',
                transition: 'all 0.2s'
              }}>
                <input
                  type="radio"
                  name="plusOne"
                  value="no"
                  checked={formData.plusOne === 'no'}
                  onChange={(e) => setFormData({ ...formData, plusOne: e.target.value, plusOneName: '' })}
                  style={{ marginRight: 12, accentColor: accent }}
                />
                <span style={{ fontSize: 16 }}>No, just me</span>
              </label>
            </div>

            {/* Plus One Name Field - Only show if bringing a guest */}
            {formData.plusOne === 'yes' && (
              <div style={{ marginTop: 20 }}>
                <label style={{
                  display: 'block',
                  marginBottom: 8,
                  fontWeight: 600,
                  fontSize: 16
                }}>
                  Guest's Name <span style={{ color: accent }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.plusOneName}
                  onChange={(e) => setFormData({ ...formData, plusOneName: e.target.value })}
                  placeholder="First and Last Name"
                  required
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    fontSize: 16,
                    fontFamily: bodyFont,
                    border: `1px solid ${accent}40`,
                    borderRadius: 8,
                    boxSizing: 'border-box',
                    backgroundColor: siteConfig.theme.backgroundColor
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            width: '100%',
            padding: '16px 32px',
            fontSize: 18,
            fontFamily: headingFont,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: 'uppercase',
            backgroundColor: accent,
            color: 'white',
            border: 'none',
            borderRadius: 8,
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            opacity: isSubmitting ? 0.6 : 1,
            transition: 'all 0.2s',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}
          onMouseEnter={(e) => {
            if (!isSubmitting) {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.2)'
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'
          }}
        >
          {isSubmitting ? 'Submitting...' : 'Submit RSVP'}
        </button>
      </form>

      <p style={{
        marginTop: 32,
        fontSize: 14,
        color: '#666',
        fontFamily: bodyFont,
        textAlign: 'center'
      }}>
        Questions? Feel free to reach out to us directly!
      </p>
    </main>
  )
}

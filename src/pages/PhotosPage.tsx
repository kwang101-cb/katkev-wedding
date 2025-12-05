import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { siteConfig } from '../siteConfig'

export default function PhotosPage() {
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null)
  const [uploaderName, setUploaderName] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const accent = siteConfig.theme.accentColor
  const headingFont = siteConfig.theme.headingFont || 'serif'
  const bodyFont = siteConfig.theme.bodyFont || 'serif'

  // Check if mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768

  // Replace this URL with your Google Apps Script web app URL
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwC1KgcmS6KTGbYmcXdXlY-EE6X5i3bkaf20B71KQQKdwbgvfT-5wO_-rIvaWRS0VIo/exec'

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFiles(e.target.files)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!selectedFiles || selectedFiles.length === 0) {
      alert('Please select at least one photo to upload')
      return
    }

    if (!uploaderName.trim()) {
      alert('Please enter your name')
      return
    }

    setIsUploading(true)
    setUploadStatus('idle')

    try {
      // Upload each file
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i]
        const reader = new FileReader()

        await new Promise((resolve, reject) => {
          reader.onload = async () => {
            try {
              const base64Data = reader.result as string
              const base64Content = base64Data.split(',')[1] // Remove data URL prefix
              const sanitizedPrefix = uploaderName.trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, ' ').slice(0, 50)
              const prefixedName = sanitizedPrefix ? `${sanitizedPrefix} - ${file.name}` : file.name

              await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  fileName: prefixedName,
                  fileData: base64Content,
                  mimeType: file.type,
                  uploaderName: uploaderName,
                  timestamp: new Date().toISOString()
                })
              })

              resolve(true)
            } catch (error) {
              reject(error)
            }
          }

          reader.onerror = () => reject(reader.error)
          reader.readAsDataURL(file)
        })
      }

      setUploadStatus('success')
      setSelectedFiles(null)
      setUploaderName('')
      // Reset file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement
      if (fileInput) fileInput.value = ''
    } catch (error) {
      console.error('Error uploading photos:', error)
      setUploadStatus('error')
    } finally {
      setIsUploading(false)
    }
  }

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
        Share Your Photos
      </h1>

      <p style={{
        textAlign: 'center',
        fontFamily: bodyFont,
        fontSize: isMobile ? 16 : 20,
        marginBottom: isMobile ? 32 : 48,
        color: '#666',
        lineHeight: 1.6
      }}>
        Help us make the wedding weekend extra special! Upload your favorite photos of us, and we'll share them throughout the celebration.
      </p>

      {uploadStatus === 'success' && (
        <div style={{
          padding: '16px 20px',
          backgroundColor: '#d4edda',
          border: '1px solid #c3e6cb',
          borderRadius: 8,
          marginBottom: 24,
          fontFamily: bodyFont,
          textAlign: 'center'
        }}>
          Thank you for sharing your photos! They've been uploaded successfully.
        </div>
      )}

      {uploadStatus === 'error' && (
        <div style={{
          padding: '16px 20px',
          backgroundColor: '#f8d7da',
          border: '1px solid #f5c6cb',
          borderRadius: 8,
          marginBottom: 24,
          fontFamily: bodyFont,
          textAlign: 'center'
        }}>
          Oops! There was an error uploading your photos. Please try again or contact us directly.
        </div>
      )}

      <div style={{
        backgroundColor: `${accent}08`,
        padding: isMobile ? 20 : 32,
        borderRadius: 12,
        border: `1px solid ${accent}30`,
        marginBottom: isMobile ? 24 : 32
      }}>
        <form onSubmit={handleSubmit} style={{ fontFamily: bodyFont }}>
          {/* Name Field */}
          <div style={{ marginBottom: 24 }}>
            <label style={{
              display: 'block',
              marginBottom: 8,
              fontWeight: 600,
              fontSize: 16
            }}>
              Your Name <span style={{ color: accent }}>*</span>
            </label>
            <input
              type="text"
              value={uploaderName}
              onChange={(e) => setUploaderName(e.target.value)}
              placeholder="So we know who to thank!"
              required
              disabled={isUploading}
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

          {/* File Upload Field */}
          <div style={{ marginBottom: 24 }}>
            <label style={{
              display: 'block',
              marginBottom: 8,
              fontWeight: 600,
              fontSize: 16
            }}>
              Select Photos <span style={{ color: accent }}>*</span>
            </label>
            <input
              type="file"
              onChange={handleFileChange}
              accept="image/*"
              multiple
              required
              disabled={isUploading}
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: 16,
                fontFamily: bodyFont,
                border: `1px solid ${accent}40`,
                borderRadius: 8,
                boxSizing: 'border-box',
                backgroundColor: siteConfig.theme.backgroundColor,
                cursor: isUploading ? 'not-allowed' : 'pointer'
              }}
            />
            <p style={{
              fontSize: 14,
              color: '#666',
              marginTop: 8,
              marginBottom: 0
            }}>
              You can select multiple photos at once. Accepted formats: JPG, PNG, HEIC
            </p>
          </div>

          {selectedFiles && selectedFiles.length > 0 && (
            <div style={{
              padding: '12px 16px',
              backgroundColor: `${accent}15`,
              borderRadius: 8,
              marginBottom: 24,
              fontSize: 14
            }}>
              <strong>{selectedFiles.length}</strong> photo{selectedFiles.length !== 1 ? 's' : ''} selected
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isUploading}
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
              cursor: isUploading ? 'not-allowed' : 'pointer',
              opacity: isUploading ? 0.6 : 1,
              transition: 'all 0.2s',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
            onMouseEnter={(e) => {
              if (!isUploading) {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.2)'
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'
            }}
          >
            {isUploading ? 'Uploading...' : 'Upload Photos'}
          </button>
        </form>
      </div>

      <div style={{
        backgroundColor: `${accent}05`,
        padding: isMobile ? 20 : 24,
        borderRadius: 12,
        border: `1px solid ${accent}20`
      }}>
        <h2 style={{
          fontFamily: headingFont,
          fontSize: isMobile ? 18 : 20,
          color: accent,
          marginTop: 0,
          marginBottom: 16
        }}>
          What We're Looking For
        </h2>
        <ul style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 15 : 16,
          lineHeight: 1.8,
          marginLeft: isMobile ? 16 : 20,
          marginBottom: 0
        }}>
          <li>Photos of Kat & Kev together or individually</li>
          <li>Candid moments, special memories, or fun adventures</li>
          <li>Old photos, recent photos - all are welcome!</li>
          <li>High-resolution photos work best for display</li>
          <li>Upload as many as you'd like - we can't wait to see them all!</li>
        </ul>
      </div>

      <div style={{
        textAlign: 'center',
        marginTop: isMobile ? 24 : 32,
        padding: isMobile ? 20 : 24,
        backgroundColor: `${accent}10`,
        borderRadius: 12,
        border: `1px solid ${accent}30`
      }}>
        <p style={{
          fontFamily: bodyFont,
          fontSize: isMobile ? 15 : 16,
          marginBottom: 0,
          fontStyle: 'italic'
        }}>
          Thank you for helping us create a beautiful slideshow for the wedding weekend!
        </p>
      </div>
    </main>
  )
}

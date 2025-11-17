import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getUserProfile } from '../utils/localStorage'
import { setPendingReading, PendingReading, addReadingToHistory, ReadingHistory } from '../utils/localStorage'
import { sendReadingToChatGPT } from '../services/chatgpt'
import { zodiacSigns, ZodiacSign } from '../data/zodiacSigns'
import './HoroscopeReadingScreen.css'

const HoroscopeReadingScreen = () => {
  const navigate = useNavigate()
  const [userProfile, setUserProfile] = useState<ReturnType<typeof getUserProfile>>(null)
  const [selectedZodiac, setSelectedZodiac] = useState<ZodiacSign | null>(null)
  const [birthDate, setBirthDate] = useState<string>('')
  const [birthTime, setBirthTime] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const profile = getUserProfile()
    setUserProfile(profile)
  }, [])

  const handleContinue = async () => {
    if (!userProfile) {
      setError('Kullanıcı bilgileri bulunamadı')
      return
    }

    if (!selectedZodiac) {
      setError('Lütfen burcunuzu seçiniz')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // ChatGPT'ye gönder
      const response = await sendReadingToChatGPT({
        userProfile: {
          name: userProfile.name,
          age: userProfile.age!,
          relationshipStatus: userProfile.relationshipStatus || '',
        },
        readingType: 'Yıldız Haritası',
        additionalData: {
          birthInfo: {
            zodiacSign: selectedZodiac,
            birthDate: birthDate || undefined,
            birthTime: birthTime || undefined,
          },
        },
      })

      // Fal ID'si oluştur
      const readingId = Date.now().toString()

      // Bekleyen fal olarak kaydet
      const pendingReading: PendingReading = {
        id: readingId,
        type: 'Yıldız Haritası',
        images: [],
        userProfile: userProfile,
        status: 'ready',
        result: response.interpretation,
      }

      setPendingReading(pendingReading)

      // Geçmişe ekle
      const historyReading: ReadingHistory = {
        id: readingId,
        type: 'Yıldız Haritası',
        images: [],
        interpretation: response.interpretation,
        createdAt: new Date().toISOString(),
        userProfile: userProfile,
      }
      addReadingToHistory(historyReading)

      // Ana sayfaya yönlendir
      navigate('/')
    } catch (error) {
      console.error('Fal gönderme hatası:', error)
      setError('Fal gönderilirken bir hata oluştu. Lütfen tekrar deneyin.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleBack = () => {
    navigate(-1)
  }

  const getRelationshipLabel = (status: string | null): string => {
    const labels: Record<string, string> = {
      single: 'Bekar',
      'in-relationship': 'İlişkisi Var',
      married: 'Evli',
      complicated: 'Karmaşık',
    }
    return labels[status || ''] || 'Belirtilmemiş'
  }

  return (
    <div className="horoscope-reading-screen">
      {/* Header with Back Button */}
      <div className="horoscope-reading-header">
        <button className="back-button" onClick={handleBack} aria-label="Geri">
          <ArrowLeft size={24} />
        </button>
        <h1 className="horoscope-reading-title">Yıldız Haritası</h1>
        <div style={{ width: 48 }}></div> {/* Spacer for centering */}
      </div>

      <div className="horoscope-reading-container">
        {/* Kullanıcı Bilgileri */}
        <div className="user-info-section">
          <h2 className="section-title">Bilgileriniz</h2>
          <div className="user-info-card">
            <div className="info-item">
              <span className="info-label">İsim:</span>
              <span className="info-value">{userProfile?.name || 'Belirtilmemiş'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Yaş:</span>
              <span className="info-value">
                {userProfile?.age ? `${userProfile.age} yaşında` : 'Belirtilmemiş'}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">İlişki Durumu:</span>
              <span className="info-value">
                {userProfile?.relationshipStatus
                  ? getRelationshipLabel(userProfile.relationshipStatus)
                  : 'Belirtilmemiş'}
              </span>
            </div>
          </div>
        </div>

        {/* Burç ve Doğum Bilgileri */}
        <div className="birth-info-section">
          <h2 className="section-title">Burç ve Doğum Bilgileri</h2>
          
          {/* Burç Seçimi */}
          <div className="zodiac-selection">
            <label className="form-label">Burcunuz <span className="required">*</span></label>
            <div className="zodiac-signs-grid">
              {zodiacSigns.map((sign) => {
                const isSelected = selectedZodiac?.id === sign.id
                return (
                  <div
                    key={sign.id}
                    className={`zodiac-sign-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedZodiac(sign)}
                    style={
                      {
                        '--sign-color': sign.color,
                      } as React.CSSProperties
                    }
                  >
                    <div className="zodiac-icon">{sign.icon}</div>
                    <div className="zodiac-name">{sign.name}</div>
                    <div className="zodiac-date">{sign.dateRange}</div>
                    <div className="zodiac-element">{sign.element}</div>
                    {isSelected && (
                      <div className="zodiac-selected-indicator">
                        <span>✓</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Doğum Tarihi */}
          <div className="form-group">
            <label htmlFor="birth-date" className="form-label">
              Doğum Tarihi (Opsiyonel)
            </label>
            <input
              id="birth-date"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="form-input"
              max={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Doğum Saati */}
          <div className="form-group">
            <label htmlFor="birth-time" className="form-label">
              Doğum Saati (Opsiyonel)
            </label>
            <input
              id="birth-time"
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              className="form-input"
            />
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        {/* Devam Et Butonu */}
        <button
          className="continue-button"
          onClick={handleContinue}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Gönderiliyor...
            </>
          ) : (
            <>
              Fal Bak
              <ArrowRight size={20} />
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default HoroscopeReadingScreen


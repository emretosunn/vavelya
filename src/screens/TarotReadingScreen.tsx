import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { getUserProfile } from '../utils/localStorage'
import { setPendingReading, PendingReading, addReadingToHistory, ReadingHistory } from '../utils/localStorage'
import { sendReadingToChatGPT } from '../services/chatgpt'
import { majorArcanaCards, TarotCard } from '../data/tarotCards'
import './TarotReadingScreen.css'

const TarotReadingScreen = () => {
  const navigate = useNavigate()
  const [userProfile, setUserProfile] = useState<ReturnType<typeof getUserProfile>>(null)
  const [selectedCards, setSelectedCards] = useState<TarotCard[]>([])
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const profile = getUserProfile()
    setUserProfile(profile)
  }, [])

  const handleCardSelect = (card: TarotCard) => {
    if (selectedCards.find((c) => c.id === card.id)) {
      // Kart zaten seçili, kaldır
      setSelectedCards(selectedCards.filter((c) => c.id !== card.id))
    } else {
      // Maksimum 3 kart seçilebilir
      if (selectedCards.length < 3) {
        setSelectedCards([...selectedCards, card])
      } else {
        setError('Maksimum 3 kart seçebilirsiniz')
        setTimeout(() => setError(''), 3000)
      }
    }
  }

  const handleRemoveCard = (cardId: string) => {
    setSelectedCards(selectedCards.filter((c) => c.id !== cardId))
  }

  const handleContinue = async () => {
    if (!userProfile) {
      setError('Kullanıcı bilgileri bulunamadı')
      return
    }

    if (selectedCards.length === 0) {
      setError('Lütfen en az 1 kart seçiniz')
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
        readingType: 'Tarot',
        additionalData: {
          selectedCards: selectedCards,
        },
      })

      // Fal ID'si oluştur
      const readingId = Date.now().toString()

      // Bekleyen fal olarak kaydet
      const pendingReading: PendingReading = {
        id: readingId,
        type: 'Tarot',
        images: [],
        userProfile: userProfile,
        status: 'ready',
        result: response.interpretation,
      }

      setPendingReading(pendingReading)

      // Geçmişe ekle
      const historyReading: ReadingHistory = {
        id: readingId,
        type: 'Tarot',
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
    <div className="tarot-reading-screen">
      {/* Header with Back Button */}
      <div className="tarot-reading-header">
        <button className="back-button" onClick={handleBack} aria-label="Geri">
          <ArrowLeft size={24} />
        </button>
        <h1 className="tarot-reading-title">Tarot</h1>
        <div style={{ width: 48 }}></div> {/* Spacer for centering */}
      </div>

      <div className="tarot-reading-container">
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

        {/* Kart Seçimi */}
        <div className="cards-selection-section">
          <h2 className="section-title">
            Tarot Kartları Seçin
            <span className="selection-count">
              ({selectedCards.length}/3)
            </span>
          </h2>
          <p className="section-subtitle">
            Size rehberlik edecek kartları seçin (1-3 kart)
          </p>

          {/* Seçilen Kartlar */}
          {selectedCards.length > 0 && (
            <div className="selected-cards-preview">
              <h3 className="preview-title">Seçilen Kartlar</h3>
              <div className="selected-cards-list">
                {selectedCards.map((card) => {
                  const Icon = card.icon
                  return (
                    <div key={card.id} className="selected-card-item">
                      <div className="selected-card-icon" style={{ color: card.color }}>
                        <Icon size={24} />
                      </div>
                      <div className="selected-card-info">
                        <span className="selected-card-name">{card.nameTurkish}</span>
                        <span className="selected-card-name-en">{card.name}</span>
                      </div>
                      <button
                        className="remove-card-button"
                        onClick={() => handleRemoveCard(card.id)}
                        aria-label="Kartı kaldır"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Kart Grid */}
          <div className="tarot-cards-grid">
            {majorArcanaCards.map((card) => {
              const Icon = card.icon
              const isSelected = selectedCards.find((c) => c.id === card.id) !== undefined
              return (
                <div
                  key={card.id}
                  className={`tarot-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleCardSelect(card)}
                  style={
                    {
                      '--card-color': card.color,
                    } as React.CSSProperties
                  }
                >
                  <div className="tarot-card-icon">
                    <Icon size={32} />
                  </div>
                  <div className="tarot-card-name">{card.nameTurkish}</div>
                  <div className="tarot-card-name-en">{card.name}</div>
                  {isSelected && (
                    <div className="card-selected-indicator">
                      <span>✓</span>
                    </div>
                  )}
                </div>
              )
            })}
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

export default TarotReadingScreen


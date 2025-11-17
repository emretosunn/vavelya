import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { getUserProfile } from '../utils/localStorage'
import { setPendingReading, PendingReading, addReadingToHistory, ReadingHistory } from '../utils/localStorage'
import { sendReadingToChatGPT } from '../services/chatgpt'
import { loveQuestions, LoveQuestion } from '../data/loveQuestions'
import './LoveReadingScreen.css'

const LoveReadingScreen = () => {
  const navigate = useNavigate()
  const [userProfile, setUserProfile] = useState<ReturnType<typeof getUserProfile>>(null)
  const [selectedQuestions, setSelectedQuestions] = useState<LoveQuestion[]>([])
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const profile = getUserProfile()
    setUserProfile(profile)
  }, [])

  const handleQuestionSelect = (question: LoveQuestion) => {
    if (selectedQuestions.find((q) => q.id === question.id)) {
      // Soru zaten seçili, kaldır
      setSelectedQuestions(selectedQuestions.filter((q) => q.id !== question.id))
    } else {
      // Maksimum 3 soru seçilebilir
      if (selectedQuestions.length < 3) {
        setSelectedQuestions([...selectedQuestions, question])
      } else {
        setError('Maksimum 3 soru seçebilirsiniz')
        setTimeout(() => setError(''), 3000)
      }
    }
  }

  const handleRemoveQuestion = (questionId: string) => {
    setSelectedQuestions(selectedQuestions.filter((q) => q.id !== questionId))
  }

  const handleContinue = async () => {
    if (!userProfile) {
      setError('Kullanıcı bilgileri bulunamadı')
      return
    }

    if (selectedQuestions.length === 0) {
      setError('Lütfen en az 1 soru seçiniz')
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
        readingType: 'Aşk Falı',
        additionalData: {
          selectedQuestions: selectedQuestions,
        },
      })

      // Fal ID'si oluştur
      const readingId = Date.now().toString()

      // Bekleyen fal olarak kaydet
      const pendingReading: PendingReading = {
        id: readingId,
        type: 'Aşk Falı',
        images: [],
        userProfile: userProfile,
        status: 'ready',
        result: response.interpretation,
      }

      setPendingReading(pendingReading)

      // Geçmişe ekle
      const historyReading: ReadingHistory = {
        id: readingId,
        type: 'Aşk Falı',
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
    <div className="love-reading-screen">
      {/* Header with Back Button */}
      <div className="love-reading-header">
        <button className="back-button" onClick={handleBack} aria-label="Geri">
          <ArrowLeft size={24} />
        </button>
        <h1 className="love-reading-title">Aşk Falı</h1>
        <div style={{ width: 48 }}></div> {/* Spacer for centering */}
      </div>

      <div className="love-reading-container">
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

        {/* Soru Seçimi */}
        <div className="questions-selection-section">
          <h2 className="section-title">
            Aşk Sorularınızı Seçin
            <span className="selection-count">
              ({selectedQuestions.length}/3)
            </span>
          </h2>
          <p className="section-subtitle">
            Merak ettiğiniz aşk sorularını seçin (1-3 soru)
          </p>

          {/* Seçilen Sorular */}
          {selectedQuestions.length > 0 && (
            <div className="selected-questions-preview">
              <h3 className="preview-title">Seçilen Sorular</h3>
              <div className="selected-questions-list">
                {selectedQuestions.map((question) => (
                  <div key={question.id} className="selected-question-item">
                    <div className="selected-question-icon" style={{ color: question.color }}>
                      <span style={{ fontSize: '24px' }}>{question.icon}</span>
                    </div>
                    <div className="selected-question-text">{question.question}</div>
                    <button
                      className="remove-question-button"
                      onClick={() => handleRemoveQuestion(question.id)}
                      aria-label="Soruyu kaldır"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soru Grid */}
          <div className="love-questions-grid">
            {loveQuestions.map((question) => {
              const isSelected = selectedQuestions.find((q) => q.id === question.id) !== undefined
              return (
                <div
                  key={question.id}
                  className={`love-question-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleQuestionSelect(question)}
                  style={
                    {
                      '--question-color': question.color,
                    } as React.CSSProperties
                  }
                >
                  <div className="question-icon">{question.icon}</div>
                  <div className="question-text">{question.question}</div>
                  {isSelected && (
                    <div className="question-selected-indicator">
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

export default LoveReadingScreen


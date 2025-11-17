import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, X, ArrowRight, ArrowLeft } from 'lucide-react'
import { Camera as CapacitorCamera } from '@capacitor/camera'
import { Capacitor } from '@capacitor/core'
import { getUserProfile } from '../utils/localStorage'
import { setPendingReading, PendingReading, addReadingToHistory, ReadingHistory } from '../utils/localStorage'
import { sendCoffeeReadingToChatGPT } from '../services/chatgpt'
import './CoffeeReadingScreen.css'

const CoffeeReadingScreen = () => {
  const navigate = useNavigate()
  const [userProfile, setUserProfile] = useState<ReturnType<typeof getUserProfile>>(null)
  const [images, setImages] = useState<string[]>(['', '', ''])
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const profile = getUserProfile()
    setUserProfile(profile)
  }, [])

  const pickImage = async (index: number) => {
    try {
      if (Capacitor.isNativePlatform()) {
        const image = await CapacitorCamera.pickImages({
          quality: 90,
          limit: 1,
        })

        if (image.photos && image.photos.length > 0) {
          const photo = image.photos[0]
          const base64 = await fetch(photo.webPath || photo.path || '')
            .then((res) => res.blob())
            .then((blob) => {
              return new Promise<string>((resolve) => {
                const reader = new FileReader()
                reader.onloadend = () => resolve(reader.result as string)
                reader.readAsDataURL(blob)
              })
            })

          const newImages = [...images]
          newImages[index] = base64
          setImages(newImages)
          setError('')
        }
      } else {
        // Web için file input
        const input = document.createElement('input')
        input.type = 'file'
        input.accept = 'image/*'
        input.onchange = async (e) => {
          const file = (e.target as HTMLInputElement).files?.[0]
          if (file) {
            const base64 = await new Promise<string>((resolve) => {
              const reader = new FileReader()
              reader.onloadend = () => resolve(reader.result as string)
              reader.readAsDataURL(file)
            })

            const newImages = [...images]
            newImages[index] = base64
            setImages(newImages)
            setError('')
          }
        }
        input.click()
      }
    } catch (error) {
      console.error('Fotoğraf seçme hatası:', error)
      setError('Fotoğraf seçilirken bir hata oluştu')
    }
  }

  const removeImage = (index: number) => {
    const newImages = [...images]
    newImages[index] = ''
    setImages(newImages)
  }

  const handleContinue = async () => {
    if (images.some((img) => !img)) {
      setError('Lütfen 3 fotoğrafı da seçiniz')
      return
    }

    if (!userProfile) {
      setError('Kullanıcı bilgileri bulunamadı')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // ChatGPT'ye gönder
      const response = await sendCoffeeReadingToChatGPT({
        images: images.filter(Boolean),
        userProfile: {
          name: userProfile.name,
          age: userProfile.age!,
          relationshipStatus: userProfile.relationshipStatus || '',
        },
      })

      // Fal ID'si oluştur
      const readingId = Date.now().toString()

      // Bekleyen fal olarak kaydet
      const pendingReading: PendingReading = {
        id: readingId,
        type: 'Kahve Falı',
        images: images.filter(Boolean),
        userProfile: userProfile,
        status: 'ready',
        result: response.interpretation,
      }

      setPendingReading(pendingReading)

      // Geçmişe ekle
      const historyReading: ReadingHistory = {
        id: readingId,
        type: 'Kahve Falı',
        images: images.filter(Boolean),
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

  const getRelationshipLabel = (status: string | null): string => {
    const labels: Record<string, string> = {
      single: 'Bekar',
      'in-relationship': 'İlişkisi Var',
      married: 'Evli',
      complicated: 'Karmaşık',
    }
    return labels[status || ''] || 'Belirtilmemiş'
  }

  const handleBack = () => {
    navigate(-1)
  }

  return (
    <div className="coffee-reading-screen">
      {/* Header with Back Button */}
      <div className="coffee-reading-header">
        <button className="back-button" onClick={handleBack} aria-label="Geri">
          <ArrowLeft size={24} />
        </button>
        <h1 className="coffee-reading-title">Kahve Falı</h1>
        <div style={{ width: 48 }}></div> {/* Spacer for centering */}
      </div>

      <div className="coffee-reading-container">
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

        {/* Fotoğraf Seçimi */}
        <div className="photos-section">
          <h2 className="section-title">Kahve Falı Fotoğrafları</h2>
          <p className="section-subtitle">Lütfen 3 adet kahve falı fotoğrafı seçiniz</p>

          <div className="photos-grid">
            {images.map((image, index) => (
              <div key={index} className="photo-slot">
                {image ? (
                  <div className="photo-preview">
                    <img src={image} alt={`Fotoğraf ${index + 1}`} />
                    <button
                      className="remove-photo-btn"
                      onClick={() => removeImage(index)}
                      aria-label="Fotoğrafı kaldır"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ) : (
                  <button
                    className="photo-upload-btn"
                    onClick={() => pickImage(index)}
                    aria-label={`Fotoğraf ${index + 1} seç`}
                  >
                    <Camera size={32} />
                    <span>Fotoğraf {index + 1}</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          {error && <div className="error-message">{error}</div>}
        </div>

        {/* Devam Et Butonu */}
        <button
          className="continue-button"
          onClick={handleContinue}
          disabled={isLoading || images.some((img) => !img)}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Gönderiliyor...
            </>
          ) : (
            <>
              Devam Et
              <ArrowRight size={20} />
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default CoffeeReadingScreen


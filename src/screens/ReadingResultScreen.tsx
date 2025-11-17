import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Star } from 'lucide-react'
import { getPendingReading, clearPendingReading, addFavorite, isFavorite, removeFavorite, FavoriteReading } from '../utils/localStorage'
import './ReadingResultScreen.css'

const ReadingResultScreen = () => {
  const navigate = useNavigate()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [reading, setReading] = useState<ReturnType<typeof getPendingReading>>(null)
  const [favorite, setFavorite] = useState(false)

  useEffect(() => {
    const pendingReading = getPendingReading()
    if (pendingReading && pendingReading.status === 'ready' && pendingReading.result) {
      setReading(pendingReading)
      setFavorite(isFavorite(pendingReading.id))
    } else {
      // Eğer bekleyen fal yoksa ana sayfaya yönlendir
      navigate('/')
    }
  }, [navigate])

  const handleToggleFavorite = () => {
    if (!reading) return

    if (favorite) {
      removeFavorite(reading.id)
      setFavorite(false)
    } else {
      const favoriteReading: FavoriteReading = {
        id: reading.id,
        type: reading.type,
        images: reading.images,
        interpretation: reading.result || '',
        createdAt: new Date().toISOString(),
        userProfile: reading.userProfile,
      }
      addFavorite(favoriteReading)
      setFavorite(true)
    }
  }

  const handleBack = () => {
    clearPendingReading()
    navigate('/')
  }

  const nextImage = () => {
    if (reading && reading.images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % reading.images.length)
    }
  }

  const prevImage = () => {
    if (reading && reading.images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + reading.images.length) % reading.images.length)
    }
  }

  if (!reading || !reading.result) {
    return null
  }

  return (
    <div className="reading-result-screen">
      {/* Header */}
      <div className="result-header">
        <button className="back-button" onClick={handleBack} aria-label="Geri">
          <ArrowLeft size={24} />
        </button>
        <h1 className="result-title">{reading.type}</h1>
        <button
          className={`favorite-button ${favorite ? 'active' : ''}`}
          onClick={handleToggleFavorite}
          aria-label="Favorilere ekle"
        >
          <Star size={24} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Image Slider */}
      <div className="image-slider-container">
        <div className="image-slider">
          {reading.images.map((image, index) => (
            <div
              key={index}
              className={`slider-image ${index === currentImageIndex ? 'active' : ''}`}
            >
              <img src={image} alt={`${reading.type} ${index + 1}`} />
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        {reading.images.length > 1 && (
          <>
            <button
              className="slider-button prev"
              onClick={prevImage}
              aria-label="Önceki fotoğraf"
            >
              ←
            </button>
            <button
              className="slider-button next"
              onClick={nextImage}
              aria-label="Sonraki fotoğraf"
            >
              →
            </button>

            {/* Dots Indicator */}
            <div className="slider-dots">
              {reading.images.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentImageIndex ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(index)}
                  aria-label={`Fotoğraf ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Interpretation */}
      <div className="interpretation-section">
        <h2 className="interpretation-title">Fal Yorumunuz</h2>
        <div className="interpretation-card">
          <p className="interpretation-text">{reading.result}</p>
        </div>
      </div>
    </div>
  )
}

export default ReadingResultScreen


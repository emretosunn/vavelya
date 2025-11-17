import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPendingReading, getAllReadings, dismissBanner, isBannerDismissed, setPendingReading, ReadingHistory } from '../utils/localStorage'
import './PendingReadingBanner.css'

const PendingReadingBanner = () => {
  const navigate = useNavigate()
  const [pendingReading, setPendingReadingState] = useState<ReturnType<typeof getPendingReading>>(null)
  const [allReadings, setAllReadings] = useState<ReadingHistory[]>([])

  useEffect(() => {
    const checkPending = () => {
      const pending = getPendingReading()
      setPendingReadingState(pending)
      
      // Tüm falları al (kapatılmamış olanlar)
      const readings = getAllReadings()
      const visibleReadings = readings.filter((r) => !isBannerDismissed(r.id))
      setAllReadings(visibleReadings)
    }

    checkPending()
    const interval = setInterval(checkPending, 1000) // Her saniye kontrol et

    return () => clearInterval(interval)
  }, [])

  const handleViewResult = (readingId?: string) => {
    if (readingId) {
      // Geçmişten bir falı görüntüle
      const reading = allReadings.find((r) => r.id === readingId)
      if (reading) {
        setPendingReading({
          id: reading.id,
          type: reading.type,
          images: reading.images,
          userProfile: reading.userProfile,
          status: 'ready',
          result: reading.interpretation,
        })
        dismissBanner(readingId)
        navigate('/reading-result')
      }
    } else {
      // Bekleyen falı görüntüle
      if (pendingReading?.id) {
        dismissBanner(pendingReading.id)
      }
      navigate('/reading-result')
    }
  }

  const handleDismiss = (readingId: string) => {
    dismissBanner(readingId)
    setAllReadings((prev) => prev.filter((r) => r.id !== readingId))
  }

  // Bekleyen fal varsa onu göster
  if (pendingReading && !isBannerDismissed(pendingReading.id)) {
    if (pendingReading.status === 'ready' && pendingReading.result) {
      return (
        <div className="pending-banner ready">
          <div className="banner-content" onClick={() => handleViewResult()}>
            <div className="banner-icon">✨</div>
            <div className="banner-text">
              <span className="banner-title">Cevabınız Hazır!</span>
              <span className="banner-subtitle">Fal yorumunuzu görüntülemek için tıklayın</span>
            </div>
          </div>
          <button className="view-result-button" onClick={() => handleViewResult()}>
            Görüntüle
          </button>
        </div>
      )
    }

    return (
      <div className="pending-banner pending">
        <div className="banner-content">
          <div className="banner-spinner"></div>
          <div className="banner-text">
            <span className="banner-title">Hazırlanıyor...</span>
            <span className="banner-subtitle">Fal yorumunuz hazırlanıyor, lütfen bekleyin</span>
          </div>
        </div>
      </div>
    )
  }

  // Geçmiş falları göster
  if (allReadings.length > 0) {
    return (
      <div className="pending-banner history">
        <div className="banner-content">
          <div className="banner-icon">📜</div>
          <div className="banner-text">
            <span className="banner-title">Geçmiş Fallar</span>
            <span className="banner-subtitle">{allReadings.length} fal görüntülenmeyi bekliyor</span>
          </div>
        </div>
        <div className="banner-readings-list">
          {allReadings.slice(0, 3).map((reading) => (
            <div key={reading.id} className="banner-reading-item">
              <button
                className="banner-reading-button"
                onClick={() => handleViewResult(reading.id)}
              >
                <span className="banner-reading-type">{reading.type}</span>
                <span className="banner-reading-date">
                  {new Date(reading.createdAt).toLocaleDateString('tr-TR', {
                    day: 'numeric',
                    month: 'short',
                  })}
                </span>
              </button>
              <button
                className="banner-dismiss-button"
                onClick={() => handleDismiss(reading.id)}
                aria-label="Kapat"
              >
                ×
              </button>
            </div>
          ))}
          {allReadings.length > 3 && (
            <div className="banner-more-text">
              +{allReadings.length - 3} fal daha
            </div>
          )}
        </div>
      </div>
    )
  }

  return null
}

export default PendingReadingBanner


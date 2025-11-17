import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getAllReadings, setPendingReading, ReadingHistory } from '../utils/localStorage'
import './ReadingHistoryScreen.css'

const ReadingHistoryScreen = () => {
  const navigate = useNavigate()
  const [readingHistory, setReadingHistory] = useState<ReadingHistory[]>([])

  useEffect(() => {
    // Geçmiş falları yükle
    const history = getAllReadings()
    // En yeni en üstte
    setReadingHistory(history)
  }, [])

  const handleReadingClick = (reading: ReadingHistory) => {
    // Falı pending reading olarak ayarla ve yorum sayfasına yönlendir
    setPendingReading({
      id: reading.id,
      type: reading.type,
      images: reading.images,
      userProfile: reading.userProfile,
      status: 'ready',
      result: reading.interpretation,
    })
    navigate('/reading-result')
  }

  const handleBack = () => {
    navigate('/settings')
  }

  return (
    <div className="reading-history-screen">
      <div className="history-header">
        <button className="back-button" onClick={handleBack} aria-label="Geri">
          <ArrowLeft size={24} />
        </button>
        <h1 className="screen-title">Geçmiş Fallar</h1>
        <div style={{ width: 48 }}></div> {/* Spacer for centering */}
      </div>

      {readingHistory.length === 0 ? (
        <div className="empty-history">
          <div className="empty-history-icon">📜</div>
          <h2 className="empty-history-title">Henüz fal baktırmadınız</h2>
          <p className="empty-history-description">
            Fal baktırdığınızda sonuçlar burada görünecek
          </p>
        </div>
      ) : (
        <div className="history-list">
          {readingHistory.map((reading) => (
            <div
              key={reading.id}
              className="history-item"
              onClick={() => handleReadingClick(reading)}
            >
              <div className="history-item-image">
                {reading.images && reading.images.length > 0 && (
                  <img src={reading.images[0]} alt={reading.type} />
                )}
              </div>
              <div className="history-item-content">
                <h3 className="history-item-title">{reading.type}</h3>
                <p className="history-item-date">
                  {new Date(reading.createdAt).toLocaleDateString('tr-TR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
                <p className="history-item-preview">
                  {reading.interpretation.substring(0, 120)}...
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ReadingHistoryScreen


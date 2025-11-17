import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Sparkles, Coffee, Heart, Star } from 'lucide-react'
import { getUserProfile } from '../utils/localStorage'
import './HomeScreen.css'

const HomeScreen = () => {
  const navigate = useNavigate()
  const [userName, setUserName] = useState<string>('')
  const location = useLocation()

  useEffect(() => {
    const profile = getUserProfile()
    if (profile?.name) {
      setUserName(profile.name)
    } else {
      setUserName('')
    }
  }, [location])
  
  // Sayfa görünür olduğunda da kontrol et
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        const profile = getUserProfile()
        if (profile?.name) {
          setUserName(profile.name)
        }
      }
    }
    
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  const popularReadings = [
    { id: 1, name: 'Kahve Falı', icon: Coffee, color: '#8B4513' },
    { id: 2, name: 'Tarot', icon: Sparkles, color: '#d4af37' },
    { id: 3, name: 'Aşk Falı', icon: Heart, color: '#e91e63' },
    { id: 4, name: 'Yıldız Haritası', icon: Star, color: '#9c27b0' },
  ]

  return (
    <div className="home-screen">
      {/* Hero Section with Gradient */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="home-greeting">
            {userName ? `Merhaba ${userName}!` : 'Merhaba!'}
          </h1>
          <p className="home-subtitle">Bugün ne öğrenmek istersin?</p>
        </div>
        <div className="hero-gradient"></div>
      </div>

      {/* Daily Horoscope with Enhanced Design */}
      <div className="daily-horoscope">
        <h2 className="section-title">Günlük Burç Yorumu</h2>
        <div className="horoscope-card">
          <div className="horoscope-icon">✨</div>
          <p className="horoscope-text">
            Bugün yıldızlar size özel mesajlar gönderiyor. 
            Ruh halinize uygun bir fal seçerek başlayabilirsiniz.
          </p>
        </div>
      </div>

      {/* Popular Readings with Gradient Cards */}
      <div className="popular-readings">
        <h2 className="section-title">Popüler Fallar</h2>
        <div className="readings-grid">
          {popularReadings.map((reading, index) => {
            const Icon = reading.icon
            return (
              <div 
                key={reading.id} 
                className="reading-card"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  '--icon-color': reading.color
                } as React.CSSProperties}
                onClick={() => {
                  if (reading.id === 1) {
                    navigate('/coffee-reading')
                  } else if (reading.id === 2) {
                    navigate('/tarot-reading')
                  } else if (reading.id === 3) {
                    navigate('/love-reading')
                  } else if (reading.id === 4) {
                    navigate('/horoscope-reading')
                  } else {
                    navigate('/reading')
                  }
                }}
              >
                {/* Background Icon - Large and Transparent */}
                <div className="reading-card-bg-icon">
                  <Icon size={120} />
                </div>
                
                {/* Gradient Overlays */}
                <div className="reading-card-gradient-1"></div>
                <div className="reading-card-gradient-2"></div>
                
                {/* Content */}
                <div className="reading-card-content">
                  <h3 className="reading-name">{reading.name}</h3>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Favorites Quick Access */}
      <div className="favorites-quick-access">
        <h2 className="section-title">Favori Fallarım</h2>
        <div className="quick-access-card">
          <div className="quick-access-icon">⭐</div>
          <p>Kaydettiğiniz falları görüntülemek için Favoriler sekmesine gidin.</p>
        </div>
      </div>
    </div>
  )
}

export default HomeScreen


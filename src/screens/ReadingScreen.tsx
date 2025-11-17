import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Coffee, Sparkles, Heart, Star, Hand, Moon, Sun } from 'lucide-react'
import FloatingActionButton from '../components/FloatingActionButton'
import { getUserProfile } from '../utils/localStorage'
import './ReadingScreen.css'

interface ReadingType {
  id: number
  name: string
  icon: any
  description: string
}

const ReadingScreen = () => {
  const navigate = useNavigate()
  const [selectedReading, setSelectedReading] = useState<number | null>(null)
  const [userProfile, setUserProfile] = useState<ReturnType<typeof getUserProfile>>(null)

  useEffect(() => {
    const profile = getUserProfile()
    setUserProfile(profile)
  }, [])

  const readingTypes: ReadingType[] = [
    { id: 1, name: 'Kahve Falı', icon: Coffee, description: 'Kahve telvesinden geleceğinizi keşfedin' },
    { id: 2, name: 'Tarot', icon: Sparkles, description: 'Tarot kartları ile rehberlik alın' },
    { id: 3, name: 'El Falı', icon: Hand, description: 'Avuç çizgilerinizden kaderinizi okuyun' },
    { id: 4, name: 'Aşk Falı', icon: Heart, description: 'Aşk hayatınız hakkında bilgi edinin' },
    { id: 5, name: 'Yıldız Haritası', icon: Star, description: 'Doğum haritanızı keşfedin' },
    { id: 6, name: 'Ay Falı', icon: Moon, description: 'Ay fazlarına göre fal bakın' },
    { id: 7, name: 'Güneş Falı', icon: Sun, description: 'Güneş enerjisi ile fal bakın' },
  ]

  const handleReadingSelect = (id: number) => {
    setSelectedReading(id)
    
    // Fal türlerine göre yönlendirme
    if (id === 1) {
      navigate('/coffee-reading')
      return
    } else if (id === 2) {
      navigate('/tarot-reading')
      return
    } else if (id === 4) {
      navigate('/love-reading')
      return
    } else if (id === 5) {
      navigate('/horoscope-reading')
      return
    }
    
    // Diğer fal türleri için gelecekte eklenebilir
    if (userProfile) {
      const readingData = {
        readingType: readingTypes.find((r) => r.id === id)?.name,
        userProfile: {
          name: userProfile.name,
          age: userProfile.age,
          relationshipStatus: userProfile.relationshipStatus,
        },
      }
      
      console.log('Fal baktırma isteği:', readingData)
    }
  }

  const handleFABClick = () => {
    // En popüler fal türüne yönlendir (örnek: Kahve Falı)
    setSelectedReading(1)
  }

  return (
    <div className="reading-screen">
      <div className="reading-header">
        <h1 className="screen-title">Fal Bak</h1>
        <p className="screen-subtitle">Size uygun fal türünü seçin</p>
      </div>

      <div className="readings-grid">
        {readingTypes.map((reading, index) => {
          const Icon = reading.icon
          const isSelected = selectedReading === reading.id
          return (
            <div
              key={reading.id}
              className={`reading-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleReadingSelect(reading.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="reading-card-gradient"></div>
              <div className="reading-card-icon">
                <Icon size={32} />
              </div>
              <div className="reading-card-content">
                <h3 className="reading-card-name">{reading.name}</h3>
                <p className="reading-card-description">{reading.description}</p>
              </div>
            </div>
          )
        })}
      </div>

      <FloatingActionButton onClick={handleFABClick} />
    </div>
  )
}

export default ReadingScreen


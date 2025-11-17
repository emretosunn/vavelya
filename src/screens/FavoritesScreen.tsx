import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, Search, Filter, X } from 'lucide-react'
import { getFavorites, FavoriteReading, setPendingReading } from '../utils/localStorage'
import './FavoritesScreen.css'

const FavoritesScreen = () => {
  const navigate = useNavigate()
  const [favoriteReadings, setFavoriteReadings] = useState<FavoriteReading[]>([])
  const [filteredReadings, setFilteredReadings] = useState<FavoriteReading[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState<string>('all')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const readingTypes = [
    { value: 'all', label: 'Tümü' },
    { value: 'Kahve Falı', label: 'Kahve Falı' },
    { value: 'Tarot', label: 'Tarot' },
    { value: 'Aşk Falı', label: 'Aşk Falı' },
    { value: 'Yıldız Haritası', label: 'Yıldız Haritası' },
  ]

  useEffect(() => {
    const favorites = getFavorites()
    setFavoriteReadings(favorites)
    setFilteredReadings(favorites)
  }, [])

  useEffect(() => {
    let filtered = favoriteReadings

    // Fal türüne göre filtrele
    if (selectedFilter !== 'all') {
      filtered = filtered.filter((fav) => fav.type === selectedFilter)
    }

    // Arama sorgusuna göre filtrele
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (fav) =>
          fav.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          fav.interpretation.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredReadings(filtered)
  }, [favoriteReadings, selectedFilter, searchQuery])

  const handleFavoriteClick = (favorite: FavoriteReading) => {
    // Favoriyi pending reading olarak ayarla ve yorum sayfasına yönlendir
    setPendingReading({
      id: favorite.id,
      type: favorite.type,
      images: favorite.images,
      userProfile: favorite.userProfile,
      status: 'ready',
      result: favorite.interpretation,
    })
    navigate('/reading-result')
  }

  return (
    <div className="favorites-screen">
      <div className="favorites-header">
        <h1 className="screen-title">Favoriler</h1>
        <p className="screen-subtitle">Kaydettiğiniz fal sonuçları</p>
      </div>

      <div className="favorites-actions">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Fal ara..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-container">
          <button
            className="filter-button"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            aria-label="Filtrele"
          >
            <Filter size={20} />
            {selectedFilter !== 'all' && <span className="filter-badge"></span>}
          </button>
          {isFilterOpen && (
            <div className="filter-dropdown">
              {readingTypes.map((type) => (
                <button
                  key={type.value}
                  className={`filter-option ${selectedFilter === type.value ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedFilter(type.value)
                    setIsFilterOpen(false)
                  }}
                >
                  {type.label}
                  {selectedFilter === type.value && <span className="check-icon">✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedFilter !== 'all' && (
        <div className="active-filter">
          <span>
            Filtre: {readingTypes.find((t) => t.value === selectedFilter)?.label}
          </span>
          <button
            className="clear-filter-button"
            onClick={() => setSelectedFilter('all')}
            aria-label="Filtreyi temizle"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {favoriteReadings.length === 0 ? (
        <div className="empty-state">
          <Star size={64} className="empty-icon" />
          <h2 className="empty-title">Henüz favori fal yok</h2>
          <p className="empty-description">
            Fal baktırdıktan sonra sonuçları favorilere ekleyebilirsiniz.
          </p>
        </div>
      ) : (
        <div className="favorites-list">
          {filteredReadings.length === 0 ? (
            <div className="empty-state">
              <Search size={64} className="empty-icon" />
              <h2 className="empty-title">Sonuç bulunamadı</h2>
              <p className="empty-description">
                Arama kriterlerinize uygun favori fal bulunamadı.
              </p>
            </div>
          ) : (
            filteredReadings.map((favorite) => (
            <div
              key={favorite.id}
              className="favorite-card"
              onClick={() => handleFavoriteClick(favorite)}
            >
              <div className="favorite-card-image">
                {favorite.images && favorite.images.length > 0 && (
                  <img src={favorite.images[0]} alt={favorite.type} />
                )}
              </div>
              <div className="favorite-card-content">
                <h3 className="favorite-card-title">{favorite.type}</h3>
                <p className="favorite-card-date">
                  {new Date(favorite.createdAt).toLocaleDateString('tr-TR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <p className="favorite-card-preview">
                  {favorite.interpretation.substring(0, 100)}...
                </p>
              </div>
            </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default FavoritesScreen


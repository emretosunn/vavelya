import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Sparkles, Star, Settings } from 'lucide-react'
import './BottomNavigation.css'

const BottomNavigation = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Ana Sayfa' },
    { path: '/reading', icon: Sparkles, label: 'Fal Bak' },
    { path: '/favorites', icon: Star, label: 'Favoriler' },
    { path: '/settings', icon: Settings, label: 'Ayarlar' },
  ]

  return (
    <nav className="bottom-navigation">
      <div className="nav-container">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <button
              key={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
              aria-label={item.label}
            >
              {isActive ? (
                <div className="nav-item-content">
                  <Icon size={20} />
                  <span className="nav-label">{item.label}</span>
                </div>
              ) : (
                <Icon size={24} />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNavigation


import { Sparkles } from 'lucide-react'
import './FloatingActionButton.css'

interface FABProps {
  onClick: () => void
}

const FloatingActionButton = ({ onClick }: FABProps) => {
  return (
    <button className="fab" onClick={onClick} aria-label="Yeni Fal Başlat">
      <Sparkles size={24} />
    </button>
  )
}

export default FloatingActionButton


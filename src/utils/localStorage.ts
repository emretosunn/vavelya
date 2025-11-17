export interface UserProfile {
  name: string
  age: number | null
  relationshipStatus: 'single' | 'in-relationship' | 'married' | 'complicated' | null
}

const STORAGE_KEY = 'vavelya_user_profile'
const ONBOARDING_KEY = 'vavelya_onboarding_completed'
const PREMIUM_STATUS_KEY = 'vavelya_premium_status'

export const getUserProfile = (): UserProfile | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return null
    return JSON.parse(data) as UserProfile
  } catch (error) {
    console.error('Error reading user profile from localStorage:', error)
    return null
  }
}

export const saveUserProfile = (profile: UserProfile): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  } catch (error) {
    console.error('Error saving user profile to localStorage:', error)
  }
}

export const isOnboardingCompleted = (): boolean => {
  try {
    return localStorage.getItem(ONBOARDING_KEY) === 'true'
  } catch (error) {
    console.error('Error reading onboarding status:', error)
    return false
  }
}

export const setOnboardingCompleted = (): void => {
  try {
    localStorage.setItem(ONBOARDING_KEY, 'true')
  } catch (error) {
    console.error('Error setting onboarding status:', error)
  }
}

export const clearUserData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(ONBOARDING_KEY)
    localStorage.removeItem(PREMIUM_STATUS_KEY)
  } catch (error) {
    console.error('Error clearing user data:', error)
  }
}

export interface PremiumStatus {
  isActive: boolean
  purchasedAt?: string
  platform?: string
  orderId?: string
}

export const getPremiumStatus = (): PremiumStatus => {
  try {
    const data = localStorage.getItem(PREMIUM_STATUS_KEY)
    if (!data) {
      return { isActive: false }
    }
    return JSON.parse(data) as PremiumStatus
  } catch (error) {
    console.error('Error reading premium status:', error)
    return { isActive: false }
  }
}

export const setPremiumStatus = (status: PremiumStatus): void => {
  try {
    localStorage.setItem(PREMIUM_STATUS_KEY, JSON.stringify(status))
  } catch (error) {
    console.error('Error saving premium status:', error)
  }
}

export const isPremiumUser = (): boolean => {
  const status = getPremiumStatus()
  return !!status.isActive
}

// Favoriler için yapı
export interface FavoriteReading {
  id: string
  type: string
  images: string[]
  interpretation: string
  createdAt: string
  userProfile: UserProfile
}

const FAVORITES_KEY = 'vavelya_favorites'
const PENDING_READING_KEY = 'vavelya_pending_reading'

export const getFavorites = (): FavoriteReading[] => {
  try {
    const data = localStorage.getItem(FAVORITES_KEY)
    if (!data) return []
    return JSON.parse(data) as FavoriteReading[]
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error)
    return []
  }
}

export const addFavorite = (reading: FavoriteReading): void => {
  try {
    const favorites = getFavorites()
    favorites.push(reading)
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  } catch (error) {
    console.error('Error saving favorite:', error)
  }
}

export const removeFavorite = (id: string): void => {
  try {
    const favorites = getFavorites()
    const filtered = favorites.filter((fav) => fav.id !== id)
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered))
  } catch (error) {
    console.error('Error removing favorite:', error)
  }
}

export const isFavorite = (id: string): boolean => {
  const favorites = getFavorites()
  return favorites.some((fav) => fav.id === id)
}

// Bekleyen fal için
export interface PendingReading {
  id: string
  type: string
  images: string[]
  userProfile: UserProfile
  status: 'pending' | 'ready'
  result?: string
}

export const getPendingReading = (): PendingReading | null => {
  try {
    const data = localStorage.getItem(PENDING_READING_KEY)
    if (!data) return null
    return JSON.parse(data) as PendingReading
  } catch (error) {
    console.error('Error reading pending reading:', error)
    return null
  }
}

export const setPendingReading = (reading: PendingReading): void => {
  try {
    localStorage.setItem(PENDING_READING_KEY, JSON.stringify(reading))
  } catch (error) {
    console.error('Error saving pending reading:', error)
  }
}

export const clearPendingReading = (): void => {
  try {
    localStorage.removeItem(PENDING_READING_KEY)
  } catch (error) {
    console.error('Error clearing pending reading:', error)
  }
}

// Geçmiş fallar için yapı (tüm fallar)
export interface ReadingHistory {
  id: string
  type: string
  images: string[]
  interpretation: string
  createdAt: string
  userProfile: UserProfile
}

const READING_HISTORY_KEY = 'vavelya_reading_history'
const DISMISSED_BANNERS_KEY = 'vavelya_dismissed_banners'

export const getAllReadings = (): ReadingHistory[] => {
  try {
    const data = localStorage.getItem(READING_HISTORY_KEY)
    if (!data) return []
    return JSON.parse(data) as ReadingHistory[]
  } catch (error) {
    console.error('Error reading reading history:', error)
    return []
  }
}

export const addReadingToHistory = (reading: ReadingHistory): void => {
  try {
    const history = getAllReadings()
    // Aynı ID'ye sahip fal varsa güncelle, yoksa ekle
    const existingIndex = history.findIndex((r) => r.id === reading.id)
    if (existingIndex >= 0) {
      history[existingIndex] = reading
    } else {
      history.unshift(reading) // En yeni en üstte
    }
    // En fazla 100 fal sakla
    if (history.length > 100) {
      history.splice(100)
    }
    localStorage.setItem(READING_HISTORY_KEY, JSON.stringify(history))
  } catch (error) {
    console.error('Error saving reading to history:', error)
  }
}

export const removeReadingFromHistory = (id: string): void => {
  try {
    const history = getAllReadings()
    const filtered = history.filter((r) => r.id !== id)
    localStorage.setItem(READING_HISTORY_KEY, JSON.stringify(filtered))
  } catch (error) {
    console.error('Error removing reading from history:', error)
  }
}

// Banner'ın kapatıldığı ID'leri sakla
export const getDismissedBanners = (): string[] => {
  try {
    const data = localStorage.getItem(DISMISSED_BANNERS_KEY)
    if (!data) return []
    return JSON.parse(data) as string[]
  } catch (error) {
    console.error('Error reading dismissed banners:', error)
    return []
  }
}

export const dismissBanner = (readingId: string): void => {
  try {
    const dismissed = getDismissedBanners()
    if (!dismissed.includes(readingId)) {
      dismissed.push(readingId)
      localStorage.setItem(DISMISSED_BANNERS_KEY, JSON.stringify(dismissed))
    }
  } catch (error) {
    console.error('Error dismissing banner:', error)
  }
}

export const isBannerDismissed = (readingId: string): boolean => {
  const dismissed = getDismissedBanners()
  return dismissed.includes(readingId)
}


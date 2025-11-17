import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Capacitor } from '@capacitor/core'
import Layout from './components/Layout'
import OnboardingScreen from './screens/OnboardingScreen'
import HomeScreen from './screens/HomeScreen'
import ReadingScreen from './screens/ReadingScreen'
import CoffeeReadingScreen from './screens/CoffeeReadingScreen'
import ReadingResultScreen from './screens/ReadingResultScreen'
import ReadingHistoryScreen from './screens/ReadingHistoryScreen'
import TarotReadingScreen from './screens/TarotReadingScreen'
import LoveReadingScreen from './screens/LoveReadingScreen'
import HoroscopeReadingScreen from './screens/HoroscopeReadingScreen'
import FavoritesScreen from './screens/FavoritesScreen'
import SettingsScreen from './screens/SettingsScreen'
import PremiumScreen from './screens/PremiumScreen'
import { isOnboardingCompleted } from './utils/localStorage'
import { requestAllPermissions } from './utils/permissions'

function AppContent() {
  const location = useLocation()
  const [onboardingDone, setOnboardingDone] = useState<boolean | null>(null)

  useEffect(() => {
    setOnboardingDone(isOnboardingCompleted())
  }, [location.pathname])

  // İzinleri uygulama başlangıcında kontrol et ve iste
  useEffect(() => {
    const initializePermissions = async () => {
      // Sadece native platformlarda izin iste
      if (Capacitor.isNativePlatform()) {
        try {
          const permissions = await requestAllPermissions()
          console.log('İzin durumları:', permissions)
        } catch (error) {
          console.error('İzin başlatma hatası:', error)
        }
      }
    }

    initializePermissions()
  }, [])

  if (onboardingDone === null) {
    return null // Loading state
  }

  return (
    <Routes>
      <Route
        path="/onboarding"
        element={
          onboardingDone ? <Navigate to="/" replace /> : <OnboardingScreen />
        }
      />
      <Route
        path="/*"
        element={
          onboardingDone ? (
            <Layout>
              <Routes>
                <Route path="/" element={<HomeScreen />} />
                <Route path="/reading" element={<ReadingScreen />} />
                <Route path="/coffee-reading" element={<CoffeeReadingScreen />} />
                <Route path="/tarot-reading" element={<TarotReadingScreen />} />
                <Route path="/love-reading" element={<LoveReadingScreen />} />
                <Route path="/horoscope-reading" element={<HoroscopeReadingScreen />} />
                <Route path="/reading-result" element={<ReadingResultScreen />} />
                <Route path="/reading-history" element={<ReadingHistoryScreen />} />
                <Route path="/favorites" element={<FavoritesScreen />} />
                <Route path="/settings" element={<SettingsScreen />} />
                <Route path="/premium" element={<PremiumScreen />} />
              </Routes>
            </Layout>
          ) : (
            <Navigate to="/onboarding" replace />
          )
        }
      />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App


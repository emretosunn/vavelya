import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Crown, Shield, Star, Sparkles, CheckCircle, X, ArrowLeft } from 'lucide-react'
import { Capacitor } from '@capacitor/core'
import { initializePremiumStore, purchasePremium, restorePremiumPurchases, getProductPrice } from '../services/premium'
import { isPremiumUser, getPremiumStatus } from '../utils/localStorage'
import './PremiumScreen.css'

const premiumBenefits = [
  {
    icon: Shield,
    title: 'Limitsiz Fal Yorumları',
    description: 'Tüm fal tiplerinde sınırsız gönderim ve hızlı cevap.',
  },
  {
    icon: Sparkles,
    title: 'Öncelikli ChatGPT Kuyruğu',
    description: 'Premium kullanıcılar yorumlarını beklemeden alır.',
  },
  {
    icon: Star,
    title: 'Özel Premium İçerikler',
    description: 'Sadece premium üyelerin görebileceği astroloji rehberleri.',
  },
  {
    icon: Crown,
    title: 'Reklamsız Deneyim',
    description: 'Tamamen odaklanabileceğiniz pürüzsüz bir arayüz.',
  },
]

const comparisonRows = [
  {
    label: 'Günlük Fal Limitleri',
    free: 'Günde 1 gönderim',
    premium: 'Limitsiz gönderim',
  },
  {
    label: 'Yanıt Bekleme Süresi',
    free: 'Ortalama 2-3 saat',
    premium: 'Dakikalar içinde',
  },
  {
    label: 'Özel Fal Tipleri',
    free: 'Kısıtlı erişim',
    premium: 'Tüm özel fallara erişim',
  },
  {
    label: 'Yorum Geçmişi',
    free: 'Son 3 fal saklanır',
    premium: 'Sınırsız geçmiş',
  },
  {
    label: 'Favorilere Kaydetme',
    free: 'Manuel',
    premium: 'Otomatik, sınırsız',
  },
]

const PremiumScreen = () => {
  const navigate = useNavigate()
  const [isPremium, setIsPremium] = useState(isPremiumUser())
  const [price, setPrice] = useState<string | undefined>(getProductPrice())
  const [loadingPurchase, setLoadingPurchase] = useState(false)
  const [error, setError] = useState('')
  const [storeReady, setStoreReady] = useState(Capacitor.isNativePlatform() ? false : true)
  const [restoreMessage, setRestoreMessage] = useState('')

  useEffect(() => {
    const setupStore = async () => {
      if (!Capacitor.isNativePlatform()) {
        return
      }
      try {
        const info = await initializePremiumStore()
        setStoreReady(info.isAvailable)
        setPrice(info.price)
      } catch (err) {
        console.error('Premium store init error', err)
        setError(err instanceof Error ? err.message : 'Ödeme sistemi başlatılamadı.')
      }
    }

    setupStore()
  }, [])

  const handlePurchase = async () => {
    if (isPremium) {
      return
    }
    setError('')
    setRestoreMessage('')
    setLoadingPurchase(true)

    try {
      await purchasePremium()
      setIsPremium(true)
    } catch (err) {
      console.error('Premium purchase error', err)
      setError(
        err instanceof Error ? err.message : 'Satın alma işlemi tamamlanamadı. Lütfen tekrar deneyin.'
      )
    } finally {
      setLoadingPurchase(false)
    }
  }

  const handleRestore = async () => {
    setError('')
    setRestoreMessage('')
    try {
      await restorePremiumPurchases()
      const status = getPremiumStatus()
      if (status.isActive) {
        setIsPremium(true)
        setRestoreMessage('Satın alma geçmişiniz başarıyla doğrulandı.')
      } else {
        setRestoreMessage('Hesabınızda aktif bir premium üyelik bulunamadı.')
      }
    } catch (err) {
      console.error('Restore error', err)
      setError(err instanceof Error ? err.message : 'Satın alma geçmişi doğrulanamadı.')
    }
  }

  return (
    <div className="premium-screen">
      <header className="premium-header">
        <button className="premium-back-button" onClick={() => navigate(-1)}>
          <ArrowLeft size={22} />
        </button>
        <div className="premium-header-content">
          <h1 className="premium-title">Vavelya Premium</h1>
          <p className="premium-subtitle">Ruhunu şımartan ayrıcalıklı fal deneyimi</p>
        </div>
      </header>

      <section className="premium-hero-card">
        <div className="premium-badge">
          <Crown size={28} />
          <span>En Popüler</span>
        </div>
        <h2>Premium dünyaya katıl</h2>
        <p>
          Derin yorumlar, sınırsız gönderim ve Google Play üzerinden güvenli ödeme ile Vavelya’nın
          tüm özelliklerini aç.
        </p>

        <div className="premium-price-box">
          <span className="price-label">Tek seferlik</span>
          <span className="price-value">{price || '₺ ??.??'}</span>
          <span className="price-note">Google Play üzerinden güvenli ödeme</span>
        </div>

        <button
          className="premium-cta-button"
          onClick={handlePurchase}
          disabled={loadingPurchase || isPremium || (Capacitor.isNativePlatform() && !storeReady)}
        >
          {isPremium ? (
            <>
              <CheckCircle size={18} />
              Premium aktifleştirildi
            </>
          ) : loadingPurchase ? (
            <>
              <span className="spinner"></span>
              Google Play’de açılıyor...
            </>
          ) : (
            <>
              <Crown size={18} />
              Premium Satın Al
            </>
          )}
        </button>
        <button className="restore-button" onClick={handleRestore} disabled={loadingPurchase}>
          Satın Alımı Geri Yükle
        </button>
        {!Capacitor.isNativePlatform() && (
          <p className="platform-note">
            Satın alma işlemleri sadece Android uygulaması üzerinden yapılabilir. Tarayıcıda
            premiumu deneyemezsiniz.
          </p>
        )}
        {error && (
          <div className="premium-alert error">
            <X size={16} />
            <span>{error}</span>
          </div>
        )}
        {restoreMessage && (
          <div className="premium-alert info">
            <CheckCircle size={16} />
            <span>{restoreMessage}</span>
          </div>
        )}
      </section>

      <section className="comparison-section">
        <h3>Free vs Premium</h3>
        <div className="comparison-table">
          <div className="comparison-header">
            <span>Özellik</span>
            <span>Free</span>
            <span>Premium</span>
          </div>
          {comparisonRows.map((row) => (
            <div key={row.label} className="comparison-row">
              <span>{row.label}</span>
              <span>{row.free}</span>
              <span>{row.premium}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="benefits-section">
        <h3>Premium avantajları</h3>
        <div className="benefits-grid">
          {premiumBenefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <article key={benefit.title} className="benefit-card">
                <div className="benefit-icon">
                  <Icon size={28} />
                </div>
                <h4>{benefit.title}</h4>
                <p>{benefit.description}</p>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default PremiumScreen


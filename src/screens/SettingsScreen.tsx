import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, HelpCircle, Moon, Sun, Monitor, Edit2, Save, X, History, ChevronRight, ChevronDown, Crown } from 'lucide-react'
import { getUserProfile, saveUserProfile, UserProfile, getAllReadings } from '../utils/localStorage'
import { useTheme } from '../context/ThemeContext'
import './SettingsScreen.css'

const SettingsScreen = () => {
  const navigate = useNavigate()
  const { themeMode, resolvedTheme, setThemeMode } = useTheme()
  const themeSelectRef = useRef<HTMLDivElement | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState<UserProfile>({
    name: '',
    age: null,
    relationshipStatus: null,
  })
  const [errors, setErrors] = useState<{ name?: string; age?: string; relationship?: string }>({})
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false)

  useEffect(() => {
    const userProfile = getUserProfile()
    if (userProfile) {
      setProfile(userProfile)
      setEditForm(userProfile)
    }
  }, [])

  const relationshipOptions = [
    { value: 'single', label: 'Bekar' },
    { value: 'in-relationship', label: 'İlişkisi Var' },
    { value: 'married', label: 'Evli' },
    { value: 'complicated', label: 'Karmaşık' },
  ]

  useEffect(() => {
    const userProfile = getUserProfile()
    if (userProfile) {
      setProfile(userProfile)
      setEditForm(userProfile)
    }
  }, [])
  
  // Sayfa görünür olduğunda da kontrol et
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        const userProfile = getUserProfile()
        if (userProfile) {
          setProfile(userProfile)
          if (!isEditing) {
            setEditForm(userProfile)
          }
        }
      }
    }
    
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [isEditing])

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (themeSelectRef.current && !themeSelectRef.current.contains(event.target as Node)) {
        setIsThemeDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  const handleEdit = () => {
    setIsEditing(true)
    if (profile) {
      setEditForm(profile)
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    if (profile) {
      setEditForm(profile)
    }
    setErrors({})
  }

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {}

    if (!editForm.name?.trim()) {
      newErrors.name = 'İsim gereklidir'
    }

    if (editForm.age === null || editForm.age <= 0 || editForm.age > 150) {
      newErrors.age = 'Geçerli bir yaş giriniz'
    }

    if (!editForm.relationshipStatus) {
      newErrors.relationship = 'İlişki durumu seçiniz'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (!validateForm()) {
      return
    }

    const updatedProfile: UserProfile = {
      name: editForm.name!.trim(),
      age: editForm.age!,
      relationshipStatus: editForm.relationshipStatus!,
    }

    saveUserProfile(updatedProfile)
    setProfile(updatedProfile)
    setIsEditing(false)
    setErrors({})
  }

  const getRelationshipLabel = (status: UserProfile['relationshipStatus']): string => {
    const option = relationshipOptions.find((opt) => opt.value === status)
    return option?.label || 'Belirtilmemiş'
  }

  const handleHistoryClick = () => {
    navigate('/reading-history')
  }

  const readingHistoryCount = getAllReadings().length

  const themeOptions = [
    {
      value: 'system' as const,
      label: 'Cihaz Ayarını Kullan',
      description: 'Telefonunun temasına otomatik uyum sağla',
      icon: Monitor,
    },
    {
      value: 'dark' as const,
      label: 'Koyu Gece',
      description: 'Klasik Vavelya atmosferi',
      icon: Moon,
    },
    {
      value: 'light' as const,
      label: 'Aydınlık Gün',
      description: 'Ferahlık isteyenler için',
      icon: Sun,
    },
  ]

  const themeDescription =
    themeMode === 'system'
      ? `Cihaz temasına göre (${resolvedTheme === 'dark' ? 'Koyu' : 'Aydınlık'})`
      : `${themeMode === 'dark' ? 'Koyu' : 'Aydınlık'} tema aktif`

  const activeThemeOption = themeOptions.find((option) => option.value === themeMode) || themeOptions[0]

  const handleThemeSelect = (value: typeof themeOptions[number]['value']) => {
    setThemeMode(value)
    setIsThemeDropdownOpen(false)
  }

  return (
    <div className="settings-screen">
      <div className="settings-header">
        <h1 className="screen-title">Ayarlar</h1>
      </div>

      <div className="settings-sections">
        <section className="settings-section">
          <h2 className="section-title">Premium</h2>
          <div className="settings-item clickable premium-card" onClick={() => navigate('/premium')}>
            <div className="settings-item-icon premium-icon">
              <Crown size={20} />
            </div>
            <div className="settings-item-content">
              <h3 className="settings-item-title">Vavelya Premium</h3>
              <p className="settings-item-description">Limitsiz yorum, hızlı sonuç ve özel içerikler</p>
            </div>
            <ChevronRight size={20} className="settings-item-arrow" />
          </div>
        </section>

        <section className="settings-section">
          <h2 className="section-title">Profil</h2>
          
          {!isEditing ? (
            <div className="profile-display">
              <div className="profile-item">
                <span className="profile-label">İsim:</span>
                <span className="profile-value">{profile?.name || 'Belirtilmemiş'}</span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Yaş:</span>
                <span className="profile-value">
                  {profile?.age ? `${profile.age} yaşında` : 'Belirtilmemiş'}
                </span>
              </div>
              <div className="profile-item">
                <span className="profile-label">İlişki Durumu:</span>
                <span className="profile-value">
                  {profile?.relationshipStatus
                    ? getRelationshipLabel(profile.relationshipStatus)
                    : 'Belirtilmemiş'}
                </span>
              </div>
              <button className="edit-profile-button" onClick={handleEdit}>
                <Edit2 size={16} />
                Düzenle
              </button>
            </div>
          ) : (
            <div className="profile-edit">
              <div className="form-group">
                <label htmlFor="edit-name" className="form-label">
                  İsim <span className="required">*</span>
                </label>
                <input
                  id="edit-name"
                  type="text"
                  value={editForm.name || ''}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className={`form-input ${errors.name ? 'error' : ''}`}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="edit-age" className="form-label">
                  Yaş <span className="required">*</span>
                </label>
                <input
                  id="edit-age"
                  type="number"
                  value={editForm.age || ''}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      age: e.target.value ? parseInt(e.target.value) : null,
                    })
                  }
                  min="1"
                  max="150"
                  className={`form-input ${errors.age ? 'error' : ''}`}
                />
                {errors.age && <span className="error-message">{errors.age}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">
                  İlişki Durumu <span className="required">*</span>
                </label>
                <div className="relationship-options">
                  {relationshipOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`relationship-option ${
                        editForm.relationshipStatus === option.value ? 'selected' : ''
                      } ${errors.relationship ? 'error' : ''}`}
                      onClick={() =>
                        setEditForm({
                          ...editForm,
                          relationshipStatus: option.value as UserProfile['relationshipStatus'],
                        })
                      }
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                {errors.relationship && (
                  <span className="error-message">{errors.relationship}</span>
                )}
              </div>

              <div className="edit-actions">
                <button className="cancel-button" onClick={handleCancel}>
                  <X size={16} />
                  İptal
                </button>
                <button className="save-button" onClick={handleSave}>
                  <Save size={16} />
                  Kaydet
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="settings-section">
          <h2 className="section-title">Bildirimler</h2>
          <div className="settings-item">
            <div className="settings-item-icon">
              <Bell size={20} />
            </div>
            <div className="settings-item-content">
              <h3 className="settings-item-title">Günlük Hatırlatıcılar</h3>
              <p className="settings-item-description">Günlük burç yorumu bildirimlerini aç/kapat</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </section>

        <section className="settings-section">
          <h2 className="section-title">Görünüm</h2>
          <div className="settings-item theme-settings" ref={themeSelectRef}>
            <div className="settings-item-header">
              <div className="settings-item-icon">
                <Moon size={20} />
              </div>
              <div className="settings-item-content">
                <h3 className="settings-item-title">Tema</h3>
                <p className="settings-item-description">{themeDescription}</p>
              </div>
            </div>
            <button
              type="button"
              className={`theme-select ${isThemeDropdownOpen ? 'open' : ''}`}
              onClick={() => setIsThemeDropdownOpen((prev) => !prev)}
            >
              <div className="theme-select-info">
                <span className="theme-select-label">{activeThemeOption.label}</span>
                <span className="theme-select-description">{activeThemeOption.description}</span>
              </div>
              <ChevronDown size={18} className="theme-select-icon" />
            </button>
            {isThemeDropdownOpen && (
              <div className="theme-select-dropdown">
                {themeOptions.map((option) => {
                  const Icon = option.icon
                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={`theme-select-option ${themeMode === option.value ? 'active' : ''}`}
                      onClick={() => handleThemeSelect(option.value)}
                    >
                      <Icon size={18} />
                      <div className="theme-select-option-texts">
                        <span className="theme-option-label">{option.label}</span>
                        <span className="theme-option-description">{option.description}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        <section className="settings-section">
          <h2 className="section-title">Geçmiş Fallar</h2>
          <div className="settings-item clickable" onClick={handleHistoryClick}>
            <div className="settings-item-icon">
              <History size={20} />
            </div>
            <div className="settings-item-content">
              <h3 className="settings-item-title">Geçmiş Fallarım</h3>
              <p className="settings-item-description">
                {readingHistoryCount > 0
                  ? `${readingHistoryCount} fal görüntüle`
                  : 'Henüz fal baktırmadınız'}
              </p>
            </div>
            <ChevronRight size={20} className="settings-item-arrow" />
          </div>
        </section>

        <section className="settings-section">
          <h2 className="section-title">Destek</h2>
          <div className="settings-item">
            <div className="settings-item-icon">
              <HelpCircle size={20} />
            </div>
            <div className="settings-item-content">
              <h3 className="settings-item-title">Yardım & Destek</h3>
              <p className="settings-item-description">Sorularınız ve geri bildirimleriniz</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default SettingsScreen

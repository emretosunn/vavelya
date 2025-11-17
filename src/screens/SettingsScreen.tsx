import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, HelpCircle, Moon, Edit2, Save, X, History, ChevronRight } from 'lucide-react'
import { getUserProfile, saveUserProfile, UserProfile, getAllReadings } from '../utils/localStorage'
import './SettingsScreen.css'

const SettingsScreen = () => {
  const navigate = useNavigate()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState<UserProfile>({
    name: '',
    age: null,
    relationshipStatus: null,
  })
  const [errors, setErrors] = useState<{ name?: string; age?: string; relationship?: string }>({})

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

  return (
    <div className="settings-screen">
      <div className="settings-header">
        <h1 className="screen-title">Ayarlar</h1>
      </div>

      <div className="settings-sections">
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
          <div className="settings-item">
            <div className="settings-item-icon">
              <Moon size={20} />
            </div>
            <div className="settings-item-content">
              <h3 className="settings-item-title">Tema</h3>
              <p className="settings-item-description">Koyu mod (şu an aktif)</p>
            </div>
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

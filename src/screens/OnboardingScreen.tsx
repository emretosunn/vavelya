import { useState } from 'react'
import { saveUserProfile, setOnboardingCompleted, UserProfile } from '../utils/localStorage'
import './OnboardingScreen.css'

const OnboardingScreen = () => {
  const [name, setName] = useState('')
  const [age, setAge] = useState<number | null>(null)
  const [relationshipStatus, setRelationshipStatus] = useState<UserProfile['relationshipStatus']>(null)
  const [errors, setErrors] = useState<{ name?: string; age?: string; relationship?: string }>({})

  const relationshipOptions = [
    { value: 'single', label: 'Bekar' },
    { value: 'in-relationship', label: 'İlişkisi Var' },
    { value: 'married', label: 'Evli' },
    { value: 'complicated', label: 'Karmaşık' },
  ]

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {}

    if (!name.trim()) {
      newErrors.name = 'İsim gereklidir'
    }

    if (age === null || age <= 0 || age > 150) {
      newErrors.age = 'Geçerli bir yaş giriniz'
    }

    if (!relationshipStatus) {
      newErrors.relationship = 'İlişki durumu seçiniz'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    const profile: UserProfile = {
      name: name.trim(),
      age: age!,
      relationshipStatus: relationshipStatus!,
    }

    saveUserProfile(profile)
    setOnboardingCompleted()
    
    // Sayfayı yenileyerek App.tsx'in state'ini güncellemesini sağla
    window.location.href = '/'
  }

  return (
    <div className="onboarding-screen">
      <div className="onboarding-container">
        <div className="onboarding-header">
          <div className="onboarding-icon">
            <i className="fas fa-gem"></i>
          </div>
          <h1 className="onboarding-title">Vavelya'ya Hoş Geldiniz</h1>
          <p className="onboarding-subtitle">
            Size özel fal deneyimi için birkaç bilgiye ihtiyacımız var
          </p>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              İsim <span className="required">*</span>
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adınızı giriniz"
              className={`form-input ${errors.name ? 'error' : ''}`}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="age" className="form-label">
              Yaş <span className="required">*</span>
            </label>
            <input
              id="age"
              type="number"
              value={age || ''}
              onChange={(e) => setAge(e.target.value ? parseInt(e.target.value) : null)}
              placeholder="Yaşınızı giriniz"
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
                    relationshipStatus === option.value ? 'selected' : ''
                  } ${errors.relationship ? 'error' : ''}`}
                  onClick={() => setRelationshipStatus(option.value as UserProfile['relationshipStatus'])}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {errors.relationship && (
              <span className="error-message">{errors.relationship}</span>
            )}
          </div>

          <button type="submit" className="submit-button">
            <i className="fas fa-arrow-right"></i>
            Devam Et
          </button>
        </form>
      </div>
    </div>
  )
}

export default OnboardingScreen


import { Camera } from '@capacitor/camera'
import { LocalNotifications } from '@capacitor/local-notifications'
import { Capacitor } from '@capacitor/core'

/**
 * Kamera iznini kontrol eder ve ister
 */
export const requestCameraPermission = async (): Promise<boolean> => {
  if (!Capacitor.isNativePlatform()) {
    // Web platformunda izin kontrolü
    return true
  }

  try {
    const status = await Camera.checkPermissions()
    
    if (status.camera === 'granted' && status.photos === 'granted') {
      return true
    }

    const result = await Camera.requestPermissions({
      permissions: ['camera', 'photos'],
    })

    return result.camera === 'granted' && result.photos === 'granted'
  } catch (error) {
    console.error('Kamera izni hatası:', error)
    return false
  }
}

/**
 * Galeri iznini kontrol eder ve ister
 */
export const requestGalleryPermission = async (): Promise<boolean> => {
  if (!Capacitor.isNativePlatform()) {
    // Web platformunda izin kontrolü
    return true
  }

  try {
    const status = await Camera.checkPermissions()
    
    if (status.photos === 'granted') {
      return true
    }

    const result = await Camera.requestPermissions({
      permissions: ['photos'],
    })

    return result.photos === 'granted'
  } catch (error) {
    console.error('Galeri izni hatası:', error)
    return false
  }
}

/**
 * Bildirim iznini kontrol eder ve ister
 */
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!Capacitor.isNativePlatform()) {
    // Web platformunda bildirim izni
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        return true
      }
      if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission()
        return permission === 'granted'
      }
    }
    return false
  }

  try {
    const status = await LocalNotifications.checkPermissions()
    
    if (status.display === 'granted') {
      return true
    }

    const result = await LocalNotifications.requestPermissions()
    return result.display === 'granted'
  } catch (error) {
    console.error('Bildirim izni hatası:', error)
    return false
  }
}

/**
 * Tüm izinleri kontrol eder ve ister
 */
export const requestAllPermissions = async (): Promise<{
  camera: boolean
  gallery: boolean
  notifications: boolean
}> => {
  const [camera, gallery, notifications] = await Promise.all([
    requestCameraPermission(),
    requestGalleryPermission(),
    requestNotificationPermission(),
  ])

  return {
    camera,
    gallery,
    notifications,
  }
}


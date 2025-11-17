import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vavelya.app',
  appName: 'Vavelya',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#d4af37',
      sound: 'beep.wav',
    },
    Camera: {
      permissions: {
        camera: 'Uygulama kahve falı için kamera erişimine ihtiyaç duyuyor.',
        photos: 'Uygulama galeri erişimine ihtiyaç duyuyor.',
      },
    },
  },
  android: {
    permissions: [
      'CAMERA',
      'READ_EXTERNAL_STORAGE',
      'WRITE_EXTERNAL_STORAGE',
      'READ_MEDIA_IMAGES',
      'POST_NOTIFICATIONS',
    ],
  },
  ios: {
    permissions: {
      Camera: 'Uygulama kahve falı için kamera erişimine ihtiyaç duyuyor.',
      Photos: 'Uygulama galeri erişimine ihtiyaç duyuyor.',
    },
  },
};

export default config;


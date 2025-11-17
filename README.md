# 🔮 Vavelya - Gizemli Fal Uygulaması

React + Capacitor ile geliştirilmiş mobil fal uygulaması.

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+ 
- npm veya yarn
- OpenAI API Key (ChatGPT entegrasyonu için)

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. **OpenAI API Key + Premium Ürün ID Kurulumu:**
   - Proje kök dizininde `.env` dosyası oluşturun
   - İçine şunları ekleyin:
   ```
   VITE_OPENAI_API_KEY=your_api_key_here
   VITE_PREMIUM_PRODUCT_ID=com.vavelya.premium
   ```
   - OpenAI API anahtarınızı [OpenAI Platform](https://platform.openai.com/api-keys) adresinden alın
   - `VITE_PREMIUM_PRODUCT_ID` değeri Google Play Console'da düzenlediğiniz tek seferlik (non-consumable) ürün kimliği olmalıdır
   - **Önemli:** `.env` dosyası git'e commit edilmemelidir (zaten .gitignore'da)

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Uygulamayı derleyin:
```bash
npm run build
```

## 📱 Android Build ve Test

### Gereksinimler:
- Android Studio (Arctic Fox veya üzeri)
- JDK 17 veya üzeri
- Android SDK

### Build Adımları:

1. **Projeyi build edin:**
```bash
npm run build
```

2. **Capacitor sync yapın:**
```bash
npm run cap:sync
```

3. **Android Studio'da açın:**
```bash
npx cap open android
```

4. **Android Studio'da:**
   - Gradle sync'in tamamlanmasını bekleyin
   - Bir Android cihaz bağlayın veya emülatör başlatın
   - Run butonuna tıklayın (▶️) veya `Shift+F10`

### APK Oluşturma:

1. **Android Studio'da:**
   - `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
   - APK dosyası `android/app/build/outputs/apk/debug/` klasöründe oluşur

2. **Release APK için:**
   - `Build` → `Generate Signed Bundle / APK`
   - Keystore oluşturun veya mevcut keystore'u kullanın
   - Release APK oluşturulur

### Önemli Notlar:
- Uygulama adı: **Vavelya**
- Package name: `com.vavelya.app`
- Minimum SDK: 23 (Android 6.0)
- Target SDK: 35 (Android 15)

### İzinler:
Uygulama şu izinleri kullanır:
- Kamera (kahve falı fotoğrafları için)
- Galeri erişimi (fotoğraf seçimi için)
- Bildirimler (günlük hatırlatıcılar için)
- İnternet (ChatGPT API için)
- Google Play Faturalandırma (Premium satın alma için)

### iOS için:
```bash
npm run cap:add:ios
npm run cap:sync
npx cap open ios
```

## 🎨 Tasarım

- **Tema:** Koyu, Mistik, Lüks
- **Renkler:** Koyu Kahverengi, Kadife Siyahı, Altın Sarısı
- **UI/UX:** Dark Mode, Card Layouts

## 📂 Proje Yapısı

```
src/
├── components/     # Yeniden kullanılabilir bileşenler
├── screens/        # Ana ekranlar
├── App.tsx         # Ana uygulama bileşeni
├── main.tsx        # Giriş noktası
└── index.css       # Global stiller
```

## 🗺️ Ekranlar

1. **Ana Sayfa** - Karşılama ve hızlı erişim
2. **Fal Bak** - Fal türü seçimi
3. **Favoriler** - Kaydedilmiş fallar
4. **Ayarlar** - Uygulama ayarları
5. **Premium** - Free vs Premium karşılaştırması, Google Play satın alma akışı

## 🛠️ Teknolojiler

- React 19
- TypeScript
- Vite
- Capacitor 7
- React Router DOM
- Lucide React (İkonlar)
- cordova-plugin-purchase + @awesome-cordova-plugins/in-app-purchase-2 (Google Play ödemeleri)

## 💳 Premium & Google Play Satın Alma

1. **Google Play Console:**
   - `com.vavelya.app` uygulaması için `yetkili test cihazı` ekleyin
   - Ürünler → Uygulama içi ürünler → Yeni ürün oluştur
   - Tür olarak **Tek seferlik ürün (non-consumable)** seçin
   - Ürün kimliği olarak `.env` dosyasındaki `VITE_PREMIUM_PRODUCT_ID` değerini kullanın
   - Fiyatlandırmayı tanımlayıp taslak olarak kaydedin (test için yayınlamadan kullanılabilir)

2. **Geliştirici İçin Test:**
   - Test cihazınıza Play Store'da geliştirici hesabıyla giriş yapın
   - Uygulamayı debug/release (test imzası) olarak yükleyin
   - Premium ekranındaki “Premium Satın Al” butonu Google Play ödeme sayfasını açar

3. **Satın alma mantığı:**
   - `cordova-plugin-purchase` arka planda Google Play Billing'i kullanır
   - Satın alma tamamlandığında üyelik bilgisi `localStorage` içinde `vavelya_premium_status` anahtarıyla saklanır
   - “Satın Alımı Geri Yükle” butonu `store.refresh()` çağırarak Google hesabınızla eşleşen satın almaları doğrular

4. **Yayın Öncesi Check-list:**
   - Ürün kimliği canlı ortamda yayınlanmış olmalı
   - Production imzalı APK/AAB ile test satın almasını doğrulayın
   - Google Play Console’da Geliştirici Hesabı > Monetization setup adımları tamamlanmalı


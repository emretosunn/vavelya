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

2. **OpenAI API Key Kurulumu:**
   - Proje kök dizininde `.env` dosyası oluşturun
   - İçine şunu ekleyin:
   ```
   VITE_OPENAI_API_KEY=your_api_key_here
   ```
   - OpenAI API key'inizi [OpenAI Platform](https://platform.openai.com/api-keys) adresinden alabilirsiniz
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

## 🛠️ Teknolojiler

- React 19
- TypeScript
- Vite
- Capacitor 7
- React Router DOM
- Lucide React (İkonlar)


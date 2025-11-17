# 📱 Android Build Kılavuzu - Vavelya

Bu kılavuz, Vavelya uygulamasını Android için build etmek ve test etmek için gereken adımları içerir.

## 🛠️ Gereksinimler

- **Node.js** 18+ ve npm
- **Android Studio** (Arctic Fox veya üzeri)
- **JDK** 17 veya üzeri
- **Android SDK** (Android Studio ile birlikte gelir)

## 📦 Kurulum Adımları

### 1. Projeyi Build Edin

```bash
npm run build
```

Bu komut, web uygulamasını `dist` klasörüne build eder.

### 2. Capacitor Sync

```bash
npm run cap:sync
```

Bu komut, web build'ini Android projesine kopyalar ve plugin'leri günceller.

### 3. Android Studio'da Açın

```bash
npx cap open android
```

Bu komut Android Studio'yu açacak ve projeyi yükleyecektir.

## 🚀 Android Studio'da Build ve Test

### İlk Kurulum:

1. Android Studio açıldığında **Gradle Sync** otomatik başlayacaktır
2. Sync tamamlanana kadar bekleyin (sağ alttaki progress bar)
3. Herhangi bir hata varsa, **File → Sync Project with Gradle Files** yapın

### Cihaz/Emülatör Seçimi:

1. Üst menüden bir cihaz veya emülatör seçin
2. Fiziksel cihaz kullanıyorsanız:
   - USB Debugging'i açın (Ayarlar → Geliştirici Seçenekleri)
   - Cihazı USB ile bağlayın
   - Cihaz Android Studio'da görünecektir

### Build ve Çalıştırma:

1. **Run** butonuna tıklayın (▶️) veya `Shift+F10` tuşlarına basın
2. Uygulama cihazda/emülatörde yüklenecek ve açılacaktır

## 📦 APK Oluşturma

### Debug APK:

1. **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Build tamamlandığında, **locate** linkine tıklayın
3. APK dosyası: `android/app/build/outputs/apk/debug/app-debug.apk`

### Release APK (Play Store için):

1. **Build** → **Generate Signed Bundle / APK**
2. **APK** seçin ve **Next**
3. **Create new...** ile yeni keystore oluşturun:
   - Keystore path: Proje klasöründe `vavelya-release-key.jks` gibi bir isim
   - Password: Güçlü bir şifre (unutmayın!)
   - Key alias: `vavelya-key`
   - Key password: Güçlü bir şifre
   - Validity: 25 yıl (Play Store gereksinimi)
   - Certificate bilgilerini doldurun
4. **Next** → **release** build variant'ını seçin → **Finish**
5. Release APK: `android/app/release/app-release.apk`

⚠️ **ÖNEMLİ:** Keystore dosyasını ve şifrelerini güvenli bir yerde saklayın! Play Store güncellemeleri için aynı keystore gerekir.

## 🔧 Uygulama Bilgileri

- **Uygulama Adı:** Vavelya
- **Package Name:** `com.vavelya.app`
- **Minimum SDK:** 23 (Android 6.0)
- **Target SDK:** 35 (Android 15)
- **Version Code:** 1
- **Version Name:** 1.0

## 🔐 İzinler

Uygulama şu izinleri kullanır:

- **CAMERA:** Kahve falı fotoğrafları çekmek için
- **READ_MEDIA_IMAGES:** Galeriden fotoğraf seçmek için (Android 13+)
- **READ_EXTERNAL_STORAGE:** Galeri erişimi için (Android 12 ve altı)
- **POST_NOTIFICATIONS:** Bildirimler göndermek için (Android 13+)
- **INTERNET:** ChatGPT API'ye bağlanmak için

## 🐛 Sorun Giderme

### Gradle Sync Hatası:
```bash
cd android
./gradlew clean
cd ..
npm run cap:sync
```

### Plugin Hatası:
```bash
npm run cap:sync
```

### Build Hatası:
- Android Studio'da **File → Invalidate Caches / Restart**
- **Build → Clean Project**
- **Build → Rebuild Project**

### Cihaz Tanınmıyor:
- USB Debugging'in açık olduğundan emin olun
- USB kablosunu değiştirin
- `adb devices` komutu ile cihazı kontrol edin

## 📝 Notlar

- İlk build biraz uzun sürebilir (dependencies indirilir)
- Her kod değişikliğinden sonra `npm run build` ve `npm run cap:sync` yapın
- Android Studio'da değişiklik yaparsanız, web tarafında değişiklik yapmayın (üzerine yazılır)

## 🎯 Sonraki Adımlar

1. Uygulamayı test edin
2. Release APK oluşturun
3. Google Play Console'da uygulama oluşturun
4. APK'yı yükleyin ve test edin
5. Production'a çıkarın


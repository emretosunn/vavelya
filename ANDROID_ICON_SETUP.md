# Android Uygulama İkonu Kurulum Rehberi

## Tek İkon Dosyası ile Kurulum

Tek bir ikon dosyası hazırlayıp otomatik olarak tüm boyutlara dönüştürebilirsiniz.

## Gereksinimler

**Tek bir PNG dosyası hazırlamanız yeterli:**
- **Boyut:** 1024x1024 px (önerilen) veya en az 512x512 px
- **Format:** PNG
- **Arka Plan:** Şeffaf (alpha channel)
- **Dosya Adı:** `icon.png` (veya istediğiniz bir isim)

## İkon Tasarım Özellikleri

Görsel açıklamanıza göre ikonunuz şu özelliklere sahip olmalı:
- **Arka Plan:** Şeffaf veya koyu gri
- **Logo:** Altın renkli crescent moon içinde göz ve alev elementi
- **Yazı:** "Vavelya" altın renkli serif font
- **Format:** PNG (şeffaf arka plan önerilir)

## Kurulum Adımları (Tek Dosya ile)

### Yöntem 1: Android Asset Studio (Önerilen - Otomatik)

1. **İkonunuzu hazırlayın:**
   - 1024x1024 px PNG dosyası
   - Şeffaf arka plan
   - Dosya adı: `icon.png`

2. **Android Asset Studio'yu kullanın:**
   - [Android Asset Studio - Launcher Icons](https://romannurik.github.io/AndroidAssetStudio/icons-launcher.html) adresine gidin
   - "Image" sekmesini seçin
   - `icon.png` dosyanızı yükleyin
   - "Generate" butonuna tıklayın
   - ZIP dosyasını indirin

3. **Dosyaları yerleştirin:**
   ```bash
   # ZIP dosyasını açın
   # İçindeki "res" klasörünü kopyalayın
   # android/app/src/main/ altına yapıştırın (mevcut res klasörünü değiştirin)
   ```

### Yöntem 2: Capacitor Icon Plugin (Otomatik)

1. **İkonunuzu hazırlayın:**
   - 1024x1024 px PNG dosyası
   - Proje kök dizinine `icon.png` olarak kaydedin

2. **Capacitor Icon plugin'ini kullanın:**
   ```bash
   npm install @capacitor/assets --save-dev
   npx capacitor-assets generate --iconPath icon.png --iconBackgroundColor "#0a0a0a"
   ```

3. **Sync yapın:**
   ```bash
   npm run cap:sync
   ```

### Yöntem 3: Manuel (Basit)

Eğer sadece tek bir ikon dosyası kullanmak istiyorsanız:

1. **İkonunuzu hazırlayın:**
   - 192x192 px PNG (en yüksek çözünürlük)
   - Dosya adı: `ic_launcher.png`

2. **Dosyayı yerleştirin:**
   ```
   android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png
   ```

3. **Diğer boyutlar için aynı dosyayı kopyalayın:**
   - `mipmap-mdpi/ic_launcher.png`
   - `mipmap-hdpi/ic_launcher.png`
   - `mipmap-xhdpi/ic_launcher.png`
   - `mipmap-xxhdpi/ic_launcher.png`
   - `mipmap-xxxhdpi/ic_launcher.png`

   Android sistem otomatik olarak ölçeklendirecektir (kalite biraz düşebilir).

## Test Etme

İkonu yerleştirdikten sonra:

```bash
# Android Studio'da projeyi açın
npm run cap:open:android

# Veya build edin
npm run android:build
```

Android Studio'da uygulamayı çalıştırarak ikonun göründüğünü kontrol edin.

## Notlar

- **En İyi Sonuç:** Android Asset Studio kullanarak tüm boyutları otomatik oluşturun
- **Hızlı Test:** Tek dosyayı tüm klasörlere kopyalayın (kalite kaybı olabilir)
- İkonlar kare olmalı (1:1 aspect ratio)
- Şeffaf arka plan önerilir


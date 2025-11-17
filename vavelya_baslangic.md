# 🔮 GİZEMLİ FAL UYGULAMASI (MYSTIC ORACLE APP)

Bu dosya, uygulamanın temel akışını, navigasyon yapısını ve yerel veri depolama (localStorage) kullanımını özetler.

## 💾 Veri Yönetimi: localStorage Kullanımı

Uygulama, temel kullanıcı bilgilerini (İsim, Yaş, İlişki Durumu) mobil cihazın yerel depolama alanı olan **localStorage**'a kaydeder.

* **Veri Kaynağı:** Onboarding Ekranı
* **Kullanım Alanları:**
    1.  **Ayarlar Sayfası:** Kaydedilen bu bilgileri görüntüleme ve düzenleme.
    2.  **Yorumlama (AI):** Fal baktırma sırasında yapay zekanın kişiselleştirilmiş yorumlar yapması için anında erişim.

---

## 🗺️ Uygulama Haritası ve Yeni Akış

Uygulama açılışında, kullanıcı ilk kez geliyorsa **Onboarding Ekranı** ile karşılaşır.

### 0. ➡️ Yeni: Onboarding Ekranı (OnboardingScreen)
* **Amaç:** Uygulamanın temel kişiselleştirme verilerini toplamak ve kullanıcıyı karşılamak.
* **Veri Toplama:** Kullanıcıdan alınan bilgiler localStorage'a kaydedilir.
    * **İsim** (Metin Girişi)
    * **Yaş** (Sayı Girişi)
    * **İlişki Durumu** (Seçim Kutusu: Bekar, İlişkisi Var, Evli, Karmaşık).
* **Akış Sonucu:** Veriler kaydedildikten sonra kullanıcı **Ana Sayfa**'ya yönlendirilir.

### 1. 🏠 Ana Sayfa (HomeScreen)
* **Amaç:** Kullanıcıyı karşılama ve fal kategorilerine yönlendirme.
* **Önemli Not:** localStorage'dan alınan isim ile kişiselleştirilmiş karşılama.

### 2. ✨ Fal Bak (ReadingScreen)
* **Amaç:** Farklı fal tiplerini seçme ve fal baktırma sürecini başlatma.
* **Kişiselleştirme:** Fal baktırma isteği oluşturulurken, yapay zeka yorumu için **localStorage'daki İsim, Yaş ve İlişki Durumu** bilgileri otomatik olarak yorumlama servisine iletilir.

### 3. ⭐ Favoriler (FavoritesScreen)
* **Amaç:** Kullanıcının geçmişte kaydettiği fal sonuçlarını listeleme.

### 4. ⚙️ Ayarlar (SettingsScreen)
* **Amaç:** Uygulama ayarları, profil ve destek bilgilerine erişim.
* **Profil Yönetimi:**
    * **localStorage'dan çekilen** İsim, Yaş ve İlişki Durumu bilgileri burada görüntülenir ve kullanıcı tarafından **düzenlenebilir**. Yapılan değişiklikler tekrar localStorage'a yazılır.
# GearCheck - Donanım & Ekipman Rehberi

Bu proje, **BLM2537 Ağ Tabanlı Programlamaya Giriş** dersi 2026-2027 Güz Yarıyılı dönem projesi kapsamında geliştirilmektedir.

## Proje Hakkında
**GearCheck**; bilgisayar donanımları ve çevre birimlerine ilgi duyan kullanıcılar için geliştirilmiş, teknik detayların ve güncel verilerin kolayca incelenebildiği web tabanlı bir ekipman rehberi platformudur. Kullanıcılar donanımları kart veya tablo görünümünde karşılaştırabilir, sisteme yeni ekipman verileri ekleyebilir ve verilerini tarayıcıda kalıcı olarak yönetebilir.

---

## Kullanılan Teknolojiler & Özellikler
- **HTML:** Semantik etiket yapısı (`header`, `nav`, `main`, `section`, `footer`, `table`, `form`) ve HTML girdi doğrulamaları.
- **CSS:** Herhangi bir harici CSS çerçevesi kullanılmadan sıfırdan oluşturulan özel stil yapısı (`css/stil.css`), Flexbox düzeni, `:root` renk değişkenleri, kutu modeli (`border-box`) ve mobil uyumlu **Responsive** mimari.
- **JavaScript:**
  - **DOM Manipülasyonu & Görünüm Geçişi:** Dinamik kart/tablo satırı oluşturma, sayfa bazlı eleman kontrolü ve `classList.toggle` ile tek tıkla görünüm değiştirme.
  - **Veri Kalıcılığı (`localStorage`):** Yeni eklenen ekipmanların tarayıcı hafızasında saklanması; `localStorage` boş olduğunda ön tanımlı donanım listesinin otomatik yüklenmesi.
  - **Form Doğrulama:** Yeni ekipman ekleme ve iletişim formlarında girdi kontrolleri.

---

## Sayfa Yapısı (Site Haritası)
- **`index.html`:** Ana sayfa; karşılama alanı, hızlı erişim kartları ve öne çıkan ekipmanlar.
- **`ekipmanlar.html`:** Tüm donanım ve çevre birimlerinin kart/tablo görünümünde listelendiği ekipman sayfası.
- **`ekipman-ekle.html`:** Kullanıcıların sisteme yeni ekipman eklemesini sağlayan dinamik form sayfası.
- **`hakkimda.html`:** Proje amacı, kullanılan teknolojiler ve geliştirici bilgisi.
- **`iletisim.html`:** İletişim formu ve geri bildirim alanı.

---

## Haftalık Gelişim Süreci
- **Hafta 1:** Proje konusunun belirlenmesi, temel 3 sayfanın (`index.html`, `ekipmanlar.html`, `ekipman-ekle.html`) HTML5 iskeletinin kurgulanması ve başlangıç CSS düzenlemelerinin yapılması.
- **Hafta 2:** İki yeni sayfanın (`hakkimda.html`, `iletisim.html`) projeye eklenmesi, form ve tablo yapılarına detaylı CSS stillerinin uygulanması ve sayfaların mobil uyumlu (responsive) hale getirilmesi.
- **Hafta 3:** JavaScript entegrasyonuna başlanması, DOM erişimi ile form alanlarının kontrolü, girdi doğrulamaları (Form Validation) ve dinamik kullanıcı etkileşimlerinin kodlanması.
- **Hafta 4:** `localStorage` altyapısının kurulması, form üzerinden girilen yeni ekipman verilerinin tarayıcı hafızasında saklanması.
- **Hafta 5:** Depolanan ekipman verilerinin dinamik olarak listelenmesi, kart ve tablo yapısında gösterilmesi ve arayüz güncellemelerinin yapılması.

---

## Nasıl Çalıştırılır?
1. Depoyu bilgisayarınıza klonlayın:
   ```bash
   git clone [https://github.com/MertYesiloglu/GearCheck.git](https://github.com/MertYesiloglu/GearCheck.git)
2. İndirilen klasörü VS Code ile açın.
3. Güncel hafta klasörünün (Hafta05/) içindeki index.html dosyasına sağ tıklayıp Live Server eklentisi ile çalıştırın.

---

## Proje Dosyaları
- [Google Drive Klasörü](https://drive.google.com/drive/u/0/folders/13lvmR24jYgJmaZlDyqOd6hWodtV8rSSz)

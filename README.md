# GearCheck - Donanım & Ekipman Rehberi

Bu proje, **BLM2537 Ağ Tabanlı Programlamaya Giriş** dersi 2026-2027 Güz Yarıyılı dönem projesi kapsamında geliştirilmektedir.

## Proje Hakkında
**GearCheck**; bilgisayar donanımları ve çevre birimlerine ilgi duyan kullanıcılar için geliştirilmiş, teknik detayların ve güncel verilerin kolayca incelenebildiği web tabanlı bir ekipman rehberi platformudur. Kullanıcılar donanımları kart veya tablo görünümünde karşılaştırabilir, anlık arama ve kategori filtreleriyle ürünleri daraltabilir, fiyat veya isme göre sıralayabilir, sisteme yeni ekipman verileri ekleyebilir ve verilerini tarayıcıda kalıcı olarak yönetebilir.

---

## Kullanılan Teknolojiler & Özellikler
- **HTML:** Semantik etiket yapısı (`header`, `nav`, `main`, `section`, `footer`, `table`, `form`) ve HTML girdi doğrulamaları.
- **CSS:** Herhangi bir harici CSS çerçevesi kullanılmadan sıfırdan oluşturulan özel stil yapısı (`css/stil.css`), Flexbox düzeni (`flex-wrap` ile iki satırlı esnek kontrol çubuğu yerleşimi), `:root` renk değişkenleri, kutu modeli (`border-box`) ve mobil uyumlu **Responsive** mimari.
- **JavaScript:**
  - **DOM Manipülasyonu & Görünüm Geçişi:** Dinamik kart/tablo satırı oluşturma, sayfa bazlı eleman kontrolü ve `classList.toggle` ile tek tıkla görünüm değiştirme.
  - **Dinamik Arama, Filtreleme & Sıralama:** Ekipman adı ve açıklamasında büyük-küçük harf duyarsız anlık arama (`input`, `filter`, `includes`), kategori bazlı çoklu filtreleme, Türkçe karakter uyumlu alfabetik sıralama (`localeCompare("tr")`), fiyata göre artan/azalan sıralama (`sort`) ve tek tıkla filtre sıfırlama.
  - **CRUD İşlemleri & Veri Kalıcılığı (`localStorage`):** Yeni ekipman ekleme (Create), listeleme (Read), `URLSearchParams` ile kayıt güncelleme (Update) ve onay mekanizmalı silme (Delete) işlemlerinin tarayıcı hafızasında kalıcı olarak yönetilmesi.
  - **Görsel Desteği & Hata Yakalama:** Ön tanımlı ve kullanıcı eklemeli ekipman görsellerinin gösterimi; boş veya hatalı görsel bağlantılarında `onerror` ile otomatik varsayılan logo (`images/gear-check.svg`) atanması.
  - **Gelişmiş Form Doğrulama:** Zorunlu alan kontrollerinin yanı sıra karakter uzunluğu (2–50 karakter) ve sayısal fiyat aralığı (0–1.000.000 TL) doğrulamaları.
  
---

## Sayfa Yapısı (Site Haritası)
- **`index.html`:** Ana sayfa; karşılama alanı, hızlı erişim kartları ve öne çıkan ekipmanlar.
- **`ekipmanlar.html`:** Tüm donanım ve çevre birimlerinin dinamik arama, kategori filtresi, fiyat/isim sıralaması ve kart/tablo görünümü seçenekleriyle listelendiği ekipman sayfası.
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
- **Hafta 6:** Ekipman silme ve güncelleme (CRUD) işlevlerinin kodlanması, ekipman görsellerinin (fallback mekanizmasıyla) entegre edilmesi ve gelişmiş form doğrulama kontrollerinin tamamlanması.
- **Hafta 7:** `ekipmanlar.html` arayüzüne arama kutusu, kategori/sıralama seçim menüleri ve **Filtreleri Sıfırla** butonundan oluşan iki satırlı esnek kontrol panelinin eklenmesi; JavaScript ile anlık arama (`filter`, `includes`), kategori filtreleme, fiyat/isim sıralama (`sort`, `localeCompare`) ve filtre sıfırlama işlevlerinin kodlanması.

---

## Nasıl Çalıştırılır?
1. Depoyu bilgisayarınıza klonlayın:
   ```bash
   git clone https://github.com/MertYesiloglu/GearCheck.git
   ```
2. İndirilen klasörü VS Code ile açın.
3. Güncel hafta klasörünün (Hafta07/) içindeki index.html dosyasına sağ tıklayıp Live Server eklentisi ile çalıştırın.

---

## Haftalık Videolar
- [Google Drive Klasörü](https://drive.google.com/drive/u/0/folders/13lvmR24jYgJmaZlDyqOd6hWodtV8rSSz)

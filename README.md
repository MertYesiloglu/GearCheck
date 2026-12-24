# GearCheck - Donanım & Ekipman Rehberi

Bu proje, **BLM2537 Ağ Tabanlı Programlamaya Giriş** dersi 2026-2027 Güz Yarıyılı dönem projesi kapsamında geliştirilmiştir.

## Proje Hakkında
GearCheck; bilgisayar donanımları ve çevre birimlerine ilgi duyan kullanıcılar için geliştirilmiş, teknik detayların ve güncel verilerin kolayca incelenebildiği web tabanlı bir ekipman rehberi platformudur. Kullanıcılar donanımları kart veya tablo görünümünde karşılaştırabilir, anlık arama ve kategori filtreleriyle ürünleri daraltabilir, fiyata veya isme göre sıralayabilir, sisteme yeni ekipman verileri ekleyebilir, karanlık/aydınlık mod arasında geçiş yapabilir ve verilerini tarayıcıda kalıcı olarak yönetebilir.

## Canlı Önizleme
- **GitHub Pages:** [https://mertyesiloglu.github.io/GearCheck/](https://mertyesiloglu.github.io/GearCheck/)

## Kullanılan Teknolojiler ve Özellikler
- **HTML:** Semantik etiket yapısı (`header`, `nav`, `main`, `section`, `footer`, `table`, `form`) ve HTML girdi doğrulamaları.
- **CSS:** Herhangi bir harici CSS çerçevesi kullanılmadan sıfırdan oluşturulan özel stil yapısı (`css/stil.css`), Flexbox ve Grid düzeni (`flex-wrap` ile esnek kontrol çubuğu yerleşimi), merkezi `:root` renk değişkenleri, `[data-theme="dark"]` seçicisiyle karanlık mod desteği, evrensel kutu modeli sıfırlaması (`box-sizing: border-box`), birleştirilmiş form stilleri, tema uyumlu aksiyon butonları (`.duzenle-btn`, `.sil-btn`, `.tema-btn`), satır içi (inline) stiller yerine ayrıştırılmış yardımcı sınıflar (`.kart-gorsel`, `.tablo-gorsel`, `.kart-aksiyonlar`, `.bos-mesaj`) ve mobil uyumlu (responsive) mimari (`@media (max-width: 768px)`).
- **JavaScript:**
  - **Karanlık / Aydınlık Mod (Tema Yönetimi):** `document.documentElement.setAttribute("data-theme", "dark")` ile dinamik tema geçişi ve kullanıcı tercihinin `localStorage` (`tema` anahtarı) üzerinde kalıcı olarak saklanması.
  - **DOM Manipülasyonu ve Görünüm Geçişi:** Dinamik kart/tablo satırı oluşturma, `null` kontrollü (`if`) olay dinleyicileri ve `classList.toggle` ile tek tıkla görünüm değiştirme.
  - **Dinamik Arama, Filtreleme ve Sıralama:** Ekipman adı ve açıklamasında büyük-küçük harf duyarsız anlık arama (`input`, `filter`, `includes`), kategori bazlı filtreleme, Türkçe karakter uyumlu alfabetik sıralama (`localeCompare("tr")`), fiyata göre artan/azalan sıralama (`sort`) ve tek tıkla filtre sıfırlama.
  - **CRUD İşlemleri ve Güvenli Veri Kalıcılığı (`localStorage`):** `try/catch` korumalı `ekipmanlariGetir()` yardımcı fonksiyonu ile güvenli veri okuma; yeni ekipman ekleme (Create), listeleme (Read), `URLSearchParams` ile kayıt güncelleme (Update) ve onay mekanizmalı silme (Delete) işlemlerinin tarayıcı hafızasında kalıcı olarak yönetilmesi.
  - **Klavye Erişilebilirliği ve Modal Desteği:** Ekipman detay penceresinin kapatma butonu ve dış alana tıklamanın yanı sıra klavyeden `Escape` (ESC) tuşuyla kapatılabilmesi.
  - **Görsel Desteği ve Hata Yakalama:** Ön tanımlı ve kullanıcı eklemeli ekipman görsellerinin gösterimi; boş veya hatalı görsel bağlantılarında `onerror` ile otomatik varsayılan logo (`images/gear-check.svg`) atanması.
  - **Gelişmiş Form Doğrulama:** Zorunlu alan kontrollerinin yanı sıra karakter uzunluğu (2–50 karakter) ve sayısal fiyat aralığı (0–1.000.000 TL) doğrulamaları.

## Sayfa Yapısı (Site Haritası)
- `index.html`: Ana sayfa; karşılama alanı, hızlı erişim kartları ve öne çıkan ekipmanlar.
- `ekipmanlar.html`: Tüm donanım ve çevre birimlerinin dinamik arama, kategori filtresi, fiyat/isim sıralaması ve kart/tablo görünümü seçenekleriyle listelendiği ekipman sayfası.
- `ekipman-ekle.html`: Kullanıcıların sisteme yeni ekipman eklemesini veya mevcut kaydı güncellemesini sağlayan dinamik form sayfası.
- `hakkimda.html`: Projenin amacı, kullanılan teknolojiler ve geliştirici bilgileri.
- `iletisim.html`: İletişim formu ve geri bildirim alanı.

## Haftalık Gelişim Süreci
- **Hafta 1:** Proje konusunun belirlenmesi, temel üç sayfanın (`index.html`, `ekipmanlar.html`, `ekipman-ekle.html`) HTML5 iskeletinin kurgulanması ve başlangıç CSS düzenlemelerinin yapılması.
- **Hafta 2:** İki yeni sayfanın (`hakkimda.html`, `iletisim.html`) projeye eklenmesi, form ve tablo yapılarına detaylı CSS stillerinin uygulanması ve sayfaların mobil uyumlu (responsive) hale getirilmesi.
- **Hafta 3:** JavaScript entegrasyonuna başlanması, DOM erişimi ile form alanlarının kontrolü, girdi doğrulamaları (Form Validation) ve dinamik kullanıcı etkileşimlerinin kodlanması.
- **Hafta 4:** `localStorage` altyapısının kurulması ve form üzerinden girilen yeni ekipman verilerinin tarayıcı hafızasında saklanması.
- **Hafta 5:** Depolanan ekipman verilerinin dinamik olarak listelenmesi, kart ve tablo yapısında gösterilmesi ve arayüz güncellemelerinin yapılması.
- **Hafta 6:** Ekipman silme ve güncelleme (CRUD) işlevlerinin kodlanması, ekipman görsellerinin (fallback mekanizmasıyla) entegre edilmesi ve gelişmiş form doğrulama kontrollerinin tamamlanması.
- **Hafta 7:** `ekipmanlar.html` arayüzüne arama kutusu, kategori/sıralama seçim menüleri ve *Filtreleri Sıfırla* butonundan oluşan esnek kontrol panelinin eklenmesi; JavaScript ile anlık arama (`filter`, `includes`), kategori filtreleme, fiyat/isim sıralama (`sort`, `localeCompare`) ve filtre sıfırlama işlevlerinin kodlanması.
- **Hafta 8:** Proje geneli testler, tarayıcı uyumluluk kontrolleri, kapsamlı kod temizliği (refactoring) ile responsive ve performans iyileştirmeleri.
- **Hafta 9:** Tüm sayfalara `:root[data-theme="dark"]` ve `localStorage` tabanlı Karanlık/Aydınlık Mod özelliğinin eklenmesi, GitHub Pages üzerinden canlıya alma işleminin tamamlanması, `README.md` dokümantasyonunun güncellenmesi ve final sunum videosunun hazırlanması.

## Nasıl Çalıştırılır?
1. Depoyu bilgisayarınıza klonlayın:
   ```bash
   git clone [https://github.com/MertYesiloglu/GearCheck.git](https://github.com/MertYesiloglu/GearCheck.git)
2. İndirilen klasörü VS Code ile açın.
3. Güncel hafta klasörünün (Hafta09/) içindeki index.html dosyasına sağ tıklayıp Live Server eklentisi ile çalıştırın.

## Haftalık Videolar
- [Google Drive Klasörü](https://drive.google.com/drive/u/0/folders/13lvmR24jYgJmaZlDyqOd6hWodtV8rSSz)

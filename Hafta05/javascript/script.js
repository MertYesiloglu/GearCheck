const ekipmanFormu = document.getElementById("ekipmanFormu");
const ekipmanAdi = document.getElementById("ekipmanAdi");
const kategori = document.getElementById("kategori");
const fiyat = document.getElementById("fiyat");
const aciklama = document.getElementById("aciklama");
const karakterSayaci = document.getElementById("karakterSayaci");

if (ekipmanFormu) {
    ekipmanFormu.addEventListener("submit", function (e) {
        e.preventDefault();

        const adiDegeri = ekipmanAdi.value.trim();
        const kategoriDegeri = kategori.value;
        const fiyatDegeri = fiyat.value.trim();
        const aciklamaDegeri = aciklama.value.trim();

        if (adiDegeri === "" || fiyatDegeri === "" || kategoriDegeri === "") {
            alert("Lütfen tüm zorunlu alanları doldurun ve bir kategori seçin!");
            return;
        }

        if (isNaN(fiyatDegeri) || Number(fiyatDegeri) <= 0) {
            alert("Lütfen geçerli bir fiyat girin!");
            return;
        }

        const yeniEkipman = {
            id: Date.now(),
            ad: adiDegeri,
            fiyat: Number(fiyatDegeri),
            kategori: kategoriDegeri,
            aciklama: aciklamaDegeri || "Açıklama girilmedi."
        };

        const mevcutEkipmanlar = JSON.parse(localStorage.getItem("ekipmanlar")) || [];
        mevcutEkipmanlar.push(yeniEkipman);
        localStorage.setItem("ekipmanlar", JSON.stringify(mevcutEkipmanlar));

        alert("Ekipman başarıyla tarayıcı hafızasına kaydedildi!");
        ekipmanFormu.reset();

        karakterSayaci.textContent = "0 / 50 karakter";
        karakterSayaci.style.color = "#666";
    });
}

if (ekipmanAdi && karakterSayaci) {
    ekipmanAdi.addEventListener("input", function () {
        const uzunluk = ekipmanAdi.value.length;
        karakterSayaci.textContent = `${uzunluk} / 50 karakter`;

        if (uzunluk > 50) {
            karakterSayaci.style.color = "red";
            karakterSayaci.textContent = `${uzunluk} / 50 karakter (Çok uzun!)`;
        } else {
            karakterSayaci.style.color = "#666";
        }
    });
}

const ekipmanKartlari = document.getElementById("ekipmanKartlari");
const ekipmanTablosu = document.getElementById("ekipmanTablosu");
const tabloKapsayici = document.getElementById("tabloKapsayici");
const gorunumDegistirBtn = document.getElementById("gorunumDegistirBtn");

if (ekipmanKartlari && ekipmanTablosu) {
    const varsayilanEkipmanlar = [
        { id: 1, ad: "Logitech G403 Mouse", kategori: "mouse", fiyat: 1550, aciklama: "Kablosuz ergonomik oyuncu faresi." },
        { id: 2, ad: "HyperX Cloud 3 Wireless Kulaklık", kategori: "kulaklik", fiyat: 8243, aciklama: "Uzun pil ömürlü kablosuz oyuncu kulaklığı." },
        { id: 3, ad: "AMD Ryzen 7 7800X3D", kategori: "islemci", fiyat: 15499, aciklama: "3D V-Cache teknolojili oyun işlemcisi." },
        { id: 4, ad: "ASUS ROG Strix RTX 4070 Super", kategori: "ekran-karti", fiyat: 32800, aciklama: "Üç fanlı soğutmaya sahip ekran kartı." },
        { id: 5, ad: "Samsung 990 PRO 2TB NVMe SSD", kategori: "depolama", fiyat: 6750, aciklama: "7450 MB/sn okuma hızına sahip SSD." },
        { id: 6, ad: "Armaggeddon SMK-1C 60% Mechanical", kategori: "klavye", fiyat: 850, aciklama: "Kompakt %60 mekanik klavye." }
    ];

    let kayitliEkipmanlar = JSON.parse(localStorage.getItem("ekipmanlar")) || [];

    if (kayitliEkipmanlar.length === 0) {
        kayitliEkipmanlar = varsayilanEkipmanlar;
        localStorage.setItem("ekipmanlar", JSON.stringify(kayitliEkipmanlar));
    }

    const kategoriEtiketleri = {
        "mouse": "Mouse",
        "kulaklik": "Kulaklık",
        "klavye": "Klavye",
        "islemci": "İşlemci",
        "ekran-karti": "Ekran Kartı",
        "depolama": "Depolama",
        "diger": "Diğer"
    };

    const ekipmanSayisi = document.getElementById("ekipmanSayisi");
    const detayModal = document.getElementById("detayModal");
    const modalKapat = document.getElementById("modalKapat");
    const modalBaslik = document.getElementById("modalBaslik");
    const modalKategori = document.getElementById("modalKategori");
    const modalAciklama = document.getElementById("modalAciklama");
    const modalFiyat = document.getElementById("modalFiyat");

    if (ekipmanSayisi) {
        ekipmanSayisi.textContent = `Toplam ${kayitliEkipmanlar.length} ekipman listeleniyor`;
    }

    kayitliEkipmanlar.forEach(function (ekipman) {
        const gorunenKategori = kategoriEtiketleri[ekipman.kategori] || ekipman.kategori;
        const formatliFiyat = Number(ekipman.fiyat).toLocaleString("tr-TR") + " TL";
        const aciklamaMetni = ekipman.aciklama || "Açıklama girilmedi.";

        const kart = document.createElement("div");
        kart.className = "ekipman-karti";
        kart.innerHTML = `
            <div class="kart-ust">
                <span class="kategori-rozeti">${gorunenKategori}</span>
            </div>
            <h3>${ekipman.ad}</h3>
            <p class="kart-aciklama">${aciklamaMetni}</p>
            <div class="kart-alt">
                <span class="kart-fiyat">${formatliFiyat}</span>
                <button type="button" class="detay-btn">Detayları Gör</button>
            </div>
        `;

        const detayBtn = kart.querySelector(".detay-btn");
        detayBtn.addEventListener("click", function () {
            modalBaslik.textContent = ekipman.ad;
            modalKategori.textContent = gorunenKategori;
            modalAciklama.textContent = aciklamaMetni;
            modalFiyat.textContent = formatliFiyat;
            detayModal.classList.remove("gizli");
        });

        ekipmanKartlari.appendChild(kart);

        const yeniSatir = document.createElement("tr");
        yeniSatir.innerHTML = `
            <td><strong>${ekipman.ad}</strong></td>
            <td>${gorunenKategori}</td>
            <td>${aciklamaMetni}</td>
            <td>${formatliFiyat}</td>
        `;
        ekipmanTablosu.appendChild(yeniSatir);
    });

    gorunumDegistirBtn.addEventListener("click", function () {
        ekipmanKartlari.classList.toggle("gizli");
        tabloKapsayici.classList.toggle("gizli");

        if (tabloKapsayici.classList.contains("gizli")) {
            gorunumDegistirBtn.textContent = "Tablo Görünümüne Geç";
        } else {
            gorunumDegistirBtn.textContent = "Kart Görünümüne Geç";
        }
    });

    modalKapat.addEventListener("click", function () {
        detayModal.classList.add("gizli");
    });

    detayModal.addEventListener("click", function (e) {
        if (e.target === detayModal) {
            detayModal.classList.add("gizli");
        }
    });
}

const iletisimFormu = document.getElementById("iletisimformu");

if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", function (e) {
        e.preventDefault();

        const adSoyadDegeri = document.getElementById("adSoyad").value.trim();
        const epostaDegeri = document.getElementById("eposta").value.trim();
        const konuDegeri = document.getElementById("konu").value;
        const mesajDegeri = document.getElementById("mesaj").value.trim();

        if (adSoyadDegeri === "" || epostaDegeri === "" || mesajDegeri === "") {
            alert("Lütfen tüm alanları geçerli bilgilerle doldurun!");
            return;
        }

        const yeniMesaj = {
            id: Date.now(),
            adSoyad: adSoyadDegeri,
            eposta: epostaDegeri,
            konu: konuDegeri,
            mesaj: mesajDegeri,
            tarih: new Date().toLocaleString("tr-TR")
        };

        const mevcutMesajlar = JSON.parse(localStorage.getItem("iletisimMesajlari")) || [];
        mevcutMesajlar.push(yeniMesaj);
        localStorage.setItem("iletisimMesajlari", JSON.stringify(mevcutMesajlar));

        alert("Mesajınız başarıyla alındı ve tarayıcı hafızasına kaydedildi!");
        iletisimFormu.reset();
    });
}
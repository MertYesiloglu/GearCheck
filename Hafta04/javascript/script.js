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

const ekipmanTablosu = document.getElementById("ekipmanTablosu");

if (ekipmanTablosu) {
    const kayitliEkipmanlar = JSON.parse(localStorage.getItem("ekipmanlar")) || [];

    const kategoriEtiketleri = {
        "mouse": "Mouse",
        "kulaklik": "Kulaklık",
        "klavye": "Klavye",
        "islemci": "İşlemci",
        "ekran-karti": "Ekran Kartı",
        "diger": "Diğer"
    };

    kayitliEkipmanlar.forEach(function (ekipman) {
        const yeniSatir = document.createElement("tr");

        const gorunenKategori = kategoriEtiketleri[ekipman.kategori] || ekipman.kategori;
        const formatliFiyat = Number(ekipman.fiyat).toLocaleString("tr-TR") + " TL";

        yeniSatir.innerHTML = `
            <td>${ekipman.ad}</td>
            <td>${gorunenKategori}</td>
            <td>${formatliFiyat}</td>
        `;

        ekipmanTablosu.appendChild(yeniSatir);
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
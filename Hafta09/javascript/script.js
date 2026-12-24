const VARSAYILAN_GORSEL = "images/gear-check.svg";

function ekipmanlariGetir() {
    try {
        return JSON.parse(localStorage.getItem("ekipmanlar")) || [];
    } catch (e) {
        return [];
    }
}

const ekipmanFormu = document.getElementById("ekipmanFormu");
const ekipmanAdi = document.getElementById("ekipmanAdi");
const kategori = document.getElementById("kategori");
const fiyat = document.getElementById("fiyat");
const gorsel = document.getElementById("gorsel");
const aciklama = document.getElementById("aciklama");
const karakterSayaci = document.getElementById("karakterSayaci");

const urlParams = new URLSearchParams(window.location.search);
const duzenlenecekId = urlParams.get("duzenle");

if (ekipmanFormu) {
    let mevcutEkipmanlar = ekipmanlariGetir();

    if (duzenlenecekId) {
        const seciliEkipman = mevcutEkipmanlar.find(item => String(item.id) === String(duzenlenecekId));
        if (seciliEkipman) {
            document.getElementById("formBaslik").textContent = "Ekipman Bilgilerini Güncelle";
            document.getElementById("formAciklama").textContent = "Seçili donanımın bilgilerini düzenleyip kaydedebilirsiniz.";
            document.getElementById("kaydetBtn").textContent = "Değişiklikleri Kaydet";
            document.getElementById("iptalBtn").classList.remove("gizli");

            ekipmanAdi.value = seciliEkipman.ad;
            fiyat.value = seciliEkipman.fiyat;
            kategori.value = seciliEkipman.kategori;
            gorsel.value = seciliEkipman.gorsel === VARSAYILAN_GORSEL ? "" : (seciliEkipman.gorsel || "");
            aciklama.value = seciliEkipman.aciklama === "Açıklama girilmedi." ? "" : seciliEkipman.aciklama;

            if (karakterSayaci) {
                karakterSayaci.textContent = `${ekipmanAdi.value.length} / 50 karakter`;
            }
        }
    }

    ekipmanFormu.addEventListener("submit", function (e) {
        e.preventDefault();

        const adiDegeri = ekipmanAdi.value.trim();
        const kategoriDegeri = kategori.value;
        const fiyatDegeri = fiyat.value.trim();
        const gorselDegeri = gorsel.value.trim();
        const aciklamaDegeri = aciklama.value.trim();

        if (adiDegeri === "" || fiyatDegeri === "" || kategoriDegeri === "") {
            alert("Lütfen tüm zorunlu alanları doldurun ve bir kategori seçin!");
            return;
        }

        if (adiDegeri.length < 2 || adiDegeri.length > 50) {
            alert("Ekipman adı en az 2, en fazla 50 karakter olmalıdır!");
            return;
        }

        if (isNaN(fiyatDegeri) || Number(fiyatDegeri) <= 0 || Number(fiyatDegeri) > 1000000) {
            alert("Lütfen 0 ile 1.000.000 TL arasında geçerli bir fiyat girin!");
            return;
        }

        mevcutEkipmanlar = ekipmanlariGetir();

        if (duzenlenecekId) {
            const indeks = mevcutEkipmanlar.findIndex(item => String(item.id) === String(duzenlenecekId));
            if (indeks !== -1) {
                mevcutEkipmanlar[indeks] = {
                    ...mevcutEkipmanlar[indeks],
                    ad: adiDegeri,
                    fiyat: Number(fiyatDegeri),
                    kategori: kategoriDegeri,
                    gorsel: gorselDegeri || VARSAYILAN_GORSEL,
                    aciklama: aciklamaDegeri || "Açıklama girilmedi."
                };
                localStorage.setItem("ekipmanlar", JSON.stringify(mevcutEkipmanlar));
                alert("Ekipman bilgileri başarıyla güncellendi!");
                window.location.href = "ekipmanlar.html";
                return;
            }
        } else {
            const yeniEkipman = {
                id: Date.now(),
                ad: adiDegeri,
                fiyat: Number(fiyatDegeri),
                kategori: kategoriDegeri,
                gorsel: gorselDegeri || VARSAYILAN_GORSEL,
                aciklama: aciklamaDegeri || "Açıklama girilmedi."
            };

            mevcutEkipmanlar.push(yeniEkipman);
            localStorage.setItem("ekipmanlar", JSON.stringify(mevcutEkipmanlar));

            alert("Ekipman başarıyla tarayıcı hafızasına kaydedildi!");
            ekipmanFormu.reset();

            if (karakterSayaci) {
                karakterSayaci.textContent = "0 / 50 karakter";
                karakterSayaci.style.color = "#666";
            }
        }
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
        { id: 1, ad: "Logitech G403 Mouse", kategori: "mouse", fiyat: 1550, gorsel: "images/g403-hero-mouse-top-angle-black-gallery-1.png", aciklama: "Kablosuz ergonomik oyuncu faresi." },
        { id: 2, ad: "HyperX Cloud 3 Wireless Kulaklık", kategori: "kulaklik", fiyat: 8243, gorsel: "images/HyperX_Cloud_III_Wireless_Red_77Z46AA_main_1_M1614130.png", aciklama: "Uzun pil ömürlü kablosuz oyuncu kulaklığı." },
        { id: 3, ad: "AMD Ryzen 7 7800X3D", kategori: "islemci", fiyat: 15499, gorsel: "images/amd-ryzen-7-7800x3d-processor-8-cores-16-threads-50-ghz-max-boost-am5-socket-radeon-graphics-tray-3731401.png.webp", aciklama: "3D V-Cache teknolojili oyun işlemcisi." },
        { id: 4, ad: "ASUS ROG Strix RTX 4070 Super", kategori: "ekran-karti", fiyat: 32800, gorsel: "images/h732.png", aciklama: "Üç fanlı soğutmaya sahip ekran kartı." },
        { id: 5, ad: "Samsung 990 PRO 2TB NVMe SSD", kategori: "depolama", fiyat: 6750, gorsel: "images/mz-v9p2t0bw-3a33fe.png", aciklama: "7450 MB/sn okuma hızına sahip SSD." },
        { id: 6, ad: "Armaggeddon SMK-1C 60% Mechanical", kategori: "klavye", fiyat: 850, gorsel: "images/SMK-1C_WHITE_Side View copy-500x500.png", aciklama: "Kompakt %60 mekanik klavye." }
    ];

    let kayitliEkipmanlar = ekipmanlariGetir();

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

    const aramaKutusu = document.getElementById("aramaKutusu");
    const kategoriFiltre = document.getElementById("kategoriFiltre");
    const siralaSecimi = document.getElementById("siralaSecimi");
    const filtreSifirlaBtn = document.getElementById("filtreSifirlaBtn");

    const ekipmanSayisi = document.getElementById("ekipmanSayisi");
    const detayModal = document.getElementById("detayModal");
    const modalKapat = document.getElementById("modalKapat");
    const modalGorsel = document.getElementById("modalGorsel");
    const modalBaslik = document.getElementById("modalBaslik");
    const modalKategori = document.getElementById("modalKategori");
    const modalAciklama = document.getElementById("modalAciklama");
    const modalFiyat = document.getElementById("modalFiyat");

    function ekipmanSil(id, ad) {
        if (confirm(`"${ad}" adlı ekipmanı silmek istediğinize emin misiniz?`)) {
            kayitliEkipmanlar = kayitliEkipmanlar.filter(item => item.id !== id);
            localStorage.setItem("ekipmanlar", JSON.stringify(kayitliEkipmanlar));
            ekipmanlariListele();
        }
    }

    function ekipmanlariListele() {
        ekipmanKartlari.innerHTML = "";
        ekipmanTablosu.innerHTML = "";

        const aramaMetni = aramaKutusu ? aramaKutusu.value.trim().toLowerCase() : "";
        const seciliKategori = kategoriFiltre ? kategoriFiltre.value : "tumu";
        const seciliSiralama = siralaSecimi ? siralaSecimi.value : "varsayilan";

        let gosterilecekEkipmanlar = kayitliEkipmanlar.filter(function (ekipman) {
            const kategoriUyumu = seciliKategori === "tumu" || ekipman.kategori === seciliKategori;
            const adMetni = (ekipman.ad || "").toLowerCase();
            const aciklamaMetni = (ekipman.aciklama || "").toLowerCase();
            const aramaUyumu = aramaMetni === "" || adMetni.includes(aramaMetni) || aciklamaMetni.includes(aramaMetni);

            return kategoriUyumu && aramaUyumu;
        });

        if (seciliSiralama === "fiyat-artan") {
            gosterilecekEkipmanlar.sort((a, b) => Number(a.fiyat) - Number(b.fiyat));
        } else if (seciliSiralama === "fiyat-azalan") {
            gosterilecekEkipmanlar.sort((a, b) => Number(b.fiyat) - Number(a.fiyat));
        } else if (seciliSiralama === "isim-az") {
            gosterilecekEkipmanlar.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
        } else if (seciliSiralama === "isim-za") {
            gosterilecekEkipmanlar.sort((a, b) => b.ad.localeCompare(a.ad, "tr"));
        }

        if (ekipmanSayisi) {
            ekipmanSayisi.textContent = `Toplam ${gosterilecekEkipmanlar.length} ekipman listeleniyor`;
        }

        if (gosterilecekEkipmanlar.length === 0) {
            ekipmanKartlari.innerHTML = `<p class="bos-mesaj">Arama veya filtre kriterlerinize uygun ekipman bulunamadı.</p>`;
            ekipmanTablosu.innerHTML = `<tr><td colspan="6" class="bos-mesaj">Arama veya filtre kriterlerinize uygun ekipman bulunamadı.</td></tr>`;
            return;
        }

        gosterilecekEkipmanlar.forEach(function (ekipman) {
            const gorunenKategori = kategoriEtiketleri[ekipman.kategori] || ekipman.kategori;
            const formatliFiyat = Number(ekipman.fiyat).toLocaleString("tr-TR") + " TL";
            const aciklamaMetni = ekipman.aciklama || "Açıklama girilmedi.";
            const gorselYolu = ekipman.gorsel || VARSAYILAN_GORSEL;

            const kart = document.createElement("div");
            kart.className = "ekipman-karti";
            kart.innerHTML = `
                <div class="kart-ust">
                    <span class="kategori-rozeti">${gorunenKategori}</span>
                </div>
                <img class="kart-gorsel" src="${gorselYolu}" alt="${ekipman.ad}" onerror="this.onerror=null; this.src='${VARSAYILAN_GORSEL}';">
                <h3>${ekipman.ad}</h3>
                <p class="kart-aciklama">${aciklamaMetni}</p>
                <div class="kart-alt">
                    <span class="kart-fiyat">${formatliFiyat}</span>
                    <div class="kart-aksiyonlar">
                        <button type="button" class="detay-btn">Detayları Gör</button>
                        <button type="button" class="duzenle-btn">Düzenle</button>
                        <button type="button" class="sil-btn">Sil</button>
                    </div>
                </div>
            `;

            kart.querySelector(".detay-btn").addEventListener("click", function () {
                if (!detayModal) return;
                modalGorsel.src = gorselYolu;
                modalGorsel.onerror = function () { this.src = VARSAYILAN_GORSEL; };
                modalBaslik.textContent = ekipman.ad;
                modalKategori.textContent = gorunenKategori;
                modalAciklama.textContent = aciklamaMetni;
                modalFiyat.textContent = formatliFiyat;
                detayModal.classList.remove("gizli");
            });

            kart.querySelector(".duzenle-btn").addEventListener("click", function () {
                window.location.href = `ekipman-ekle.html?duzenle=${ekipman.id}`;
            });

            kart.querySelector(".sil-btn").addEventListener("click", function () {
                ekipmanSil(ekipman.id, ekipman.ad);
            });

            ekipmanKartlari.appendChild(kart);

            const yeniSatir = document.createElement("tr");
            yeniSatir.innerHTML = `
                <td><img class="tablo-gorsel" src="${gorselYolu}" alt="${ekipman.ad}" onerror="this.onerror=null; this.src='${VARSAYILAN_GORSEL}';"></td>
                <td><strong>${ekipman.ad}</strong></td>
                <td>${gorunenKategori}</td>
                <td>${aciklamaMetni}</td>
                <td>${formatliFiyat}</td>
                <td>
                    <div class="kart-aksiyonlar">
                        <button type="button" class="duzenle-btn">Düzenle</button>
                        <button type="button" class="sil-btn">Sil</button>
                    </div>
                </td>
            `;

            yeniSatir.querySelector(".duzenle-btn").addEventListener("click", function () {
                window.location.href = `ekipman-ekle.html?duzenle=${ekipman.id}`;
            });

            yeniSatir.querySelector(".sil-btn").addEventListener("click", function () {
                ekipmanSil(ekipman.id, ekipman.ad);
            });

            ekipmanTablosu.appendChild(yeniSatir);
        });
    }

    if (aramaKutusu) {
        aramaKutusu.addEventListener("input", ekipmanlariListele);
    }

    if (kategoriFiltre) {
        kategoriFiltre.addEventListener("change", ekipmanlariListele);
    }

    if (siralaSecimi) {
        siralaSecimi.addEventListener("change", ekipmanlariListele);
    }

    if (filtreSifirlaBtn) {
        filtreSifirlaBtn.addEventListener("click", function () {
            if (aramaKutusu) aramaKutusu.value = "";
            if (kategoriFiltre) kategoriFiltre.value = "tumu";
            if (siralaSecimi) siralaSecimi.value = "varsayilan";
            ekipmanlariListele();
        });
    }

    ekipmanlariListele();

    if (gorunumDegistirBtn && tabloKapsayici) {
        gorunumDegistirBtn.addEventListener("click", function () {
            ekipmanKartlari.classList.toggle("gizli");
            tabloKapsayici.classList.toggle("gizli");

            if (tabloKapsayici.classList.contains("gizli")) {
                gorunumDegistirBtn.textContent = "Tablo Görünümüne Geç";
            } else {
                gorunumDegistirBtn.textContent = "Kart Görünümüne Geç";
            }
        });
    }

    if (modalKapat && detayModal) {
        modalKapat.addEventListener("click", function () {
            detayModal.classList.add("gizli");
        });

        detayModal.addEventListener("click", function (e) {
            if (e.target === detayModal) {
                detayModal.classList.add("gizli");
            }
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !detayModal.classList.contains("gizli")) {
                detayModal.classList.add("gizli");
            }
        });
    }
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

const temaDegistirBtn = document.getElementById("temaDegistirBtn");

function temayiUygula(tema) {
    if (tema === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        if (temaDegistirBtn) temaDegistirBtn.textContent = "☀️ Aydınlık Mod";
    } else {
        document.documentElement.removeAttribute("data-theme");
        if (temaDegistirBtn) temaDegistirBtn.textContent = "🌙 Karanlık Mod";
    }
}

const kayitliTema = localStorage.getItem("tema");
if (kayitliTema === "dark") {
    temayiUygula("dark");
}

if (temaDegistirBtn) {
    temaDegistirBtn.addEventListener("click", function () {
        const karanlikMi = document.documentElement.getAttribute("data-theme") === "dark";
        const yeniTema = karanlikMi ? "light" : "dark";
        localStorage.setItem("tema", yeniTema);
        temayiUygula(yeniTema);
    });
}
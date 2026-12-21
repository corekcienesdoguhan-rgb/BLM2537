const temaDugmesi = document.querySelector("#tema");

temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("karanlik");

  if (document.body.classList.contains("karanlik")) {
    temaDugmesi.textContent = "Aydınlık";
  } else {
    temaDugmesi.textContent = "Karanlık";
  }
});

function kayitlariGetir() {
  const kayitliVeri = localStorage.getItem("vkiKayitlari");
  return kayitliVeri ? JSON.parse(kayitliVeri) : [];
}

function kayitlariKaydet(kayitlar) {
  localStorage.setItem("vkiKayitlari", JSON.stringify(kayitlar));
}

function kayitEkle(yeniKayit) {
  const kayitlar = kayitlariGetir();
  kayitlar.push(yeniKayit);
  kayitlariKaydet(kayitlar);
}

function vkiDurumHesapla(vki) {
  if (vki < 18.5) {
    return "Zayıf";
  } else if (vki <= 24.9) {
    return "Normal kilolu";
  } else if (vki <= 29.9) {
    return "Fazla kilolu";
  } else {
    return "Obezite (Uzman kontrolü önerilir)";
  }
}

function mesajGoster(kutu, alan, metin, hataMi) {
  kutu.classList.remove("gizli");
  if (hataMi) {
    kutu.classList.add("hata");
  } else {
    kutu.classList.remove("hata");
  }
  alan.textContent = metin;
}

function kayitSil(id) {
  const onay = confirm("Bu ölçüm kaydını silmek istediğinize emin misiniz?");
  if (!onay) {
    return;
  }

  const guncelKayitlar = kayitlariGetir().filter(function (kayit) {
    return kayit.id !== id;
  });

  kayitlariKaydet(guncelKayitlar);
  tabloyuGuncelle();
}

function kayitGuncelle(id) {
  const kayitlar = kayitlariGetir();
  const hedefKayit = kayitlar.find(function (kayit) {
    return kayit.id === id;
  });

  if (!hedefKayit) {
    return;
  }

  const yeniBoyGirisi = prompt("Yeni boy değerini (cm) girin:", hedefKayit.boy);
  if (yeniBoyGirisi === null) {
    return;
  }

  const yeniKiloGirisi = prompt("Yeni kilo değerini (kg) girin:", hedefKayit.kilo);
  if (yeniKiloGirisi === null) {
    return;
  }

  const yeniBoy = Number(yeniBoyGirisi);
  const yeniKilo = Number(yeniKiloGirisi);

  if (isNaN(yeniBoy) || isNaN(yeniKilo) || yeniBoy < 50 || yeniBoy > 250 || yeniKilo < 20 || yeniKilo > 300) {
    alert("Geçersiz giriş! Boy 50-250 cm, kilo 20-300 kg aralığında olmalıdır.");
    return;
  }

  const boyMetre = yeniBoy / 100;
  const yeniVki = yeniKilo / (boyMetre * boyMetre);

  hedefKayit.boy = yeniBoy;
  hedefKayit.kilo = yeniKilo;
  hedefKayit.vki = yeniVki.toFixed(2);
  hedefKayit.durum = vkiDurumHesapla(yeniVki);
  hedefKayit.tarih = new Date().toLocaleDateString("tr-TR");

  kayitlariKaydet(kayitlar);
  tabloyuGuncelle();
}

function tabloyuGuncelle() {
  const gecmisTabloGovdesi = document.querySelector("#gecmisTabloGovdesi");
  if (!gecmisTabloGovdesi) {
    return;
  }

  const kayitlar = kayitlariGetir();
  const kayitYokMesaji = document.querySelector("#kayit-yok-mesaji");
  const tabloKutu = document.querySelector("#gecmis-tablo-kutu");

  gecmisTabloGovdesi.innerHTML = "";

  if (kayitlar.length === 0) {
    kayitYokMesaji.classList.remove("gizli");
    tabloKutu.classList.add("gizli");
    return;
  }

  kayitYokMesaji.classList.add("gizli");
  tabloKutu.classList.remove("gizli");

  for (let i = kayitlar.length - 1; i >= 0; i--) {
    const kayit = kayitlar[i];
    const satir = document.createElement("tr");

    satir.innerHTML =
      "<td>" + kayit.tarih + "</td>" +
      "<td>" + kayit.cinsiyet + "</td>" +
      "<td>" + kayit.boy + "</td>" +
      "<td>" + kayit.kilo + "</td>" +
      "<td><strong>" + kayit.vki + "</strong></td>" +
      "<td>" + kayit.durum + "</td>" +
      "<td class='islem-hucre'>" +
        "<button type='button' class='islem-btn' onclick='kayitGuncelle(" + kayit.id + ")'>Düzenle</button>" +
        "<button type='button' class='islem-btn sil-btn' onclick='kayitSil(" + kayit.id + ")'>Sil</button>" +
      "</td>";

    gecmisTabloGovdesi.appendChild(satir);
  }
}

const vkiForm = document.querySelector("#vkiForm");

if (vkiForm) {
  vkiForm.addEventListener("submit", function (olay) {
    olay.preventDefault();

    const boyCm = Number(document.querySelector("#boy").value);
    const kilo = Number(document.querySelector("#kilo").value);
    const cinsiyet = document.querySelector('input[name="cinsiyet"]:checked').value;

    const sonucKutusu = document.querySelector("#vki-sonuc");
    const degerYazisi = document.querySelector("#vki-deger");
    const mesajYazisi = document.querySelector("#vki-mesaj");

    if (isNaN(boyCm) || isNaN(kilo) || boyCm < 50 || boyCm > 250 || kilo < 20 || kilo > 300) {
      degerYazisi.textContent = "Geçersiz Giriş";
      mesajGoster(
        sonucKutusu,
        mesajYazisi,
        "Lütfen boy için 50-250 cm, kilo için 20-300 kg aralığında değer girin.",
        true
      );
      return;
    }

    const boyMetre = boyCm / 100;
    const vki = kilo / (boyMetre * boyMetre);
    const minKilo = 18.5 * boyMetre * boyMetre;
    const maxKilo = 24.9 * boyMetre * boyMetre;
    const durum = vkiDurumHesapla(vki);
    const cinsiyetMetni = cinsiyet === "kadin" ? "Kadın" : "Erkek";

    const olcumKaydi = {
      id: Date.now(),
      tarih: new Date().toLocaleDateString("tr-TR"),
      cinsiyet: cinsiyetMetni,
      boy: boyCm,
      kilo: kilo,
      vki: vki.toFixed(2),
      durum: durum
    };
    kayitEkle(olcumKaydi);

    degerYazisi.textContent = vki.toFixed(2) + " kg/m² (" + durum + ")";
    mesajGoster(
      sonucKutusu,
      mesajYazisi,
      cinsiyetMetni + " birey için ideal kilo aralığınız: " + minKilo.toFixed(1) + " kg - " + maxKilo.toFixed(1) + " kg. Ölçüm geçmişe kaydedildi.",
      false
    );
  });
}

tabloyuGuncelle();

const iletisimForm = document.querySelector("#iletisimForm");

if (iletisimForm) {
  iletisimForm.addEventListener("submit", function (olay) {
    olay.preventDefault();

    const adSoyad = document.querySelector("#adSoyad").value.trim();
    const eposta = document.querySelector("#eposta").value.trim();
    const mesaj = document.querySelector("#mesaj").value.trim();

    const sonucKutusu = document.querySelector("#iletisim-sonuc");
    const mesajAlani = document.querySelector("#iletisim-mesaj");

    const epostaRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (adSoyad.length < 3) {
      mesajGoster(sonucKutusu, mesajAlani, "Lütfen en az 3 karakterden oluşan geçerli bir ad soyad girin.", true);
      return;
    }

    if (!epostaRegex.test(eposta)) {
      mesajGoster(sonucKutusu, mesajAlani, "Lütfen geçerli bir e-posta adresi girin (örnek: ad@alanadi.com).", true);
      return;
    }

    if (mesaj.length < 10) {
      mesajGoster(sonucKutusu, mesajAlani, "Mesajınız en az 10 karakter uzunluğunda olmalıdır.", true);
      return;
    }

    mesajGoster(sonucKutusu, mesajAlani, "Teşekkürler " + adSoyad + ", mesajınız başarıyla alındı.", false);
    iletisimForm.reset();
  });
}
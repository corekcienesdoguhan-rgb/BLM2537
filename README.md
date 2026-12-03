# 🏋️‍♂️ Spor ve Sağlık Dünyası (BLM2537 Web Projesi)

Bu depo, Ankara Üniversitesi Bilgisayar Mühendisliği **BLM2537 Ağ Tabanlı Programlama** dersi kapsamında geliştirilen **Spor ve Sağlık Dünyası** web uygulamasının kaynak kodlarını, haftalık geliştirme günlüğünü ve tanıtım videolarını içermektedir.

---

## 📁 Proje Dosya Yapısı

* `index.html` — Ana sayfa, semantik HTML5 iskeleti ve yönlendirme kartları
* `dersler.html` — Vücut Kitle İndeksi (VKİ) hesaplama aracı ve WHO referans tablosu
* `programlar.html` — Yağ yakımı, kas kazanımı ve genel form egzersiz/beslenme planları
* `iletisim.html` — Doğrulamalı iletişim ve geri bildirim formu
* `css/stil.css` — CSS değişkenleri (`:root`), Flexbox yerleşimi, responsive tasarım ve karanlık mod stilleri
* `js/uygulama.js` — VKİ hesaplama motoru, form doğrulama kontrolleri ve tema değiştirici

---

## 📅 Haftalık Geliştirme Günlüğü & Yapılan Çalışmalar

### 1. Hafta — Proje Planlaması ve Ana Sayfa İskeleti
* **Yapılanlar:** Proje konusu belirlendi; klasör mimarisi (`css/`, `js/`, `img/`) oluşturuldu. `index.html` dosyasında semantik HTML5 etiketleri (`<header>`, `<main>`, `<section>`, `<footer>`) ve ortak gezinme menüsü (`<nav>`) kurgulandı.
* **Video & Anlatım:** Proje amacının, klasör yapısının ve semantik HTML5 etiketlerinin tanıtımı yapıldı.

### 2. Hafta — Temel CSS Tasarımı ve Mobil Uyumluluk (Responsive)
* **Yapılanlar:** `css/stil.css` içerisinde `box-sizing: border-box` sıfırlaması ve `:root` renk değişkenleri tanımlandı. Flexbox (`display: flex`) ile üst menü ve yönlendirme kartları hizalandı; `@media (max-width: 600px)` ile mobil görünüm eklendi.
* **Video & Anlatım:** Kutu modeli (Box Model), Flexbox hizalama mantığı ve responsive kırılım noktaları kod üzerinden anlatıldı.

### 3. Hafta — VKİ Hesaplama Formu ve Referans Tablosu (`dersler.html`)
* **Yapılanlar:** Boy ve kilo girişlerini alan `#vkiForm` yapısı ile `<caption>`, `<thead>`, `<tbody>`, `<tfoot>` (`colspan="2"`) etiketlerini içeren semantik VKİ değer tablosu oluşturuldu. Tabloya mobil yatay kaydırma ve zebra satır efekti eklendi.
* **Video & Anlatım:** Semantik tablo etiketlerinin görevleri ve form erişilebilirlik (`label`–`input` eşleşmesi) detayları açıklandı. *(Bkz: 3. Hafta Ödev Sunum Videosu)*

### 4. Hafta — JavaScript Motoru, Form Doğrulama ve Karanlık Mod (`uygulama.js`)
* **Yapılanlar:** `uygulama.js` içinde VKİ hesaplama algoritması ($\text{kilo} / \text{boy}^2$), `parseFloat()` dönüşümleri, `isNaN` ve sınır kontrolleri (`50–250 cm`, `20–300 kg`) kodlandı. Sağ üstteki tema düğmesi ile `body.karanlik` sınıfını açıp kapatan gece/gündüz modu eklendi.
* **Video & Anlatım:** `preventDefault()` mantığı, hata yakalama akışı ve CSS değişkenleriyle karanlık mod geçişi canlı olarak gösterildi.

### 5. Hafta — Programlar, İletişim Sayfaları ve Proje Bütünleştirme
* **Yapılanlar:** Bağımsız `<article class="kart">` bloklarıyla `programlar.html` sayfası; radyo butonları (`name="cinsiyet"`), `<select>` ve `<textarea>` içeren `iletisim.html` sayfası tamamlandı. İletişim formuna `.trim()` ve `@` doğrulaması entegre edilerek 4 sayfa ortak menü altında birleştirildi.
* **Video & Anlatım:** Tüm sayfaların uçtan uca çalışma demosu ve çok sayfalı projede tek JavaScript dosyasının hatasız yönetimi anlatıldı.

---

## 🎥 Proje Tanıtım ve Kod İnceleme Videoları

* **3. Hafta Ödev Sunumu (VKİ Formu & Semantik Tablo):** [Video Linkini Buraya Yapıştır]
* **Genel Proje Tanıtımı & Kod İncelemesi (Tüm Sayfalar, CSS & JS):** [Video Linkini Buraya Yapıştır]

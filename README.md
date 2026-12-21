# 🏋️‍♂️ Spor ve Sağlık Dünyası (BLM2537 Web Projesi)
Bu depo, Ankara Üniversitesi Bilgisayar Mühendisliği BLM2537 Ağ Tabanlı Programlama dersi kapsamında geliştirilen **Spor ve Sağlık Dünyası** web uygulamasının kaynak kodlarını, haftalık geliştirme günlüğünü ve tanıtım videolarını içermektedir.

## 📁 Proje Dosya Yapısı
- `index.html` — Ana sayfa, semantik HTML5 iskeleti ve yönlendirme kartları
- `dersler.html` — Vücut Kitle İndeksi (VKİ) hesaplama aracı ve WHO referans tablosu
- `gecmis.html` — Kullanıcının önceki VKİ ölçümlerini görüntülediği, düzenleyip silebildiği dinamik CRUD paneli
- `programlar.html` — Yağ yakımı, kas kazanımı ve genel form egzersiz/beslenme planları
- `iletisim.html` — Regex doğrulamalı iletişim ve geri bildirim formu
- `css/stil.css` — CSS değişkenleri (:root), Flexbox yerleşimi, tablet/mobil responsive tasarım ve karanlık mod stilleri
- `js/uygulama.js` — VKİ hesaplama motoru, localStorage CRUD yönetimi (Create, Read, Update, Delete), Regex form doğrulama kontrolleri ve tema değiştirici

## 📅 Haftalık Geliştirme Günlüğü & Yapılan Çalışmalar

### 1. Hafta — Proje Planlaması ve Ana Sayfa İskeleti
- **Yapılanlar:** Proje konusu belirlendi; klasör mimarisi (`css/`, `js/`, `img/`) oluşturuldu. `index.html` dosyasında semantik HTML5 etiketleri (`<header>`, `<main>`, `<section>`, `<footer>`) ve ortak gezinme menüsü (`<nav>`) kurgulandı.
- **Video & Anlatım:** Proje amacının, klasör yapısının ve semantik HTML5 etiketlerinin tanıtımı yapıldı.

### 2. Hafta — Temel CSS Tasarımı ve Mobil Uyumluluk (Responsive)
- **Yapılanlar:** `css/stil.css` içerisinde `box-sizing: border-box` sıfırlaması ve `:root` renk değişkenleri tanımlandı. Flexbox (`display: flex`) ile üst menü ve yönlendirme kartları hizalandı; `@media (max-width: 600px)` ile mobil görünüm eklendi.
- **Video & Anlatım:** Kutu modeli (Box Model), Flexbox hizalama mantığı ve responsive kırılım noktaları kod üzerinden anlatıldı.

### 3. Hafta — VKİ Hesaplama Formu ve Referans Tablosu (`dersler.html`)
- **Yapılanlar:** Boy ve kilo girişlerini alan `#vkiForm` yapısı ile `<caption>`, `<thead>`, `<tbody>`, `<tfoot>` (`colspan="2"`) etiketlerini içeren semantik VKİ değer tablosu oluşturuldu. Tabloya mobil yatay kaydırma ve zebra satır efekti eklendi.
- **Video & Anlatım:** Semantik tablo etiketlerinin görevleri ve form erişilebilirlik (label–input eşleşmesi) detayları açıklandı.

### 4. Hafta — JavaScript Motoru, Form Doğrulama ve Karanlık Mod (`uygulama.js`)
- **Yapılanlar:** `uygulama.js` içinde VKİ hesaplama algoritması (kilo/boy²), `Number()` dönüşümleri ve sınır kontrolleri (50–250 cm, 20–300 kg) kodlandı. Sağ üstteki tema düğmesi ile `body.karanlik` sınıfını açıp kapatan gece/gündüz modu eklendi.
- **Video & Anlatım:** `preventDefault()` mantığı, hata yakalama akışı ve CSS değişkenleriyle karanlık mod geçişi canlı olarak gösterildi.

### 5. Hafta — Programlar, İletişim Sayfaları ve Proje Bütünleştirme
- **Yapılanlar:** Bağımsız `<article class="kart">` bloklarıyla `programlar.html` sayfası; radyo butonları (`name="cinsiyet"`), `<select>` ve `<textarea>` içeren `iletisim.html` sayfası tamamlandı. İletişim formuna `.trim()` ve boş alan doğrulaması entegre edilerek sayfalar ortak menü altında birleştirildi.
- **Video & Anlatım:** Tüm sayfaların uçtan uca çalışma demosu ve çok sayfalı projede tek JavaScript dosyasının hatasız yönetimi anlatıldı.

### 6. Hafta — Geçmiş Kayıtlar Sayfası ve `localStorage` Entegrasyonu (`gecmis.html`)
- **Yapılanlar:** Kullanıcının ölçüm geçmişini takip edebileceği `gecmis.html` sayfası oluşturuldu ve tüm sayfalardaki `<nav>` menüsü güncellendi. `uygulama.js` içerisinde `JSON.stringify()` ve `JSON.parse()` kullanılarak VKİ ölçüm sonuçlarının tarayıcı hafızasına (`localStorage`) kaydedilmesi (Create) ve `document.createElement("tr")` DOM manipülasyonu ile tabloda dinamik olarak listelenmesi (Read) sağlandı.
- **Video & Anlatım:** `localStorage` veri okuma/yazma fonksiyonları, benzersiz ID (`Date.now()`) oluşturma mantığı ve geçmiş tablosunun dinamik render süreci kod üzerinden anlatıldı.

### 7. Hafta — Kayıt Güncelleme (Update) ve Silme (Delete) İşlemleri
- **Yapılanlar:** `gecmis.html` tablosuna **İşlemler** sütunu eklenerek her kayıt satırına **Düzenle** ve **Sil** butonları bağlandı. `uygulama.js` içerisinde `filter()` metodu ve `confirm()` onayı ile çalışan `kayitSil(id)` (Delete) fonksiyonu; `find()` metodu, `prompt()` girdileri ve yeniden VKİ hesaplama mantığıyla çalışan `kayitGuncelle(id)` (Update) fonksiyonu kodlanarak tam kapsamlı CRUD işlevselliği tamamlandı.
- **Video & Anlatım:** Silme ve güncelleme fonksiyonlarının `id` üzerinden veri eşleştirme mantığı, girdi doğrulama kontrolleri ve canlı CRUD testleri gösterildi.

### 8. Hafta — Responsive İyileştirmeler, Regex Doğrulama ve Kod Temizliği
- **Yapılanlar:** `css/stil.css` dosyasına tablet ekranlar için `@media (max-width: 768px)` kırılımı, tablo içi butonların mobilde alt alta kırılmasını önleyen `.islem-hucre` (`white-space: nowrap`) sınıfı, `-webkit-overflow-scrolling: touch` kaydırma iyileştirmesi ve karanlık mod hata kutusu kontrast renkleri eklendi. `js/uygulama.js` içerisinde iletişim formuna standart e-posta **Regex** (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), minimum 3 karakter ad soyad ve minimum 10 karakter mesaj kontrolü entegre edildi. Tekrarlayan uyarı/başarı kodları ortak `mesajGoster()` fonksiyonunda toplanarak kod temizliği yapıldı.
- **Video & Anlatım:** Tablet/mobil kırılım noktaları, Regex test akışı, `mesajGoster()` yardımcı fonksiyonu ve tarayıcı geliştirici araçlarıyla (F12) responsive canlı testi gösterildi.

## 🎥 Proje Tanıtım ve Kod İnceleme Videoları
- **3. Hafta Ödev Sunumu (VKİ Formu & Semantik Tablo):** 
- **6. Hafta Geliştirme Sunumu (`gecmis.html` & `localStorage`):** 
- **7. Hafta Geliştirme Sunumu (Tam CRUD: Update & Delete):** [Video Linkini Buraya Yapıştır]
- **8. Hafta Geliştirme Sunumu (Responsive, Regex & Kod Temizliği):** [Video Linkini Buraya Yapıştır]
- **Genel Proje Tanıtımı & Kod İncelemesi (Tüm Sayfalar, CSS & JS):** [Video Linkini Buraya Yapıştır]

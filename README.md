# Efelearn

Online eğitim ve sertifika platformu için hazırlanmış, mobil uyumlu bir web sitesi. Kocaeli Üniversitesi **TBL303 Web Tasarımı** dersi projesi olarak geliştirildi.

**Canlı site:** https://ganiefeharputlu.github.io/elearn-web-projesi/

![Ana sayfa](docs/ana-sayfa.png)

## Ne var?

- **Ana sayfa:** otomatik ilerleyen slider (tıklayınca eğitim detayı), eğitim kartları, sayaçlar ve son 5 duyuru
- **Eğitimlerimiz:** kategori, seviye ve arama ile filtrelenen liste, her eğitim için detay sayfası
- **Birimlerimiz:** Eğitmen Kadrosu, Sertifika Birimi, Kariyer Merkezi
- **Duyurular:** en yeniden eskiye sıralı liste, tıklayınca açılan pencere (ek dosya dahil)
- **Sayılarla Efelearn:** 6 grafik ve animasyonlu sayaçlar
- **Hakkımızda, Misyon-Vizyon, İletişim:** İletişim sayfasında Google Harita ve şikayet/öneri formu
- **Kayıt Talebi:** eğitim seçip talep oluşturma formu
- **Yönetim paneli:** duyuru, eğitim ve mesaj yönetimi (aşağıda)
- Telefon, tablet ve bilgisayarda çalışır; klavye ile gezilebilir

| Sayılarla Efelearn | Yönetim paneli | Mobil |
|---|---|---|
| ![Sayılarla Efelearn](docs/sayilarla.png) | ![Yönetim paneli](docs/admin-paneli.png) | <img src="docs/mobil.png" width="160" alt="Mobil görünüm"> |

## Yönetim paneli

Siteden panele bağlantı yoktur. Adres çubuğunda sitenin adresinin sonuna `admin.html` yazılır.

- Demo giriş: kullanıcı adı `admin`, şifre `admin123`
- Duyuru ekleme/düzenleme/silme (PDF, Word veya resim eki koyulabilir, dosya başına en fazla 1,5 MB)
- Eğitim ekleme/düzenleme/silme ("Slider'da göster" ile ana sayfa slider'ına eklenir)
- Formlardan gelen mesajları okuma, yanıtlama, silme

> Sunucu kodu yazılmadığı için veriler tarayıcının `localStorage` alanında tutulur. Yani yapılan değişiklikler yalnızca o tarayıcıda görünür. Giriş ekranı da demo amaçlıdır, gerçek bir güvenlik sağlamaz.

## Formlar

Şikayet/öneri ve kayıt talebi formları, mesajı yönetim paneline kaydeder ve kullanıcının e-posta uygulamasını hazır doldurulmuş şekilde müşteri ilişkileri adresiyle açar (`mailto:`). E-posta, kullanıcı gönder düğmesine basınca gider.

## Kullanılan teknolojiler

HTML, CSS, JavaScript, [Bootstrap 4](https://getbootstrap.com/docs/4.6/), jQuery, Owl Carousel, [Chart.js](https://www.chartjs.org/), Font Awesome 4.7, Google Haritalar (gömme), Poppins yazı tipi.

## Klasör yapısı

| Yol | İçerik |
|---|---|
| `index.html`, `courses.html`, `course.html`, `units.html`, `announcements.html`, `stats.html`, `about.html`, `mission.html`, `contact.html`, `kayit.html` | Sayfalar |
| `admin.html`, `admin/` | Yönetim paneli |
| `js/data.js` | Örnek veriler ve veri deposu |
| `js/layout.js` | Tüm sayfalarda ortak üst ve alt kısım |
| `js/app.js` | Sayfaların çalışma mantığı |
| `styles/theme.css` | Renkler, yazı tipi ve diğer özel stiller |
| `images/`, `docs/` | Görseller ve README ekran görüntüleri |

## Yerelde çalıştırma

`index.html` dosyasını açmak yeterlidir. Harita ve grafikler internetten yüklendiği için internet gerekir. Sunucu ile açmak isterseniz:

```
npx http-server
```

## Notlar

- Kurum adı, adres, telefon, e-posta, eğitmenler, fiyatlar ve istatistik rakamları **kurgusaldır**. Sitedeki örnek bilgiler `js/data.js` içindeki `SITE` bölümünden değiştirilebilir.
- Site statik dosyalardan oluştuğu için GitHub Pages'te yayınlanmıştır.

## Şablon ve lisans

Tasarım, ThemeWagon'daki **Elearn - Free Bootstrap 4 Education Website Template** (Colorlib, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)) şablonu üzerine kurulmuştur: https://themewagon.com/themes/free-bootstrap-4-html5-education-website-template-elearn/

Hazırlayan: Gani Efe Harputlu

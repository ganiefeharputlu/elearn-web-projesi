# Efelearn - Online Eğitim ve Sertifika Platformu

TBL303 Web Tasarımı dersi projesi. Şablon: **Elearn - Free Bootstrap 4 Education Website Template** (ThemeWagon / Colorlib, CC BY 3.0).
https://themewagon.com/themes/free-bootstrap-4-html5-education-website-template-elearn/

## Yapı
| Dosya | Görev |
|---|---|
| `index.html` | Ana sayfa: otomatik slider (3 öne çıkan eğitim), eğitim kataloğu, 5 duyuru (modal), "Daha Fazla" |
| `courses.html`, `course.html` | Eğitim listesi (kategori/arama/seviye filtresi) ve detay (özellik, açıklama, ücret, görsel) |
| `announcements.html` | Tüm duyurular, en yeniden eskiye |
| `units.html?u=...` | Birimlerimiz (Eğitmen Kadrosu, Sertifika Birimi, Kariyer Merkezi) |
| `about.html`, `mission.html`, `contact.html` | Hakkımızda, Misyon-Vizyon, İletişim (Google Harita + şikayet/öneri formu) |
| `stats.html` | "Sayılarla Efelearn": Chart.js ile 6 grafik + sayaçlar |
| `admin/` | Yönetim paneli: giriş, panel (grafikler), duyurular (PDF/Word/resim eki), eğitimler, mesajlar |
| `js/data.js` | Örnek veri + localStorage deposu (sunucu kodu yok) |
| `js/layout.js` | Tüm sayfalarda aynı header/footer |
| `js/app.js` | Sayfa mantığı |
| `styles/theme.css` | Kimliğe özel renk, tipografi, bileşenler, erişilebilirlik |

## Yönetim paneli
Siteden admin paneline bağlantı yoktur; adres çubuğuna `…/admin.html` yazılarak girilir (giriş ekranına yönlendirir). Demo hesap: kullanıcı adı `admin`, şifre `admin123`.
Panel sunucusuzdur: kayıtlar tarayıcının `localStorage` alanına yazılır, bu yüzden değişiklikler yalnızca o tarayıcıda görünür.
Eklenen dosyalar (dosya başına en fazla 1,5 MB) Base64 olarak saklanır.

## Yerelde çalıştırma
Bir statik sunucu yeterlidir (ör. `npx http-server`). `file://` ile de açılır, ancak harita ve grafikler internet gerektirir.

## Yayına alma
Klasörün tamamı statik dosyalardır: GitHub Pages, Netlify veya herhangi bir statik barındırmaya yüklenebilir.

## Notlar
- Grafikler Chart.js'i CDN'den yükler (`cdn.jsdelivr.net`).
- İletişim formu, kaydı panele ekler ve kullanıcının e-posta uygulamasını müşteri ilişkileri adresine (`js/data.js` içindeki `crmEmail`) açar.
- Adres, telefon ve e-posta örnek değerlerdir; `js/data.js` içindeki `SITE` nesnesinden değiştirilir.
- Slider görselleri şablonla gelen örnek görsellerdir; kendi görsellerinizle `images/` içinde değiştirin.

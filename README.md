# ForgePixel — Dijital Oyun Varlığı Paylaşım Platformu

**Kocaeli Üniversitesi — Teknoloji Fakültesi — Bilişim Sistemleri Mühendisliği**  
**Ders:** TBL303 Web Tasarımı (2026–2027 Güz Dönemi)  
**Hazırlayan:** Ömer Koçman (241307072)

ForgePixel, oyun geliştiricileri için 3D modeller, 2D arayüz kitleri, ses/müzik arşivleri ve VFX/shader paketlerinin paylaşıldığı, filtrelenebildiği ve yönetilebildiği responsive bir web uygulamasıdır. Arayüz tarafında **Minimal Free React** şablonu temel alınarak mağaza vitrini ve ayrı yönetim paneli mimarisi üzerine baştan özelleştirilmiştir.

---

## Canlı Bağlantılar

- **Canlı Web Uygulaması (Vercel):** https://material-kit-react-main-iota.vercel.app
- **Proje Testi & İster Rehberi:** https://material-kit-react-main-iota.vercel.app/proje-testi
- **Backend API (Render):** https://forgepixel-api.onrender.com
- **API Swagger Dokümantasyonu:** https://forgepixel-api.onrender.com/swagger
- **Backend Kaynak Kodu:** https://github.com/omerkocman/game-asset-hub-backend

---

## Ekran Görüntüleri

### Ana Sayfa Vitrini & Otomatik Slider
![ForgePixel Ana Sayfa](docs/screenshots/ana-sayfa.png)

### Sayılarla ForgePixel (Etkileşimli Grafikler)
![Sayılarla ForgePixel](docs/screenshots/sayilarla-platform.png)

### Yönetim Paneli — Duyuru & Çoklu Dosya Yükleme
![Yönetim Paneli](docs/screenshots/admin-panel.png)

---

## Proje İsterleri Karşılama Özeti

| İster | Uygulama Detayı | Sayfa |
| --- | --- | --- |
| **Responsive Tasarım** | Masaüstü, tablet ve mobil görünüm uyumlu MUI grid yapısı ve mobil çekmece menü (`NavMobile`). | Tüm sayfalar |
| **Otomatik Slider & Ürün Detay** | Ana sayfada otomatik ilerleyen tıklanabilir vitrin slider'ı; tıklanınca çoklu galeri, sağ/sol geçiş okları, özellikler, fiyat ve satın alma/indirme akışı açılır. | `/`, `/assets/detail/:slug` |
| **Duyurular & Modal Önizleme** | Ana sayfada en az 5 güncel duyuru listelenir. Tıklandığında sayfa içi modalda metin ve PDF/Word/Görsel ekleri görüntülenir. | `/#duyurular` |
| **Daha Fazla & Tarih Sıralaması** | Tüm duyuruların yer aldığı arşivde `En Yeni` / `En Eski` sıralama, tarih aralığı, kategori ve dosya tipi filtreleri bulunur. | `/announcements` |
| **Menü & Alt Menü Hiyerarşisi** | `Assetler` (`Tümü`, `3D Modeller`, `2D Assetler`, `Ses & Müzik`, `VFX`) ve `Birimlerimiz` alt menüleri; `Hakkımızda`, `Misyon-Vizyon`, `Sayılarla Platform` ve `İletişim` tek tıklamayla açılır. | Üst menü & mobil menü |
| **İletişim, Harita & Form** | Gömülü Google Harita konumu, iletişim bilgileri ve yönetici paneline düşen Şikayet/Öneri formu. | `/contact` |
| **Sabit Header & Footer** | Tüm vitrin sayfalarında yapışkan üst bar, canlı arama, üst duyuru şeridi ve iletişim/tasarımcı bilgilerini içeren alt bilgi. | Tüm vitrin sayfaları |
| **Sayılarla Platform** | Herkese açık `/stats` sayfasında dönem filtreli KPI kartları, çoklu kategori karşılaştırmalı ApexCharts grafikleri (Pasta, Çubuk, Alan, Radar) ve özet tablo. | `/stats` |
| **Yönetim Paneli (Admin)** | Vitrinden bağımsız `DashboardLayout` sol menüsü ile Yönetim Özeti, Asset & Slider Yönetimi, PDF/Word/Resim ekli Duyuru Yönetimi, Üst Şerit Duyuruları ve Şikayet/Öneri inceleme-yanıtlama ekranı. | `/admin` |

---

## Eklenen Ek Özellikler

- **Proje Testi / İster Rehberi (`/proje-testi`):** Sunum sırasında tüm proje isterlerine tek tıkla gidip kontrol edebilmek için tamamlanma çubuklu ve işaretlenebilir kontrol listesi.
- **Canlı Arama & Sonsuz Kaydırma (Infinite Scroll):** Üst bardan anlık arama ve `/assets` kataloğunda aşağı indikçe otomatik yüklenen paket listesi.
- **Üretici Profili & Kişisel İstatistikler (`/profile`, `/settings`):** Giriş yapan kullanıcıların kendi paylaştığı paketleri yönetmesi, paketlerine özel grafikleri görmesi, dosya eklediğinde uzantı ve boyutu otomatik algılayan yükleyici ve aranabilir ilgi alanı etiketleri.
- **Sahip Olduklarım & Kaydedilenler (`/my-assets`, `/saved-assets`):** Satın alınan veya indirilen paketler ile favoriye eklenen paketlerin ayrı takibi.
- **ASP.NET Core 8 + SQLite Backend & Test İzolasyonu:** Başlangıç verileri canlı API'den çekilir; ziyaretçilerin test sırasında yaptığı silme/düzenleme işlemleri diğer kullanıcıları etkilememesi için tarayıcıdaki `localStorage` içinde izole edilir ve demo hesapların şifre değişikliği kilitlidir.

---

## Teknoloji Yığını

- **Frontend:** React 19, TypeScript, Vite 6, Material UI (MUI v7), ApexCharts, React Router 7
- **Temel Şablon:** Minimal Free React (`material-kit-react`)
- **Backend (Ayrı Repo):** ASP.NET Core 8 Web API, Entity Framework Core, SQLite, Swagger, Docker
- **Dağıtım:** Frontend → Vercel, Backend → Render

---

## Demo Hesaplar

| Rol | E-posta | Şifre |
| --- | --- | --- |
| **Yönetici** | `admin@forgepixel.io` | `admin123` |
| **Geliştirici** | `dev@forgepixel.io` | `dev123` |

---

## Yerelde Çalıştırma

```bash
# Bağımlılıkları yükle
npm install

# Ortam değişkeni şablonunu kopyala (isteğe bağlı, varsayılan: http://localhost:5080)
cp .env.example .env

# Geliştirme sunucusunu başlat
npm run dev

# Üretim derlemesi al
npm run build
```

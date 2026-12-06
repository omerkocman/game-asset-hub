# GameAssetHub - Proje Planı ve Mimari Yapı

Oyun geliştirme ve dijital asset paylaşım platformu (GameAssetHub) için Minimal Free React (MUI v7 + Vite + TypeScript) şablonu temel alınarak hazırlanan geliştirme planıdır. Proje, ön yüz geliştirme isterlerini eksiksiz karşılarken ileride eklenecek backend servisleriyle doğrudan uyumlu veri modelleri ve servis katmanı üzerine kurulacaktır.

---

## 1. Mevcut Şablon Yapısı (Klasör Rehberi)

Projede halihazırda kullanılan Minimal UI klasörlerinin görevleri:

- `src/app.tsx`: Uygulama kök bileşeni. Tema sağlayıcısı (`ThemeProvider`) ve sayfa geçişlerinde yukarı kaydırma davranışı burada yer alır.
- `src/routes/sections.tsx`: React Router ile sayfa yönlendirmelerinin (route) tanımlandığı dosya.
- `src/layouts/dashboard/`: Sol menü (`nav.tsx`), üst çubuk (`layout.tsx`) ve içerik sarmalayıcı (`content.tsx`) bileşenleri.
- `src/layouts/nav-config-dashboard.tsx`: Sol menüde görünecek başlıklar, yollar ve ikonların listesi.
- `src/pages/`: Her rota için ince sayfa kabukları (`dashboard.tsx`, `products.tsx` vb.). Sayfa başlığı ve ilgili `section` view çağrısı burada yapılır.
- `src/sections/`: Sayfaların asıl görsel blokları ve iş mantığı (`overview`, `product`, `blog`, `user` vb.).
- `src/components/`: Tüm sayfalarda ortak kullanılabilen küçük bileşenler (`chart`, `iconify`, `label`, `logo`, `scrollbar`).
- `src/theme/`: MUI tema yapılandırması (`theme-config.ts`, `create-theme.ts`, `core/palette.ts`, `core/typography.ts`, `core/components.tsx`).
- `src/_mock/`: Şablonun varsayılan örnek verileri.

---

## 2. Eklenecek Yeni Klasörler (Backend Uyumlu Mimari)

İleride yazılacak backend API'sine sorunsuz geçebilmek için aşağıdaki katmanlar eklenecektir:

- `src/types/`: Backend veritabanı tabloları ve API yanıtlarıyla birebir eşleşecek TypeScript arayüzleri.
  - `asset.ts`: Dijital asset modeli (`id`, `slug`, `title`, `category`, `price`, `currency`, `engineCompatibility`, `fileFormats`, `fileSizeMb`, `licenseType`, `features`, `description`, `thumbnailUrl`, `galleryUrls`, `downloadCount`, `createdAt`).
  - `announcement.ts`: Duyuru/kampanya modeli (`id`, `title`, `summary`, `content`, `category`, `publishedAt`, `isPinned`, `attachments`).
  - `attachment.ts`: Duyuru eki modeli (`id`, `fileName`, `fileType`: `'pdf' | 'word' | 'image'`, `fileSizeKb`, `url`).
  - `unit.ts`: Birim/stüdyo modeli (`id`, `slug`, `name`, `shortDescription`, `description`, `responsibilities`, `tools`, `leadName`, `contactEmail`).
  - `contact.ts`: Şikayet ve öneri mesajı modeli (`id`, `subject`, `senderName`, `senderEmail`, `type`: `'complaint' | 'suggestion' | 'support'`, `message`, `recipientEmail`, `status`, `createdAt`).
  - `stats.ts`: Platform istatistik modelleri (grafik serileri ve özet sayaçlar).
- `src/services/`: Veri okuma/yazma işlemleri. Başlangıçta `src/data/` altındaki başlangıç verilerini ve `localStorage` katmanını kullanacak, backend hazır olduğunda yalnızca bu dosyalar API çağrılarına (`fetch` / `axios`) çevrilecektir.
  - `asset.service.ts`
  - `announcement.service.ts`
  - `unit.service.ts`
  - `contact.service.ts`
  - `stats.service.ts`
- `src/data/`: Platforma özel başlangıç (seed) verileri.
- `src/theme/theme-overrides.ts`: Minimal UI ana yapısını bozmadan renk paleti, font ve temel tema ayarlarını tek noktadan özelleştirmek için kullanılacak ayar dosyası.

---

## 3. Sayfa Haritası ve Bileşen Planı

### 3.1. Ortak Yerleşim (Header, Sidebar ve Footer)
- **Header (`src/layouts/dashboard/layout.tsx`)**: Tüm sayfalarda ortak üst menü, arama çubuğu, bildirimler ve hesap menüsü.
- **Sidebar (`src/layouts/dashboard/nav.tsx` ve `nav-config-dashboard.tsx`)**:
  - Açılır alt menü (`children`) desteği eklenecek.
  - **Tek Tıklama Sayfaları**:
    - Ana Sayfa (`/`)
    - Sayılarla Platform (`/stats`)
    - Duyurular (`/announcements`)
    - Hakkımızda (`/about`)
    - Misyon & Vizyon (`/mission-vision`)
    - İletişim (`/contact`)
    - Yönetim Paneli (`/admin`)
  - **Alt Menülü Ana Başlıklar**:
    - **Ürünlerimiz** (`/assets`)
      - 3D Modeller (`/assets/3d-models`)
      - 2D & UI Kitleri (`/assets/2d-ui`)
      - Ses & Müzik (`/assets/audio`)
      - VFX & Shader (`/assets/vfx-shaders`)
    - **Birimlerimiz** (`/units`)
      - 3D Sanat Birimi (`/units/3d-art`)
      - Motor & Araç Birimi (`/units/engine-tools`)
      - Ses Tasarım Birimi (`/units/audio-lab`)
      - Kalite & Lisans Birimi (`/units/qa-licensing`)
- **Footer (`src/layouts/components/footer.tsx`)**:
  - Tüm sayfaların en altında sabit/tutarlı görünüm.
  - İçerik: Firma açık adresi, telefon numarası, sosyal medya bağlantıları, kısa platform tanıtımı ve tasarımcı bilgisi.

### 3.2. Sayfa Detayları

1. **Ana Sayfa (`/` - `src/pages/home.tsx` & `src/sections/home/`)**
   - `HomeAssetSlider`: En az 3 öne çıkan ürün/asset için otomatik ilerleyen, tıklanabilir ve ok/nokta kontrollü slider. Tıklandığında ilgili asset detay sayfasına (`/assets/detail/:slug`) yönlendirir.
   - `HomeAnnouncements`: En az 5 duyuru/kampanya listesi. Satıra tıklandığında `AnnouncementModal` (MUI Dialog) açılır ve detay + ekli dosyalar (PDF, Word, Resim) gösterilir. Alt kısımda yer alan "Daha Fazla" butonu `/announcements` sayfasına gider.
   - Öne çıkan platform özet kartları ve hızlı kategori geçişleri.

2. **Ürünlerimiz & Asset Detay (`/assets`, `/assets/:category`, `/assets/detail/:slug`)**
   - `AssetCatalogView`: Kategoriye göre filtrelenmiş veya tüm dijital assetlerin grid listesi, arama, fiyat/motor/sıralama filtreleri.
   - `AssetDetailView`: Slider veya katalogdan gelen öğenin tam detay sayfası. Çoklu görsel galerisi, ücret ve lisans bilgisi, desteklenen motorlar (Unity, Unreal, Godot), dosya formatları ve teknik özellik tablosu.

3. **Duyurular & Kampanyalar (`/announcements`)**
   - `AnnouncementsView`: Tüm duyuruların en yeniden en eskiye sıralı listesi, kategori filtresi ve detay modalı (`AnnouncementModal`).

4. **Birimlerimiz (`/units`, `/units/:slug`)**
   - `UnitsView`: Birimlerin tanıtım kartları ve seçilen birimin çalışma alanları, sorumlulukları, kullandığı yazılımlar ve iletişim bilgileri.

5. **Hakkımızda (`/about`) & Misyon-Vizyon (`/mission-vision`)**
   - `AboutView`: Platformun kuruluş hikayesi, oyun geliştirici ekosistemi yaklaşımı, temel değerler.
   - `MissionVisionView`: Misyon, vizyon ve stratejik hedefler.

6. **Sayılarla Platform (`/stats`)**
   - `StatsView`: Minimal UI `Chart` (ApexCharts) bileşenleri kullanılarak hazırlanan istatistik sayfası.
   - İçerik: Özet sayaç kartları (toplam asset, aktif geliştirici, toplam indirme, iş ortağı stüdyo), kategori dağılımı (Donut/Pie), aylık indirme ve yükleme grafiği (Area/Bar), motor uyumluluğu ve kalite metrikleri (Radar/Bar).

7. **İletişim (`/contact`)**
   - `ContactView`:
     - Google Haritalar embed entegrasyonu (işaretlenmiş stüdyo/ofis konumu).
     - İletişim bilgileri kartı.
     - Şikayet ve Öneri Formu: Başlık, gönderen bilgisi, talep türü ve içerik alanları. Gönderim anında müşteri ilişkileri temsilcisine (`destek@gameassethub.com`) e-posta iletimi mantığı çalışır ve mesaj yönetim paneli gelen kutusuna düşer.

8. **Yönetim Paneli (`/admin`)**
   - Sunucu kodu olmadan tarayıcı belleği (`localStorage`) üzerinden önyüz içeriklerini yöneten panel:
   - Sekme 1: **Asset Yönetimi** (Yeni ürün/asset ekleme, düzenleme, silme; görsel ve teknik özellik tanımlama).
   - Sekme 2: **Duyuru Yönetimi** (Yeni duyuru/kampanya ekleme, silme; başlık, içerik ve PDF, Word `.doc/.docx`, Resim formatlarında dosya eki ekleme mantığı).
   - Sekme 3: **Gelen Şikayet & Öneriler** (İletişim formundan gönderilen taleplerin listelenmesi ve durum takibi).

---

## 4. Uygulama Fazları ve GitHub İlerleyişi

Her faz tamamlandığında test edilip derleme kontrolü (`npm run build` / `npm run lint`) yapılacak ve anlamlı commit mesajlarıyla GitHub `main` dalına push edilecektir.

- [x] **Faz 0**: Proje planı dokümantasyonu (`PROJE_PLANI.md`) ve mimari hazırlık.
- [x] **Faz 1**: Veri modelleri (`src/types`), başlangıç verileri (`src/data`), servis katmanı (`src/services`) ve tema özelleştirme dosyası (`src/theme/theme-overrides.ts`).
- [x] **Faz 2**: Ortak yerleşim güncellemesi — alt menü destekli `NavDesktop`/`NavMobile`, Türkçe menü yapısı (`nav-config-dashboard.tsx`), ortak `Footer` bileşeni ve marka logosu/başlığı düzenlemesi.
- [x] **Faz 3**: Ana sayfa (otomatik slider + 5'li duyuru listesi + detay modalı) ve Tüm Duyurular sayfası (`/announcements`).
- [x] **Faz 4**: Ürünlerimiz katalog sayfaları (`/assets/:category`) ve Ürün Detay sayfası (`/assets/detail/:slug`).
- [x] **Faz 5**: Kurumsal sayfalar (`/about`, `/mission-vision`, `/units/:slug`) ve İletişim sayfası (Google Maps + Şikayet/Öneri formu).
- [x] **Faz 6**: Sayılarla Platform (`/stats`) sayfası — ApexCharts grafik entegrasyonları.
- [x] **Faz 7**: Yönetim Paneli (`/admin`) — Asset CRUD, çoklu dosya tipli (PDF/Word/Resim) duyuru yönetimi ve gelen mesaj kutusu.
- [ ] **Faz 8**: Canlı sunum (Vercel/Netlify) ve IEEE formatında Proje Raporu hazırlığı.

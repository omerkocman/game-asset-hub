using ForgePixel.Api.Models;

namespace ForgePixel.Api.Data;

public static class DataSeeder
{
    public static void Seed(AppDbContext db)
    {
        if (!db.Assets.Any())
        {
            db.Assets.AddRange(
                new AssetEntity
                {
                    Id = "asset-1",
                    Slug = "low-poly-fantasy-kingdom-pack",
                    Title = "Low-Poly Fantastik Krallık 3D Paketi",
                    ShortDescription = "RPG ve strateji oyunları için 185+ modüler kale, köy evi, doğa ve karakter modeli.",
                    Description = "Unity, Unreal Engine ve Godot için optimize edilmiş, tek renk paleti dokusu kullanan yüksek performanslı low-poly çevre ve yapı seti. Mobil ve masaüstü projelerde düşük draw-call ile akıcı kare hızı sunar.",
                    Category = "3d-models",
                    SubCategory = "environments",
                    Price = 649,
                    Currency = "TRY",
                    EngineCompatibilityJson = JsonHelper.SerializeList(["Unity", "Unreal Engine", "Godot", "Blender"]),
                    FileFormatsJson = JsonHelper.SerializeList([".fbx", ".glb", ".blend", ".png"]),
                    FileSizeMb = 420,
                    LicenseType = "Ticari",
                    FeaturesJson = JsonHelper.SerializeList([
                        "185 adet modüler 3D model ve sahne parçası",
                        "URP, HDRP ve Built-in Render Pipeline uyumu",
                        "Hazır demo sahnesi ve ışıklandırma profilleri",
                        "LOD0-LOD2 seviye desteği"
                    ]),
                    ThumbnailUrl = "/assets/images/game-assets/fantasy-kingdom-3d.jpg",
                    GalleryUrlsJson = JsonHelper.SerializeList([
                        "/assets/images/game-assets/fantasy-kingdom-3d.jpg",
                        "/assets/images/game-assets/cyberpunk-alley-3d.jpg",
                        "/assets/images/game-assets/magic-vfx-shaders.svg"
                    ]),
                    Featured = true,
                    Spotlight = false,
                    DownloadCount = 1480,
                    AuthorName = "Ömer Koçman",
                    AuthorSlug = "omer-kocman",
                    AuthorAvatarUrl = "/assets/images/avatar/avatar-25.webp",
                    CreatedAt = "2026-11-28T10:00:00Z"
                },
                new AssetEntity
                {
                    Id = "asset-2",
                    Slug = "sci-fi-hud-interface-kit",
                    Title = "Sci-Fi HUD & Envanter Arayüz Kiti",
                    ShortDescription = "FPS ve uzay simülasyonları için 320+ vektör ikon, radar, sağlık barı ve menü bileşeni.",
                    Description = "4K çözünürlükte katmanlı PSD, SVG ve hazır prefab dosyaları içeren kapsamlı bilim kurgu oyun arayüz paketi. Envanter, görev günlüğü, yetenek ağacı ve ayar ekranları dahildir.",
                    Category = "2d-ui",
                    SubCategory = "gui-hud",
                    Price = 390,
                    Currency = "TRY",
                    EngineCompatibilityJson = JsonHelper.SerializeList(["Unity", "Unreal Engine", "Godot"]),
                    FileFormatsJson = JsonHelper.SerializeList([".png", ".svg", ".psd", ".unitypackage"]),
                    FileSizeMb = 185,
                    LicenseType = "Ticari",
                    FeaturesJson = JsonHelper.SerializeList([
                        "320+ vektör tabanlı oyun ikonu",
                        "18 hazır ekran şablonu (envanter, harita, mağaza)",
                        "9-slice uyumlu ölçeklenebilir panel çerçeveleri",
                        "Açık ve koyu tema renk varyasyonları"
                    ]),
                    ThumbnailUrl = "/assets/images/game-assets/scifi-hud-ui.svg",
                    GalleryUrlsJson = JsonHelper.SerializeList([
                        "/assets/images/game-assets/scifi-hud-ui.svg",
                        "/assets/images/game-assets/cyberpunk-alley-3d.jpg"
                    ]),
                    Featured = true,
                    Spotlight = false,
                    DownloadCount = 2140,
                    AuthorName = "Ömer Koçman",
                    AuthorSlug = "omer-kocman",
                    AuthorAvatarUrl = "/assets/images/avatar/avatar-25.webp",
                    CreatedAt = "2026-11-22T14:30:00Z"
                },
                new AssetEntity
                {
                    Id = "asset-3",
                    Slug = "epic-orchestral-rpg-soundtrack",
                    Title = "Epik Orkestral RPG Müzik ve SFX Arşivi",
                    ShortDescription = "24 döngüye uyumlu orkestral tema müziği ve 140+ savaş, büyü, atmosfer ses efekti.",
                    Description = "Fantezi ve aksiyon RPG oyunları için kaydedilmiş, kesintisiz loop özellikli yüksek kaliteli WAV parçaları. Boss savaşları, kasaba atmosferi ve menüler için katmanlı stem dosyaları içerir.",
                    Category = "audio",
                    SubCategory = "soundtrack",
                    Price = 499,
                    Currency = "TRY",
                    EngineCompatibilityJson = JsonHelper.SerializeList(["Unity", "Unreal Engine", "Godot"]),
                    FileFormatsJson = JsonHelper.SerializeList([".wav", ".ogg", ".mp3"]),
                    FileSizeMb = 960,
                    LicenseType = "Ticari",
                    FeaturesJson = JsonHelper.SerializeList([
                        "24-bit / 48 kHz stüdyo kalitesinde WAV dosyaları",
                        "24 döngüye hazır müzik parçası ve stem katmanları",
                        "140+ kılıç, büyü, arayüz ve çevre ses efekti",
                        "Telifsiz yayın ve ticari proje lisansı"
                    ]),
                    ThumbnailUrl = "/assets/images/game-assets/rpg-audio-pack.jpg",
                    GalleryUrlsJson = JsonHelper.SerializeList([
                        "/assets/images/game-assets/rpg-audio-pack.jpg",
                        "/assets/images/game-assets/fantasy-kingdom-3d.jpg"
                    ]),
                    Featured = true,
                    Spotlight = false,
                    DownloadCount = 985,
                    AuthorName = "Mert Demir",
                    AuthorSlug = "mert-demir",
                    AuthorAvatarUrl = "/assets/images/avatar/avatar-9.webp",
                    CreatedAt = "2026-11-18T09:15:00Z"
                },
                new AssetEntity
                {
                    Id = "asset-4",
                    Slug = "stylized-magic-vfx-shader-bundle",
                    Title = "Stilize Büyü VFX ve Shader Paketi",
                    ShortDescription = "Ateş, buz, yıldırım ve portal efektleri için 65+ hazır parçacık sistemi ve Shader Graph.",
                    Description = "Shader Graph ve Niagara ile üretilmiş, renk ve yoğunluk parametreleri tek tıkla özelleştirilebilen stilize görsel efekt koleksiyonu.",
                    Category = "vfx-shaders",
                    SubCategory = "magic",
                    Price = 540,
                    Currency = "TRY",
                    EngineCompatibilityJson = JsonHelper.SerializeList(["Unity", "Unreal Engine"]),
                    FileFormatsJson = JsonHelper.SerializeList([".unitypackage", ".uasset", ".png"]),
                    FileSizeMb = 310,
                    LicenseType = "Standart",
                    FeaturesJson = JsonHelper.SerializeList([
                        "65+ hazır büyü, darbe ve aura parçacık efekti",
                        "Özelleştirilebilir su, alev ve kalkan shaderları",
                        "Mobil GPU dostu optimizasyon profili",
                        "Örnek sahne ve kullanım dokümantasyonu"
                    ]),
                    ThumbnailUrl = "/assets/images/game-assets/magic-vfx-shaders.svg",
                    GalleryUrlsJson = JsonHelper.SerializeList([
                        "/assets/images/game-assets/magic-vfx-shaders.svg",
                        "/assets/images/game-assets/fantasy-kingdom-3d.jpg"
                    ]),
                    Featured = true,
                    Spotlight = false,
                    DownloadCount = 1260,
                    AuthorName = "Selin Yılmaz",
                    AuthorSlug = "selin-yilmaz",
                    AuthorAvatarUrl = "/assets/images/avatar/avatar-2.webp",
                    CreatedAt = "2026-11-12T16:45:00Z"
                },
                new AssetEntity
                {
                    Id = "asset-5",
                    Slug = "cyberpunk-modular-alley-3d",
                    Title = "Cyberpunk Modüler Sokak ve Neon 3D Seti",
                    ShortDescription = "Gece şehir sahneleri için PBR dokulu 120+ bina cephesi, neon tabela ve sokak objesi.",
                    Description = "Gerçekçi ışık yansımaları ve 4K PBR dokularla hazırlanmış modüler şehir ortamı. Birinci ve üçüncü şahıs aksiyon oyunları için hazır çarpışma (collider) yapılarıyla gelir.",
                    Category = "3d-models",
                    SubCategory = "architecture",
                    Price = 790,
                    Currency = "TRY",
                    EngineCompatibilityJson = JsonHelper.SerializeList(["Unreal Engine", "Unity", "Blender"]),
                    FileFormatsJson = JsonHelper.SerializeList([".fbx", ".uasset", ".blend"]),
                    FileSizeMb = 1240,
                    LicenseType = "Ticari",
                    FeaturesJson = JsonHelper.SerializeList([
                        "120+ modüler mimari yapı ve sokak aksesuarı",
                        "4K PBR (Albedo, Normal, Roughness, Emission) dokular",
                        "Animasyonlu neon tabela shaderları"
                    ]),
                    ThumbnailUrl = "/assets/images/game-assets/cyberpunk-alley-3d.jpg",
                    GalleryUrlsJson = JsonHelper.SerializeList([
                        "/assets/images/game-assets/cyberpunk-alley-3d.jpg",
                        "/assets/images/game-assets/scifi-hud-ui.svg"
                    ]),
                    Featured = false,
                    Spotlight = true,
                    DownloadCount = 830,
                    AuthorName = "Kerem Aydın",
                    AuthorSlug = "kerem-aydin",
                    AuthorAvatarUrl = "/assets/images/avatar/avatar-4.webp",
                    CreatedAt = "2026-11-05T11:20:00Z"
                },
                new AssetEntity
                {
                    Id = "asset-6",
                    Slug = "pixel-art-roguelike-dungeon-pack",
                    Title = "Pixel Art Roguelike Zindan ve Karakter Seti",
                    ShortDescription = "2D platform ve roguelike oyunlar için animasyonlu karakterler, tileset ve boss spriteları.",
                    Description = "16x16 ve 32x32 ölçeğinde el çizimi zindan karoları, 8 farklı düşman sınıfı, tuzaklar, sandıklar ve saldırı animasyonları içeren eksiksiz 2D sprite paketi.",
                    Category = "2d-ui",
                    SubCategory = "tilesets",
                    Price = 0,
                    Currency = "TRY",
                    EngineCompatibilityJson = JsonHelper.SerializeList(["Godot", "Unity"]),
                    FileFormatsJson = JsonHelper.SerializeList([".png", ".aseprite", ".json"]),
                    FileSizeMb = 48,
                    LicenseType = "Açık Kaynak",
                    FeaturesJson = JsonHelper.SerializeList([
                        "Aseprite kaynak dosyaları ve hazır sprite sheetler",
                        "Otomatik tilemap kurulumuna uygun zindan seti",
                        "CC0 / Açık kaynak ticari kullanım izni"
                    ]),
                    ThumbnailUrl = "/assets/images/game-assets/pixel-dungeon-2d.svg",
                    GalleryUrlsJson = JsonHelper.SerializeList([
                        "/assets/images/game-assets/pixel-dungeon-2d.svg",
                        "/assets/images/game-assets/magic-vfx-shaders.svg"
                    ]),
                    Featured = false,
                    Spotlight = true,
                    DownloadCount = 3420,
                    AuthorName = "Zeynep Kaya",
                    AuthorSlug = "zeynep-kaya",
                    AuthorAvatarUrl = "/assets/images/avatar/avatar-7.webp",
                    CreatedAt = "2026-10-29T08:00:00Z"
                },
                new AssetEntity
                {
                    Id = "asset-7",
                    Slug = "sci-fi-ui-sfx-collection",
                    Title = "Fütüristik Arayüz ve Mekanik SFX Paketi",
                    ShortDescription = "Menü tıklamaları, hologram açılışları, lazer ve uzay gemisi kokpit ses efektleri.",
                    Description = "Bilim kurgu arayüzleri ve aksiyon oyunları için tasarlanmış 220+ yüksek netlikte kısa ses efekti. Unity Audio Mixer ve FMOD için klasörlenmiş teslimat.",
                    Category = "audio",
                    SubCategory = "sfx",
                    Price = 0,
                    Currency = "TRY",
                    EngineCompatibilityJson = JsonHelper.SerializeList(["Unity", "Unreal Engine", "Godot"]),
                    FileFormatsJson = JsonHelper.SerializeList([".wav", ".ogg"]),
                    FileSizeMb = 290,
                    LicenseType = "Açık Kaynak",
                    FeaturesJson = JsonHelper.SerializeList([
                        "220+ arayüz, bildirim ve mekanik kapı ses efekti",
                        "Temiz 48 kHz mono ve stereo WAV çıktıları",
                        "Sıfır gürültülü stüdyo kaydı"
                    ]),
                    ThumbnailUrl = "/assets/images/game-assets/scifi-hud-ui.svg",
                    GalleryUrlsJson = JsonHelper.SerializeList(["/assets/images/game-assets/scifi-hud-ui.svg"]),
                    Featured = false,
                    Spotlight = false,
                    DownloadCount = 1120,
                    AuthorName = "Mert Demir",
                    AuthorSlug = "mert-demir",
                    AuthorAvatarUrl = "/assets/images/avatar/avatar-9.webp",
                    CreatedAt = "2026-10-21T13:10:00Z"
                },
                new AssetEntity
                {
                    Id = "asset-8",
                    Slug = "stylized-water-foliage-shaders",
                    Title = "Stilize Su, Rüzgar ve Yaprak Shader Seti",
                    ShortDescription = "URP ve Godot için köpüklü su, dinamik çim salınımı ve atmosferik sis shaderları.",
                    Description = "Açık dünya ve keşif oyunları için hafif GPU tüketimli stilize çevre shader koleksiyonu. Renk gradyanı, dalga yüksekliği ve rüzgar yönü materyal panelinden ayarlanabilir.",
                    Category = "vfx-shaders",
                    SubCategory = "shaders",
                    Price = 0,
                    Currency = "TRY",
                    EngineCompatibilityJson = JsonHelper.SerializeList(["Unity", "Godot"]),
                    FileFormatsJson = JsonHelper.SerializeList([".unitypackage", ".png"]),
                    FileSizeMb = 140,
                    LicenseType = "Ticari",
                    FeaturesJson = JsonHelper.SerializeList([
                        "Derinlik ve kıyı köpüğü destekli stilize su shaderı",
                        "Vertex tabanlı rüzgarlı çim ve ağaç salınımı",
                        "Hazır URP demo sahnesi"
                    ]),
                    ThumbnailUrl = "/assets/images/game-assets/fantasy-kingdom-3d.jpg",
                    GalleryUrlsJson = JsonHelper.SerializeList(["/assets/images/game-assets/fantasy-kingdom-3d.jpg"]),
                    Featured = false,
                    Spotlight = false,
                    DownloadCount = 1640,
                    AuthorName = "Selin Yılmaz",
                    AuthorSlug = "selin-yilmaz",
                    AuthorAvatarUrl = "/assets/images/avatar/avatar-2.webp",
                    CreatedAt = "2026-10-14T10:00:00Z"
                }
            );
        }

        if (!db.Announcements.Any())
        {
            db.Announcements.AddRange(
                new AnnouncementEntity
                {
                    Id = "ann-1",
                    Title = "Kış Oyun Geliştirme Kampanyası: Seçili 3D Paketlerde %40 İndirim",
                    Summary = "Aralık ayı boyunca tüm modüler 3D çevre ve karakter paketlerinde geçerli indirim fırsatı başladı.",
                    Content = "ForgePixel Kış Geliştirici Kampanyası kapsamında bağımsız oyun geliştiricileri ve öğrenci ekipleri için seçili 3D model, UI kiti ve ses paketlerinde %40 oranında indirim uygulanmaktadır. Kampanya 31 Aralık 2026 tarihine kadar geçerlidir.",
                    Category = "Kampanya",
                    CoverUrl = "/assets/images/game-assets/fantasy-kingdom-3d.jpg",
                    PublishedAt = "2026-12-05T14:00:00Z",
                    IsPinned = true,
                    Attachments =
                    [
                        new AttachmentEntity { Id = "att-1", FileName = "kis-kampanyasi-paket-listesi.pdf", FileType = "pdf", FileSizeKb = 482, Url = "#" },
                        new AttachmentEntity { Id = "att-2", FileName = "kampanya-afis.jpg", FileType = "image", FileSizeKb = 1120, Url = "/assets/images/game-assets/fantasy-kingdom-3d.jpg" }
                    ]
                },
                new AnnouncementEntity
                {
                    Id = "ann-2",
                    Title = "Godot 4.4 ve Unreal Engine 5.5 Uyumluluk Rehberi Yayınlandı",
                    Summary = "Platformumuzdaki tüm GLB ve FBX varlıklarının yeni motor sürümlerine sorunsuz aktarımı için teknik doküman.",
                    Content = "Motor ve Araç Geliştirme Birimimiz tarafından hazırlanan yeni aktarım rehberi ile PBR materyal eşleştirme, iskelet animasyonları ve LOD ayarlarını tek adımda yapabilirsiniz.",
                    Category = "Güncelleme",
                    CoverUrl = "/assets/images/game-assets/scifi-hud-ui.svg",
                    PublishedAt = "2026-12-02T11:30:00Z",
                    Attachments =
                    [
                        new AttachmentEntity { Id = "att-3", FileName = "motor-uyumluluk-kilavuzu-v2.pdf", FileType = "pdf", FileSizeKb = 840, Url = "#" },
                        new AttachmentEntity { Id = "att-4", FileName = "icerik-kontrol-listesi.docx", FileType = "word", FileSizeKb = 196, Url = "#" }
                    ]
                },
                new AnnouncementEntity
                {
                    Id = "ann-3",
                    Title = "Üniversite Oyun Jam Ekiplerine Ücretsiz Lisans Desteği",
                    Summary = "Kocaeli ve Türkiye genelindeki öğrenci oyun geliştirme ekiplerine özel ücretsiz asset paketi başvuruları açıldı.",
                    Content = "48 saatlik Game Jam etkinliklerine katılan öğrenci ekipleri, başvuru formunu doldurarak belirlenen 25 temel başlangıç paketine ücretsiz erişim hakkı kazanabilir.",
                    Category = "Fırsat",
                    CoverUrl = "/assets/images/game-assets/magic-vfx-shaders.svg",
                    PublishedAt = "2026-11-28T09:00:00Z",
                    Attachments =
                    [
                        new AttachmentEntity { Id = "att-5", FileName = "game-jam-basvuru-formu.docx", FileType = "word", FileSizeKb = 145, Url = "#" }
                    ]
                },
                new AnnouncementEntity
                {
                    Id = "ann-4",
                    Title = "Yeni İçerik Üretici Gelir Paylaşım Modeli (%85 Komisyon Avantajı)",
                    Summary = "Kendi 3D model, ses veya shader paketlerini platformda paylaşan geliştiriciler için yeni oranlar devreye alındı.",
                    Content = "Dijital asset üreticilerini desteklemek amacıyla satış gelir paylaşım oranını %85 üretici lehine güncelledik. Onay süreçleri ve lisans sözleşmesi örneği ekteki PDF dokümanında bulunmaktadır.",
                    Category = "Duyuru",
                    CoverUrl = "/assets/images/game-assets/cyberpunk-alley-3d.jpg",
                    PublishedAt = "2026-11-23T16:20:00Z",
                    Attachments =
                    [
                        new AttachmentEntity { Id = "att-6", FileName = "uretici-lisans-sozlesmesi.pdf", FileType = "pdf", FileSizeKb = 315, Url = "#" }
                    ]
                },
                new AnnouncementEntity
                {
                    Id = "ann-5",
                    Title = "Aylık Ücretsiz Asset Serisi: Pixel Art Roguelike Zindan Seti",
                    Summary = "Bu ayın ücretsiz açık kaynak paketi kütüphaneye eklendi.",
                    Content = "Zeynep Kaya tarafından hazırlanan Pixel Art Roguelike Zindan ve Karakter Seti, tüm kayıtlı kullanıcılar için açık kaynak lisansıyla ücretsiz olarak indirmeye sunuldu.",
                    Category = "Fırsat",
                    CoverUrl = "/assets/images/game-assets/pixel-dungeon-2d.svg",
                    PublishedAt = "2026-11-17T12:10:00Z",
                    Attachments =
                    [
                        new AttachmentEntity { Id = "att-7", FileName = "zindan-seti-onizleme.svg", FileType = "image", FileSizeKb = 640, Url = "/assets/images/game-assets/pixel-dungeon-2d.svg" }
                    ]
                },
                new AnnouncementEntity
                {
                    Id = "ann-6",
                    Title = "Planlı Sunucu Bakımı ve CDN Hızlandırma Çalışması Tamamlandı",
                    Summary = "Büyük boyutlu 3D ve ses paketlerinin indirme hızları Avrupa ve Türkiye uçlarıyla %60 artırıldı.",
                    Content = "Depolama altyapımız yeni nesil kenar sunucularına taşındı. Özellikle 1 GB üzerindeki Unreal Engine ve WAV arşiv paketlerinde indirme süreleri önemli ölçüde kısaltıldı.",
                    Category = "Duyuru",
                    CoverUrl = "/assets/images/game-assets/rpg-audio-pack.jpg",
                    PublishedAt = "2026-11-10T08:45:00Z",
                    Attachments = []
                }
            );
        }

        if (!db.Units.Any())
        {
            db.Units.AddRange(
                new UnitEntity
                {
                    Id = "unit-1",
                    Slug = "3d-art",
                    Name = "3D Sanat ve Modelleme Birimi",
                    ShortDescription = "Modüler çevre setleri, karakter modelleme, PBR doku üretimi ve LOD optimizasyonu.",
                    Description = "3D Sanat ve Modelleme Birimi, hem stilize low-poly hem de gerçekçi PBR tabanlı oyun varlıklarının üretim ve teknik kontrol süreçlerini yönetir.",
                    ResponsibilitiesJson = JsonHelper.SerializeList([
                        "Low-poly ve yüksek detaylı 3D karakter/çevre paketlerinin geliştirilmesi",
                        "Unity, Unreal Engine ve Godot için FBX / GLB aktarım doğrulaması",
                        "4K PBR materyal kütüphanesi ve LOD optimizasyon testleri",
                        "Üreticilerin gönderdiği 3D paketlerin teknik incelemesi"
                    ]),
                    ToolsJson = JsonHelper.SerializeList(["Blender", "Substance 3D Painter", "ZBrush", "Marmoset Toolbag"]),
                    LeadName = "Kerem Aydın",
                    ContactEmail = "3dart@forgepixel.io",
                    CoverUrl = "/assets/images/game-assets/fantasy-kingdom-3d.jpg"
                },
                new UnitEntity
                {
                    Id = "unit-2",
                    Slug = "engine-tools",
                    Name = "Oyun Motoru ve Araç Geliştirme Birimi",
                    ShortDescription = "Shader, VFX sistemleri, editör eklentileri ve çoklu oyun motoru entegrasyon paketleri.",
                    Description = "Oyun Motoru ve Araç Geliştirme Birimi, hazır varlıkların projelere tek tıkla kurulabilmesi için prefab, shader graph ve Niagara parçacık sistemleri geliştirir.",
                    ResponsibilitiesJson = JsonHelper.SerializeList([
                        "URP, HDRP ve Unreal Niagara tabanlı görsel efekt paketlerinin hazırlanması",
                        "Godot 4, Unity 6 ve Unreal 5.5 sürüm geçiş uyumluluk testleri",
                        "Geliştirici dokümantasyonu ve örnek demo sahnelerinin oluşturulması",
                        "Performans profili ve GPU kare süresi ölçümleri"
                    ]),
                    ToolsJson = JsonHelper.SerializeList(["Unity", "Unreal Engine", "Godot", "HLSL / GLSL"]),
                    LeadName = "Selin Yılmaz",
                    ContactEmail = "engine@forgepixel.io",
                    CoverUrl = "/assets/images/game-assets/magic-vfx-shaders.svg"
                },
                new UnitEntity
                {
                    Id = "unit-3",
                    Slug = "audio-lab",
                    Name = "Ses Tasarımı ve Kompozisyon Birimi",
                    ShortDescription = "Oyun içi atmosfer sesleri, kesintisiz döngülü müzik parçaları ve interaktif ses paketleri.",
                    Description = "Ses Tasarımı ve Kompozisyon Birimi, RPG, FPS ve bağımsız 2D oyunlar için yüksek çözünürlüklü WAV/OGG arşivleri üretir.",
                    ResponsibilitiesJson = JsonHelper.SerializeList([
                        "Orkestral, elektronik ve retro chiptune tema müziklerinin bestelenmesi",
                        "Arayüz, savaş, çevre ve karakter etkileşim ses efektlerinin kaydı",
                        "24-bit / 48 kHz mastering ve döngü (loop) noktası kontrolü",
                        "Telifsiz ticari kullanım sertifikalarının hazırlanması"
                    ]),
                    ToolsJson = JsonHelper.SerializeList(["FMOD Studio", "Wwise", "Ableton Live", "Reaper"]),
                    LeadName = "Mert Demir",
                    ContactEmail = "audio@forgepixel.io",
                    CoverUrl = "/assets/images/game-assets/rpg-audio-pack.jpg"
                },
                new UnitEntity
                {
                    Id = "unit-4",
                    Slug = "qa-licensing",
                    Name = "Kalite Kontrol ve Lisanslama Birimi",
                    ShortDescription = "İçerik onay süreçleri, telif doğrulama, geliştirici desteği ve lisans danışmanlığı.",
                    Description = "Kalite Kontrol ve Lisanslama Birimi, platformda yayınlanan her paketin açık kaynak, standart veya ticari lisans şartlarına tam uygunluğunu denetler.",
                    ResponsibilitiesJson = JsonHelper.SerializeList([
                        "Yayın öncesi dosya bütünlüğü ve güvenlik taraması",
                        "Ticari, Standart ve CC0 Açık Kaynak lisans denetimleri",
                        "Üniversite ve öğrenci ekipleri için ücretsiz lisans programı yönetimi",
                        "Şikayet, öneri ve teknik destek taleplerinin çözümlenmesi"
                    ]),
                    ToolsJson = JsonHelper.SerializeList(["Jira", "GitHub Actions", "License Scanner", "Zendesk"]),
                    LeadName = "Zeynep Kaya",
                    ContactEmail = "destek@forgepixel.io",
                    CoverUrl = "/assets/images/game-assets/cyberpunk-alley-3d.jpg"
                }
            );
        }

        if (!db.ContactMessages.Any())
        {
            db.ContactMessages.Add(new ContactMessageEntity
            {
                Id = "msg-1",
                Subject = "Godot 4.4 shader örnek sahnesi talebi",
                SenderName = "Emre Karaca",
                SenderEmail = "emre.karaca@ornek.com",
                Type = "Öneri",
                Message = "Stilize Büyü VFX paketine Godot 4.4 için örnek proje klasörü eklenirse çok faydalı olur.",
                RecipientEmail = "destek@forgepixel.io",
                Status = "İncelendi",
                CreatedAt = "2026-12-03T15:20:00Z"
            });
        }

        if (!db.TopBanners.Any())
        {
            db.TopBanners.Add(new TopBannerEntity
            {
                Id = "banner-1",
                Message = "Kış Oyun Geliştirme Etkinliği başladı — Yeni ücretsiz paketleri ve fırsatları keşfet",
                Href = "/announcements",
                Active = true
            });
        }

        db.SaveChanges();
    }
}

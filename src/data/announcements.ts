import type { AnnouncementItem } from 'src/types';

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Kış Oyun Geliştirme Kampanyası: Seçili 3D Paketlerde %40 İndirim',
    summary:
      'Aralık ayı boyunca tüm modüler 3D çevre ve karakter paketlerinde geçerli indirim fırsatı başladı.',
    content:
      'ForgePixel Kış Geliştirici Kampanyası kapsamında bağımsız oyun stüdyoları ve öğrenci ekipleri için seçili 3D model, UI kiti ve ses paketlerinde %40 oranında indirim uygulanmaktadır. Kampanya 31 Aralık 2026 tarihine kadar geçerlidir. Detaylı paket listesi ve kullanım koşullarını ekteki PDF kılavuzundan inceleyebilirsiniz.',
    category: 'Kampanya',
    coverUrl: '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
    publishedAt: '2026-12-05T14:00:00Z',
    isPinned: true,
    attachments: [
      {
        id: 'att-1',
        fileName: 'kis-kampanyasi-paket-listesi.pdf',
        fileType: 'pdf',
        fileSizeKb: 482,
        url: '#',
      },
      {
        id: 'att-2',
        fileName: 'kampanya-afis.jpg',
        fileType: 'image',
        fileSizeKb: 1120,
        url: '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
      },
    ],
  },
  {
    id: 'ann-2',
    title: 'Godot 4.4 ve Unreal Engine 5.5 Uyumluluk Rehberi Yayınlandı',
    summary:
      'Platformumuzdaki tüm GLB ve FBX varlıklarının yeni motor sürümlerine sorunsuz aktarımı için teknik doküman.',
    content:
      'Motor ve Araç Geliştirme Birimimiz tarafından hazırlanan yeni aktarım rehberi ile PBR materyal eşleştirme, iskelet animasyonları ve LOD ayarlarını tek adımda yapabilirsiniz. Rehber hem PDF hem de düzenlenebilir Word belgesi olarak paylaşılmıştır.',
    category: 'Güncelleme',
    coverUrl: '/assets/images/game-assets/scifi-hud-ui.svg',
    publishedAt: '2026-12-02T11:30:00Z',
    attachments: [
      {
        id: 'att-3',
        fileName: 'motor-uyumluluk-kilavuzu-v2.pdf',
        fileType: 'pdf',
        fileSizeKb: 840,
        url: '#',
      },
      {
        id: 'att-4',
        fileName: 'icerik-kontrol-listesi.docx',
        fileType: 'word',
        fileSizeKb: 196,
        url: '#',
      },
    ],
  },
  {
    id: 'ann-3',
    title: 'Üniversite Oyun Jam Ekiplerine Ücretsiz Lisans Desteği',
    summary:
      'Kocaeli ve Türkiye genelindeki öğrenci oyun geliştirme topluluklarına özel ücretsiz asset paketi başvuruları açıldı.',
    content:
      '48 saatlik Game Jam etkinliklerine katılan öğrenci ekipleri, başvuru formunu doldurarak belirlenen 25 temel başlangıç paketine ücretsiz erişim hakkı kazanabilir. Başvuru şartları ve teslim takvimi ekteki Word dosyasında yer almaktadır.',
    category: 'Fırsat',
    coverUrl: '/assets/images/game-assets/magic-vfx-shaders.svg',
    publishedAt: '2026-11-28T09:00:00Z',
    attachments: [
      {
        id: 'att-5',
        fileName: 'game-jam-basvuru-formu.docx',
        fileType: 'word',
        fileSizeKb: 145,
        url: '#',
      },
    ],
  },
  {
    id: 'ann-4',
    title: 'Yeni İçerik Üretici Gelir Paylaşım Modeli (%85 Komisyon Avantajı)',
    summary:
      'Kendi 3D model, ses veya shader paketlerini platformda paylaşan geliştiriciler için yeni oranlar devreye alındı.',
    content:
      'Dijital asset üreticilerini desteklemek amacıyla satış gelir paylaşım oranını %85 üretici lehine güncelledik. Onay süreçleri, teknik kalite kriterleri ve lisans sözleşmesi örneği ekteki PDF dokümanında bulunmaktadır.',
    category: 'Duyuru',
    coverUrl: '/assets/images/game-assets/cyberpunk-alley-3d.jpg',
    publishedAt: '2026-11-23T16:20:00Z',
    attachments: [
      {
        id: 'att-6',
        fileName: 'uretici-lisans-sozlesmesi.pdf',
        fileType: 'pdf',
        fileSizeKb: 315,
        url: '#',
      },
    ],
  },
  {
    id: 'ann-5',
    title: 'Aylık Ücretsiz Asset Serisi: Pixel Art Roguelike Zindan Seti',
    summary:
      'Topluluk oylamasıyla seçilen bu ayın ücretsiz açık kaynak paketi kütüphaneye eklendi.',
    content:
      'RetroBit Collective tarafından hazırlanan Pixel Art Roguelike Zindan ve Karakter Seti, tüm kayıtlı kullanıcılar için açık kaynak lisansıyla ücretsiz olarak indirmeye sunuldu. Önizleme görsellerini ekten görebilirsiniz.',
    category: 'Fırsat',
    coverUrl: '/assets/images/game-assets/pixel-dungeon-2d.svg',
    publishedAt: '2026-11-17T12:10:00Z',
    attachments: [
      {
        id: 'att-7',
        fileName: 'zindan-seti-onizleme.svg',
        fileType: 'image',
        fileSizeKb: 640,
        url: '/assets/images/game-assets/pixel-dungeon-2d.svg',
      },
    ],
  },
  {
    id: 'ann-6',
    title: 'Planlı Sunucu Bakımı ve CDN Hızlandırma Çalışması Tamamlandı',
    summary:
      'Büyük boyutlu 3D ve ses paketlerinin indirme hızları Avrupa ve Türkiye uçlarıyla %60 artırıldı.',
    content:
      'Depolama altyapımız yeni nesil kenar sunucularına taşındı. Özellikle 1 GB üzerindeki Unreal Engine ve WAV arşiv paketlerinde indirme süreleri önemli ölçüde kısaltıldı.',
    category: 'Duyuru',
    coverUrl: '/assets/images/game-assets/rpg-audio-pack.jpg',
    publishedAt: '2026-11-10T08:45:00Z',
    attachments: [],
  },
];

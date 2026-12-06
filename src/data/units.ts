import type { UnitItem } from 'src/types';

export const INITIAL_UNITS: UnitItem[] = [
  {
    id: 'unit-1',
    slug: '3d-art',
    name: '3D Sanat ve Modelleme Birimi',
    shortDescription:
      'Modüler çevre setleri, karakter modelleme, PBR doku üretimi ve LOD optimizasyonu.',
    description:
      '3D Sanat ve Modelleme Birimi, hem stilize low-poly hem de gerçekçi PBR tabanlı oyun varlıklarının üretim ve teknik kontrol süreçlerini yönetir. Her modelin poligon bütçesi, UV açılımı ve iskelet (rig) uyumluluğu bu birim tarafından doğrulanır.',
    responsibilities: [
      'Low-poly ve yüksek detaylı 3D karakter/çevre paketlerinin geliştirilmesi',
      'Unity, Unreal Engine ve Godot için FBX / GLB aktarım doğrulaması',
      '4K PBR materyal kütüphanesi ve LOD optimizasyon testleri',
      'Topluluk üreticilerinin gönderdiği 3D paketlerin teknik incelemesi',
    ],
    tools: ['Blender', 'Substance 3D Painter', 'ZBrush', 'Marmoset Toolbag'],
    leadName: 'Kerem Aydın',
    contactEmail: '3dart@forgepixel.io',
    coverUrl: '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
  },
  {
    id: 'unit-2',
    slug: 'engine-tools',
    name: 'Oyun Motoru ve Araç Geliştirme Birimi',
    shortDescription:
      'Shader, VFX sistemleri, editör eklentileri ve çoklu oyun motoru entegrasyon paketleri.',
    description:
      'Oyun Motoru ve Araç Geliştirme Birimi, hazır varlıkların projelere tek tıkla kurulabilmesi için prefab, shader graph, Niagara parçacık sistemleri ve otomasyon scriptleri geliştirir.',
    responsibilities: [
      'URP, HDRP ve Unreal Niagara tabanlı görsel efekt paketlerinin hazırlanması',
      'Godot 4, Unity 6 ve Unreal 5.5 sürüm geçiş uyumluluk testleri',
      'Geliştirici dokümantasyonu ve örnek demo sahnelerinin oluşturulması',
      'Performans profili ve GPU kare süresi ölçümleri',
    ],
    tools: ['Unity', 'Unreal Engine', 'Godot', 'HLSL / GLSL'],
    leadName: 'Selin Yılmaz',
    contactEmail: 'engine@forgepixel.io',
    coverUrl: '/assets/images/game-assets/magic-vfx-shaders.svg',
  },
  {
    id: 'unit-3',
    slug: 'audio-lab',
    name: 'Ses Tasarımı ve Kompozisyon Birimi',
    shortDescription:
      'Oyun içi atmosfer sesleri, kesintisiz döngülü müzik parçaları ve interaktif ses paketleri.',
    description:
      'Ses Tasarımı ve Kompozisyon Birimi, RPG, FPS ve bağımsız 2D oyunlar için yüksek çözünürlüklü WAV/OGG arşivleri üretir. Tüm parçalar FMOD ve Wwise gibi ses ara katmanlarına uyumlu stem yapısında teslim edilir.',
    responsibilities: [
      'Orkestral, elektronik ve retro chiptune tema müziklerinin bestelenmesi',
      'Arayüz, savaş, çevre ve karakter etkileşim ses efektlerinin kaydı',
      '24-bit / 48 kHz mastering ve döngü (loop) noktası kontrolü',
      'Telifsiz ticari kullanım sertifikalarının hazırlanması',
    ],
    tools: ['FMOD Studio', 'Wwise', 'Ableton Live', 'Reaper'],
    leadName: 'Mert Demir',
    contactEmail: 'audio@forgepixel.io',
    coverUrl: '/assets/images/game-assets/rpg-audio-pack.jpg',
  },
  {
    id: 'unit-4',
    slug: 'qa-licensing',
    name: 'Kalite Kontrol ve Lisanslama Birimi',
    shortDescription:
      'İçerik onay süreçleri, telif doğrulama, geliştirici desteği ve lisans danışmanlığı.',
    description:
      'Kalite Kontrol ve Lisanslama Birimi, platformda yayınlanan her paketin açık kaynak, standart veya ticari lisans şartlarına tam uygunluğunu denetler ve müşteri ilişkileri süreçlerini yürütür.',
    responsibilities: [
      'Yayın öncesi dosya bütünlüğü ve güvenlik taraması',
      'Ticari, Standart ve CC0 Açık Kaynak lisans denetimleri',
      'Üniversite ve öğrenci toplulukları için ücretsiz lisans programı yönetimi',
      'Şikayet, öneri ve teknik destek taleplerinin çözümlenmesi',
    ],
    tools: ['Jira', 'GitHub Actions', 'License Scanner', 'Zendesk'],
    leadName: 'Zeynep Kaya',
    contactEmail: 'destek@forgepixel.io',
    coverUrl: '/assets/images/game-assets/cyberpunk-alley-3d.jpg',
  },
];

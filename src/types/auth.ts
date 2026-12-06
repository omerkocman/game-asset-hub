export type UserRole = 'admin' | 'developer';

export const USER_INTEREST_OPTIONS: string[] = [
  '3D Modelleme',
  'Karakter Tasarımı',
  'Çevre Tasarımı',
  'Low-Poly',
  'PBR Doku & Materyal',
  'Sculpting',
  'Animasyon & Rigging',
  '2D Sanat',
  'Pixel Art',
  'UI / UX Tasarımı',
  'İkon & Vektör',
  'VFX & Parçacık',
  'Shader & Materyal',
  'Oyun Müziği',
  'Ses Efektleri',
  'Atmosferik Ses',
  'Seviye Tasarımı',
  'Işıklandırma',
  'Oyun Programlama',
  'Yapay Zeka & Davranış',
  'Mobil Oyun',
  'Indie Geliştirme',
  'VR / AR',
  'Teknik Sanat',
];

export interface AuthUser {
  id: string;
  slug: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  bio?: string;
  interests?: string[];
  emailNotifications?: boolean;
  releaseAlerts?: boolean;
}

export interface LoginInput {
  email: string;
  password: string;
}

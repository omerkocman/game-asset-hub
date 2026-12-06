import { CONFIG } from 'src/config-global';

import { HomeView } from 'src/sections/home/view';

export default function Page() {
  return (
    <>
      <title>{`Ana Sayfa - ${CONFIG.appName}`}</title>
      <meta
        name="description"
        content="Oyun gelistirme projeleri icin 3D modeller, 2D arayuz kitleri, ses efektleri ve shader paketleri."
      />

      <HomeView />
    </>
  );
}

import { CONFIG } from 'src/config-global';

import { AssetDetailView } from 'src/sections/asset/view';

export default function Page() {
  return (
    <>
      <title>{`Paket Detayı - ${CONFIG.appName}`}</title>
      <AssetDetailView />
    </>
  );
}

import { CONFIG } from 'src/config-global';

import { AssetCatalogView } from 'src/sections/asset/view';

export default function Page() {
  return (
    <>
      <title>{`Asset Kütüphanesi - ${CONFIG.appName}`}</title>
      <AssetCatalogView />
    </>
  );
}

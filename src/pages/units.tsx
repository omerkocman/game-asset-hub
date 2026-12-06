import { CONFIG } from 'src/config-global';

import { UnitsView } from 'src/sections/corporate/view';

export default function Page() {
  return (
    <>
      <title>{`Üretim Birimleri - ${CONFIG.appName}`}</title>
      <UnitsView />
    </>
  );
}

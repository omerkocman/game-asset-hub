import { CONFIG } from 'src/config-global';

import { AboutView } from 'src/sections/corporate/view';

export default function Page() {
  return (
    <>
      <title>{`Hakkımızda - ${CONFIG.appName}`}</title>
      <AboutView />
    </>
  );
}

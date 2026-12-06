import { CONFIG } from 'src/config-global';

import { ContactView } from 'src/sections/contact/view';

export default function Page() {
  return (
    <>
      <title>{`İletişim - ${CONFIG.appName}`}</title>
      <ContactView />
    </>
  );
}

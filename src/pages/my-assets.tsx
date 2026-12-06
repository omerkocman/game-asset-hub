import { CONFIG } from 'src/config-global';

import { LibraryView } from 'src/sections/library/view/library-view';

export default function MyAssetsPage() {
  return (
    <>
      <title>{`Sahip Olduklarım - ${CONFIG.appName}`}</title>
      <LibraryView mode="owned" />
    </>
  );
}

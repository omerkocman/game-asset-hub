import { CONFIG } from 'src/config-global';

import { LibraryView } from 'src/sections/library/view/library-view';

export default function SavedAssetsPage() {
  return (
    <>
      <title>{`Kaydedilenler - ${CONFIG.appName}`}</title>
      <LibraryView mode="saved" />
    </>
  );
}

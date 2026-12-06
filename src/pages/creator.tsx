import { CONFIG } from 'src/config-global';

import { CreatorView } from 'src/sections/creator/view';

export default function Page() {
  return (
    <>
      <title>{`Üretici Profili - ${CONFIG.appName}`}</title>
      <CreatorView />
    </>
  );
}

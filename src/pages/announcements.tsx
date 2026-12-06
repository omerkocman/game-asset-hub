import { CONFIG } from 'src/config-global';

import { AnnouncementsView } from 'src/sections/announcement/view';

export default function Page() {
  return (
    <>
      <title>{`Duyurular - ${CONFIG.appName}`}</title>
      <AnnouncementsView />
    </>
  );
}

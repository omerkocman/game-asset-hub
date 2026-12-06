import { CONFIG } from 'src/config-global';

import { MissionVisionView } from 'src/sections/corporate/view';

export default function Page() {
  return (
    <>
      <title>{`Misyon & Vizyon - ${CONFIG.appName}`}</title>
      <MissionVisionView />
    </>
  );
}

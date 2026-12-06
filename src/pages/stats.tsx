import { CONFIG } from 'src/config-global';

import { StatsView } from 'src/sections/stats/view';

export default function Page() {
  return (
    <>
      <title>{`Sayılarla ForgePixel - ${CONFIG.appName}`}</title>
      <StatsView />
    </>
  );
}

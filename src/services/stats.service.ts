import type { PlatformStats } from 'src/types';

import { INITIAL_PLATFORM_STATS } from 'src/data';

export const statsService = {
  async getPlatformStats(): Promise<PlatformStats> {
    return INITIAL_PLATFORM_STATS;
  },
};

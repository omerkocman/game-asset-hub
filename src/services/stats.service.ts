import type { PlatformStats } from 'src/types';

import { INITIAL_PLATFORM_STATS } from 'src/data';

import { apiFetch } from './api-client';

export const statsService = {
  async getPlatformStats(): Promise<PlatformStats> {
    try {
      return await apiFetch<PlatformStats>('/api/stats');
    } catch {
      return INITIAL_PLATFORM_STATS;
    }
  },
};

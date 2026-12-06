import type { UnitItem } from 'src/types';

import { INITIAL_UNITS } from 'src/data';

import { apiFetch } from './api-client';

export const unitService = {
  async getAll(): Promise<UnitItem[]> {
    try {
      return await apiFetch<UnitItem[]>('/api/units');
    } catch {
      return INITIAL_UNITS;
    }
  },

  async getBySlug(slug: string): Promise<UnitItem | undefined> {
    try {
      return await apiFetch<UnitItem>(`/api/units/${encodeURIComponent(slug)}`);
    } catch {
      return INITIAL_UNITS.find((unit) => unit.slug === slug);
    }
  },
};

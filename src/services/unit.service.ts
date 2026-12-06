import type { UnitItem } from 'src/types';

import { INITIAL_UNITS } from 'src/data';

export const unitService = {
  async getAll(): Promise<UnitItem[]> {
    return INITIAL_UNITS;
  },

  async getBySlug(slug: string): Promise<UnitItem | undefined> {
    return INITIAL_UNITS.find((unit) => unit.slug === slug);
  },
};

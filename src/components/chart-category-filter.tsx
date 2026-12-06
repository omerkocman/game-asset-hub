import type { AssetItem, AssetCategory } from 'src/types';
import type { Theme, SxProps } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Select from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';

import { ASSET_CATEGORY_LABELS } from 'src/data';

export const ALL_ASSET_CATEGORIES: AssetCategory[] = [
  '3d-models',
  '2d-ui',
  'audio',
  'vfx-shaders',
];

export function getAvailableCategories(assets: AssetItem[]): AssetCategory[] {
  return ALL_ASSET_CATEGORIES.filter((cat) => assets.some((item) => item.category === cat));
}

export function formatSelectedCategoriesLabel(selected: AssetCategory[]): string {
  if (selected.length === 0) return 'Tümü';
  return selected.map((cat) => ASSET_CATEGORY_LABELS[cat]).join(' + ');
}

type ChartCategoryFilterProps = {
  selected: AssetCategory[];
  availableCategories: AssetCategory[];
  onChange: (next: AssetCategory[]) => void;
  sx?: SxProps<Theme>;
};

export function ChartCategoryFilter({
  selected,
  availableCategories,
  onChange,
  sx,
}: ChartCategoryFilterProps) {
  const handleToggle = (value: string[]) => {
    if (value.includes('__all__')) {
      onChange([]);
      return;
    }
    const valid = value.filter((v): v is AssetCategory =>
      availableCategories.includes(v as AssetCategory)
    );
    if (valid.length === availableCategories.length) {
      onChange([]);
      return;
    }
    onChange(valid);
  };

  return (
    <Box sx={[...(Array.isArray(sx) ? sx : [sx])]}>
      <Select
        multiple
        displayEmpty
        size="small"
        value={selected}
        onChange={(event) => {
          const val = event.target.value;
          handleToggle(typeof val === 'string' ? val.split(',') : val);
        }}
        renderValue={(vals) => {
          if (vals.length === 0) {
            return (
              <Typography variant="body2" fontWeight={600}>
                Tümü
              </Typography>
            );
          }
          return (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {vals.map((cat) => (
                <Chip
                  key={cat}
                  label={ASSET_CATEGORY_LABELS[cat]}
                  size="small"
                  color="primary"
                  variant="filled"
                  sx={{ height: 20, fontSize: 11 }}
                />
              ))}
            </Box>
          );
        }}
        sx={{ minWidth: 132, maxWidth: 210 }}
      >
        <MenuItem value="__all__">
          <Checkbox size="small" checked={selected.length === 0} />
          <ListItemText primary="Tümü" />
        </MenuItem>

        {ALL_ASSET_CATEGORIES.map((cat) => {
          const hasData = availableCategories.includes(cat);
          const isChecked = selected.includes(cat);

          return (
            <MenuItem key={cat} value={cat} disabled={!hasData}>
              <Checkbox size="small" checked={isChecked} disabled={!hasData} />
              <ListItemText
                primary={ASSET_CATEGORY_LABELS[cat]}
                secondary={!hasData ? 'Ürün yok' : undefined}
              />
            </MenuItem>
          );
        })}
      </Select>
    </Box>
  );
}

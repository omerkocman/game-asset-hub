import type { IconifyName } from 'src/components/iconify';
import type { AssetItem, LicenseType, AssetCategory } from 'src/types';

import { useState } from 'react';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import Slider from '@mui/material/Slider';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';

import { ASSET_CATEGORY_TREE } from 'src/data';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

export type AssetFilterState = {
  licenses: LicenseType[];
  formats: string[];
  priceRange: [number, number];
  onlyFree: boolean;
  sizeRange: [number, number];
  minDownloads: number;
};

export const MAX_PRICE_TL = 1000;
export const MAX_FILE_SIZE_MB = 1500;
export const MAX_DOWNLOADS = 3500;

export const DEFAULT_ASSET_FILTERS: AssetFilterState = {
  licenses: [],
  formats: [],
  priceRange: [0, MAX_PRICE_TL],
  onlyFree: false,
  sizeRange: [0, MAX_FILE_SIZE_MB],
  minDownloads: 0,
};

const CATEGORY_ICONS: Record<AssetCategory, IconifyName> = {
  '3d-models': 'solar:box-bold-duotone',
  '2d-ui': 'solar:layers-bold-duotone',
  audio: 'solar:music-notes-bold-duotone',
  'vfx-shaders': 'solar:magic-stick-3-bold-duotone',
};

const LICENSES: LicenseType[] = ['Ticari', 'Standart', 'Açık Kaynak'];
const FILE_TYPES = [
  '.fbx',
  '.glb',
  '.blend',
  '.png',
  '.svg',
  '.psd',
  '.wav',
  '.ogg',
  '.unitypackage',
  '.uasset',
  '.aseprite',
];

type Props = {
  allAssets: AssetItem[];
  activeCategory?: AssetCategory;
  activeSubCategory?: string;
  filters: AssetFilterState;
  onSelectCategory: (category: 'all' | AssetCategory, subCategory?: string) => void;
  onFiltersChange: (next: AssetFilterState) => void;
  onReset: () => void;
  activeFilterCount: number;
};

export function AssetFilterSidebar({
  allAssets,
  activeCategory,
  activeSubCategory,
  filters,
  onSelectCategory,
  onFiltersChange,
  onReset,
  activeFilterCount,
}: Props) {
  const [expanded, setExpanded] = useState<Record<AssetCategory, boolean>>({
    '3d-models': true,
    '2d-ui': true,
    audio: false,
    'vfx-shaders': false,
  });

  const toggleExpand = (key: AssetCategory) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleLicense = (license: LicenseType) => {
    const exists = filters.licenses.includes(license);
    onFiltersChange({
      ...filters,
      licenses: exists
        ? filters.licenses.filter((item) => item !== license)
        : [...filters.licenses, license],
    });
  };

  const toggleFormat = (format: string) => {
    const exists = filters.formats.includes(format);
    onFiltersChange({
      ...filters,
      formats: exists
        ? filters.formats.filter((item) => item !== format)
        : [...filters.formats, format],
    });
  };

  return (
    <Stack spacing={2.5}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" spacing={1} alignItems="center">
          <Iconify icon="ic:round-filter-list" width={20} sx={{ color: 'primary.main' }} />
          <Typography variant="subtitle1">Filtreler</Typography>
          {activeFilterCount > 0 && (
            <Label color="primary" variant="filled">
              {activeFilterCount}
            </Label>
          )}
        </Stack>

        {activeFilterCount > 0 && (
          <Button
            size="small"
            color="error"
            onClick={onReset}
            startIcon={<Iconify icon="solar:restart-bold" width={15} />}
          >
            Sıfırla
          </Button>
        )}
      </Stack>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
          Kategoriler
        </Typography>

        <Stack spacing={0.25}>
          <Button
            fullWidth
            size="small"
            color={!activeCategory ? 'primary' : 'inherit'}
            variant={!activeCategory ? 'contained' : 'text'}
            onClick={() => onSelectCategory('all')}
            sx={{ justifyContent: 'space-between', px: 1.25, py: 0.6 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Iconify icon="solar:gamepad-bold-duotone" width={16} />
              <span>Tümü</span>
            </Stack>
            <Typography variant="caption" fontWeight={600}>
              {allAssets.length}
            </Typography>
          </Button>

          {ASSET_CATEGORY_TREE.map((node) => {
            const catCount = allAssets.filter((item) => item.category === node.key).length;
            const isCatSelected = activeCategory === node.key && !activeSubCategory;
            const isExpanded = expanded[node.key] || activeCategory === node.key;

            return (
              <Box key={node.key}>
                <Stack direction="row" alignItems="center">
                  <Button
                    fullWidth
                    size="small"
                    color={isCatSelected ? 'primary' : 'inherit'}
                    variant={isCatSelected ? 'contained' : 'text'}
                    onClick={() => onSelectCategory(node.key)}
                    sx={{
                      justifyContent: 'space-between',
                      px: 1.25,
                      py: 0.6,
                      fontWeight: activeCategory === node.key ? 700 : 500,
                    }}
                  >
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Iconify icon={CATEGORY_ICONS[node.key]} width={16} />
                      <span>{node.label}</span>
                    </Stack>
                    <Box
                      component="span"
                      sx={{
                        px: 0.85,
                        py: 0.15,
                        fontSize: 11,
                        fontWeight: 600,
                        borderRadius: 0.75,
                        bgcolor: isCatSelected ? 'rgba(255,255,255,0.22)' : 'action.hover',
                      }}
                    >
                      {catCount}
                    </Box>
                  </Button>

                  <Button
                    size="small"
                    color="inherit"
                    onClick={() => toggleExpand(node.key)}
                    sx={{ minWidth: 28, px: 0.5 }}
                    aria-label={`${node.label} alt kategorileri`}
                  >
                    <Iconify
                      width={14}
                      icon={isExpanded ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'}
                    />
                  </Button>
                </Stack>

                <Collapse in={isExpanded} unmountOnExit>
                  <Stack spacing={0.25} sx={{ pl: 2.25, py: 0.25 }}>
                    {node.subCategories.map((sub) => {
                      const subCount = allAssets.filter(
                        (item) => item.category === node.key && item.subCategory === sub.key
                      ).length;
                      const isSubSelected =
                        activeCategory === node.key && activeSubCategory === sub.key;

                      return (
                        <Button
                          key={sub.key}
                          fullWidth
                          size="small"
                          color={isSubSelected ? 'primary' : 'inherit'}
                          onClick={() => onSelectCategory(node.key, sub.key)}
                          sx={{
                            justifyContent: 'space-between',
                            px: 1.25,
                            py: 0.45,
                            typography: 'caption',
                            fontWeight: isSubSelected ? 700 : 500,
                            color: isSubSelected ? 'primary.main' : 'text.secondary',
                            bgcolor: isSubSelected
                              ? (theme) => varAlpha(theme.vars.palette.primary.mainChannel, 0.1)
                              : 'transparent',
                          }}
                        >
                          <span>{sub.label}</span>
                          <Box
                            component="span"
                            sx={{
                              px: 0.75,
                              py: 0.1,
                              fontSize: 11,
                              fontWeight: 600,
                              borderRadius: 0.75,
                              bgcolor: isSubSelected ? 'rgba(24,119,242,0.14)' : 'action.hover',
                            }}
                          >
                            {subCount}
                          </Box>
                        </Button>
                      );
                    })}
                  </Stack>
                </Collapse>
              </Box>
            );
          })}
        </Stack>
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
          Dosya Tipi
        </Typography>
        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
          {FILE_TYPES.map((format) => {
            const selected = filters.formats.includes(format);
            return (
              <Chip
                key={format}
                label={format}
                size="small"
                clickable
                color={selected ? 'primary' : 'default'}
                variant={selected ? 'filled' : 'outlined'}
                onClick={() => toggleFormat(format)}
              />
            );
          })}
        </Stack>
      </Box>

      <Divider />

      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="subtitle2">Fiyat Aralığı</Typography>
          <Typography variant="caption" color="primary.main" fontWeight={600}>
            {filters.onlyFree ? 'Ücretsiz' : `${filters.priceRange[0]} - ${filters.priceRange[1]} TL`}
          </Typography>
        </Stack>
        <Box sx={{ px: 1 }}>
          <Slider
            size="small"
            disabled={filters.onlyFree}
            value={filters.priceRange}
            min={0}
            max={MAX_PRICE_TL}
            step={50}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) => `${value} TL`}
            onChange={(_, value) =>
              onFiltersChange({
                ...filters,
                priceRange: value as [number, number],
              })
            }
          />
        </Box>
        <FormControlLabel
          control={
            <Switch
              size="small"
              checked={filters.onlyFree}
              onChange={(event) =>
                onFiltersChange({ ...filters, onlyFree: event.target.checked })
              }
            />
          }
          label={<Typography variant="body2">Sadece Ücretsiz Paketler</Typography>}
        />
      </Box>

      <Divider />

      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="subtitle2">Dosya Boyutu</Typography>
          <Typography variant="caption" color="primary.main" fontWeight={600}>
            {filters.sizeRange[0]} - {filters.sizeRange[1]} MB
          </Typography>
        </Stack>
        <Box sx={{ px: 1 }}>
          <Slider
            size="small"
            value={filters.sizeRange}
            min={0}
            max={MAX_FILE_SIZE_MB}
            step={50}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) => `${value} MB`}
            onChange={(_, value) =>
              onFiltersChange({
                ...filters,
                sizeRange: value as [number, number],
              })
            }
          />
        </Box>
      </Box>

      <Divider />

      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="subtitle2">Min. İndirme</Typography>
          <Typography variant="caption" color="primary.main" fontWeight={600}>
            {filters.minDownloads.toLocaleString('tr-TR')}+
          </Typography>
        </Stack>
        <Box sx={{ px: 1 }}>
          <Slider
            size="small"
            value={filters.minDownloads}
            min={0}
            max={MAX_DOWNLOADS}
            step={250}
            valueLabelDisplay="auto"
            onChange={(_, value) =>
              onFiltersChange({
                ...filters,
                minDownloads: value as number,
              })
            }
          />
        </Box>
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 0.75 }}>
          Lisans Türü
        </Typography>
        <Stack>
          {LICENSES.map((license) => (
            <FormControlLabel
              key={license}
              control={
                <Checkbox
                  size="small"
                  checked={filters.licenses.includes(license)}
                  onChange={() => toggleLicense(license)}
                />
              }
              label={<Typography variant="body2">{license}</Typography>}
            />
          ))}
        </Stack>
      </Box>
    </Stack>
  );
}

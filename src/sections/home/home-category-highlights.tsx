import type { AssetItem, AssetCategory } from 'src/types';
import type { IconifyName } from 'src/components/iconify';

import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

type Props = {
  assets: AssetItem[];
};

const CATEGORY_CARDS: {
  key: AssetCategory;
  title: string;
  description: string;
  icon: IconifyName;
  color: 'primary' | 'secondary' | 'warning' | 'info';
}[] = [
  {
    key: '3d-models',
    title: '3D Modeller',
    description: 'Modüler sahneler, karakterler ve PBR dokular',
    icon: 'solar:box-bold-duotone',
    color: 'primary',
  },
  {
    key: '2d-ui',
    title: '2D & UI Kitleri',
    description: 'HUD arayüzleri, ikonlar ve pixel art setleri',
    icon: 'solar:layers-bold-duotone',
    color: 'secondary',
  },
  {
    key: 'audio',
    title: 'Ses & Müzik',
    description: 'Döngülü soundtrack ve oyun içi ses efektleri',
    icon: 'solar:music-notes-bold-duotone',
    color: 'warning',
  },
  {
    key: 'vfx-shaders',
    title: 'VFX & Shader',
    description: 'Parçacık sistemleri ve özel materyal efektleri',
    icon: 'solar:magic-stick-3-bold-duotone',
    color: 'info',
  },
];

export function HomeCategoryHighlights({ assets }: Props) {
  const router = useRouter();

  return (
    <Grid container spacing={3}>
      {CATEGORY_CARDS.map((card) => {
        const count = assets.filter((item) => item.category === card.key).length;

        return (
          <Grid key={card.key} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card
              onClick={() => router.push(`/assets/${card.key}`)}
              sx={{
                p: 3,
                height: 1,
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Stack spacing={2} height={1} justifyContent="space-between">
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box
                    sx={(theme) => ({
                      width: 46,
                      height: 46,
                      borderRadius: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: `${card.color}.main`,
                      bgcolor: varAlpha(theme.vars.palette[card.color].mainChannel, 0.12),
                    })}
                  >
                    <Iconify icon={card.icon} width={26} />
                  </Box>

                  <Label
                    color={card.color}
                    variant="soft"
                    endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={14} />}
                  >
                    {count} Paket
                  </Label>
                </Stack>

                <Box>
                  <Typography variant="h6" sx={{ mb: 0.5 }}>
                    {card.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {card.description}
                  </Typography>
                </Box>
              </Stack>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}

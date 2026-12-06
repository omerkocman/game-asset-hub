import type { UnitItem } from 'src/types';

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { unitService } from 'src/services';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

export function UnitsView() {
  const { slug } = useParams<{ slug?: string }>();
  const [units, setUnits] = useState<UnitItem[]>([]);

  useEffect(() => {
    let active = true;

    async function loadUnits() {
      const data = await unitService.getAll();
      if (active) {
        setUnits(data);
      }
    }

    loadUnits();

    return () => {
      active = false;
    };
  }, []);

  const selectedUnit = slug ? units.find((u) => u.slug === slug) : undefined;

  if (slug && selectedUnit) {
    return (
      <DashboardContent maxWidth="xl">
        <Button
          component={RouterLink}
          href="/units"
          color="inherit"
          size="small"
          sx={{ mb: 3 }}
          startIcon={
            <Iconify
              icon="eva:arrow-ios-forward-fill"
              width={16}
              sx={{ transform: 'rotate(180deg)' }}
            />
          }
        >
          Tüm Birimler
        </Button>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, lg: 7 }}>
            <Card sx={{ overflow: 'hidden', mb: 3 }}>
              <Box
                component="img"
                src={selectedUnit.coverUrl}
                alt={selectedUnit.name}
                sx={{ width: 1, height: 280, objectFit: 'cover', display: 'block' }}
              />
              <Box sx={{ p: { xs: 3, md: 4 } }}>
                <Typography variant="h4" sx={{ mb: 1.5 }}>
                  {selectedUnit.name}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  {selectedUnit.description}
                </Typography>

                <Typography variant="h6" sx={{ mb: 1.5 }}>
                  Sorumluluk Alanları
                </Typography>
                <Stack spacing={1.25}>
                  {selectedUnit.responsibilities.map((item) => (
                    <Stack key={item} direction="row" spacing={1.25} alignItems="center">
                      <Iconify
                        icon="solar:check-circle-bold"
                        width={20}
                        sx={{ color: 'primary.main', flexShrink: 0 }}
                      />
                      <Typography variant="body2">{item}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, lg: 5 }}>
            <Card sx={{ p: 3 }}>
              <Stack spacing={2.5}>
                <Typography variant="h6">Birim Bilgileri</Typography>

                <Stack spacing={1}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="solar:users-group-rounded-bold-duotone" width={18} sx={{ color: 'primary.main' }} />
                    <Typography variant="body2" color="text.secondary">
                      Birim Sorumlusu: <strong>{selectedUnit.leadName}</strong>
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Iconify icon="solar:letter-bold-duotone" width={18} sx={{ color: 'primary.main' }} />
                    <Typography variant="body2" color="text.secondary">
                      İletişim: <strong>{selectedUnit.contactEmail}</strong>
                    </Typography>
                  </Stack>
                </Stack>

                <Divider />

                <Box>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Kullanılan Yazılımlar ve Araçlar
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {selectedUnit.tools.map((tool) => (
                      <Chip key={tool} label={tool} size="small" color="primary" variant="outlined" />
                    ))}
                  </Stack>
                </Box>

                <Button
                  component={RouterLink}
                  href="/contact"
                  variant="contained"
                  fullWidth
                  startIcon={<Iconify icon="solar:letter-bold-duotone" width={18} />}
                >
                  Birimle İletişime Geç
                </Button>
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </DashboardContent>
    );
  }

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h4">Birimlerimiz</Typography>
        <Typography variant="body2" color="text.secondary">
          ForgePixel bünyesinde dijital varlıkların teknik uyumluluk, kalite kontrolü ve lisans
          denetimini yürüten uzman birimlerimiz.
        </Typography>
      </Stack>

      <Grid container spacing={3}>
        {units.map((unit) => (
          <Grid key={unit.id} size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                height: 1,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              <Box
                component="img"
                src={unit.coverUrl}
                alt={unit.name}
                sx={{ width: 1, height: 195, objectFit: 'cover' }}
              />

              <Stack spacing={1.5} sx={{ p: 3, flexGrow: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Label
                    color="info"
                    variant="soft"
                    startIcon={<Iconify icon="solar:users-group-rounded-bold-duotone" width={14} />}
                  >
                    {unit.leadName}
                  </Label>
                  <Typography variant="caption" color="text.secondary">
                    {unit.contactEmail}
                  </Typography>
                </Stack>

                <Typography variant="h6">{unit.name}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                  {unit.shortDescription}
                </Typography>

                <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                  {unit.tools.map((tool) => (
                    <Chip key={tool} label={tool} size="small" variant="outlined" />
                  ))}
                </Stack>

                <Box sx={{ pt: 1 }}>
                  <Button
                    component={RouterLink}
                    href={`/units/${unit.slug}`}
                    variant="outlined"
                    color="inherit"
                    size="small"
                    endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={16} />}
                  >
                    Birim Detayı
                  </Button>
                </Box>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>
    </DashboardContent>
  );
}

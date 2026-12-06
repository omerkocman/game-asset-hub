import type { AnnouncementItem, AnnouncementCategory } from 'src/types';

import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { announcementService } from 'src/services';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { AnnouncementModal } from 'src/sections/home/announcement-modal';
import { ANNOUNCEMENT_BADGE_META } from 'src/sections/home/home-announcements';

const CATEGORIES: ('Tümü' | AnnouncementCategory)[] = [
  'Tümü',
  'Duyuru',
  'Kampanya',
  'Fırsat',
  'Güncelleme',
];

export function AnnouncementsView() {
  const [items, setItems] = useState<AnnouncementItem[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Tümü' | AnnouncementCategory>('Tümü');
  const [selected, setSelected] = useState<AnnouncementItem | null>(null);

  useEffect(() => {
    let active = true;

    async function loadData() {
      const data = await announcementService.getAll();
      if (active) {
        setItems(data);
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, []);

  const filtered = items.filter((item) => {
    const matchesCategory = activeCategory === 'Tümü' || item.category === activeCategory;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h4">Duyurular ve Kampanyalar</Typography>
        <Typography variant="body2" color="text.secondary">
          En yeniden en eskiye doğru sıralanmış platform duyuruları, kampanyalar ve güncellemeler.
        </Typography>
      </Stack>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', md: 'center' }}
        justifyContent="space-between"
        sx={{ mb: 4 }}
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {CATEGORIES.map((category) => (
            <Chip
              key={category}
              label={category}
              clickable
              icon={
                category !== 'Tümü' ? (
                  <Iconify icon={ANNOUNCEMENT_BADGE_META[category].icon} width={15} />
                ) : undefined
              }
              color={activeCategory === category ? 'primary' : 'default'}
              variant={activeCategory === category ? 'filled' : 'outlined'}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </Stack>

        <TextField
          size="small"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Duyurularda ara..."
          sx={{ minWidth: { sm: 280 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" width={18} sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Stack>

      <Grid container spacing={3}>
        {filtered.map((item) => {
          const badge = ANNOUNCEMENT_BADGE_META[item.category];

          return (
            <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                onClick={() => setSelected(item)}
                sx={{
                  height: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <Box
                  component="img"
                  src={item.coverUrl}
                  alt={item.title}
                  sx={{ width: 1, height: 185, objectFit: 'cover' }}
                />

                <Stack spacing={1.5} sx={{ p: 2.5, flexGrow: 1 }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Label
                      color={badge.color}
                      variant="soft"
                      startIcon={<Iconify icon={badge.icon} width={14} />}
                    >
                      {item.category}
                    </Label>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Iconify icon="solar:clock-circle-outline" width={14} sx={{ color: 'text.disabled' }} />
                      <Typography variant="caption" color="text.secondary">
                        {dayjs(item.publishedAt).format('DD.MM.YYYY')}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Typography variant="subtitle1">{item.title}</Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                    {item.summary}
                  </Typography>

                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'primary.main' }}>
                      <Typography variant="caption" fontWeight={600}>
                        Detayları Gör
                      </Typography>
                      <Iconify icon="eva:arrow-ios-forward-fill" width={14} />
                    </Stack>
                    {item.attachments.length > 0 && (
                      <Label
                        color="default"
                        variant="soft"
                        startIcon={<Iconify icon="solar:document-text-bold" width={13} />}
                      >
                        {item.attachments.length} dosya eki
                      </Label>
                    )}
                  </Stack>
                </Stack>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {filtered.length === 0 && (
        <Card sx={{ p: 5, textAlign: 'center' }}>
          <Typography variant="subtitle1">Arama kriterlerinize uygun duyuru bulunamadı.</Typography>
        </Card>
      )}

      <AnnouncementModal
        open={Boolean(selected)}
        announcement={selected}
        onClose={() => setSelected(null)}
      />
    </DashboardContent>
  );
}

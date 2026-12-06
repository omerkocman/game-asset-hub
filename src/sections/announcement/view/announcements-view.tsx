import type {
  AnnouncementItem,
  AttachmentFileType,
  AnnouncementCategory,
} from 'src/types';

import dayjs from 'dayjs';
import { useSearchParams } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import Switch from '@mui/material/Switch';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import FormControlLabel from '@mui/material/FormControlLabel';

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

const FILE_TYPES: { key: 'all' | AttachmentFileType; label: string }[] = [
  { key: 'all', label: 'Tümü' },
  { key: 'pdf', label: '.pdf' },
  { key: 'word', label: '.docx / .doc' },
  { key: 'image', label: '.png / .jpg / .svg' },
];

type DateRangeKey = 'all' | '7d' | '30d' | '90d';
type SortOrder = 'newest' | 'oldest';

const DATE_RANGES: { key: DateRangeKey; label: string; days?: number }[] = [
  { key: 'all', label: 'Tüm Tarihler' },
  { key: '7d', label: 'Son 7 Gün', days: 7 },
  { key: '30d', label: 'Son 30 Gün', days: 30 },
  { key: '90d', label: 'Son 90 Gün', days: 90 },
];

export function AnnouncementsView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState<AnnouncementItem[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Tümü' | AnnouncementCategory>('Tümü');
  const [fileType, setFileType] = useState<'all' | AttachmentFileType>('all');
  const [dateRange, setDateRange] = useState<DateRangeKey>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [onlyWithAttachments, setOnlyWithAttachments] = useState(false);
  const [selected, setSelected] = useState<AnnouncementItem | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const requestedId = searchParams.get('id');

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

  useEffect(() => {
    if (!requestedId || items.length === 0) return;
    const target = items.find((item) => item.id === requestedId);
    if (target) {
      setSelected(target);
    }
  }, [requestedId, items]);

  const handleCloseModal = () => {
    setSelected(null);
    if (requestedId) {
      setSearchParams({}, { replace: true });
    }
  };

  const activeFilterCount =
    (activeCategory !== 'Tümü' ? 1 : 0) +
    (fileType !== 'all' ? 1 : 0) +
    (dateRange !== 'all' ? 1 : 0) +
    (onlyWithAttachments ? 1 : 0);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const rangeMeta = DATE_RANGES.find((r) => r.key === dateRange);
    const cutoffMs = rangeMeta?.days ? Date.now() - rangeMeta.days * 24 * 60 * 60 * 1000 : null;

    const list = items.filter((item) => {
      const matchesCategory = activeCategory === 'Tümü' || item.category === activeCategory;
      const matchesHasAttachment = !onlyWithAttachments || item.attachments.length > 0;
      const matchesFileType =
        fileType === 'all' || item.attachments.some((att) => att.fileType === fileType);
      const matchesDate = !cutoffMs || new Date(item.publishedAt).getTime() >= cutoffMs;
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query);

      return (
        matchesCategory &&
        matchesHasAttachment &&
        matchesFileType &&
        matchesDate &&
        matchesSearch
      );
    });

    return [...list].sort((a, b) => {
      const timeA = new Date(a.publishedAt).getTime();
      const timeB = new Date(b.publishedAt).getTime();
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });
  }, [items, activeCategory, fileType, dateRange, sortOrder, onlyWithAttachments, search]);

  const handleReset = () => {
    setActiveCategory('Tümü');
    setFileType('all');
    setDateRange('all');
    setSortOrder('newest');
    setOnlyWithAttachments(false);
    setSearch('');
  };

  const sidebarContent = (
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
            onClick={handleReset}
            startIcon={<Iconify icon="solar:restart-bold" width={15} />}
          >
            Sıfırla
          </Button>
        )}
      </Stack>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
          Tarih Aralığı
        </Typography>
        <Stack spacing={0.5}>
          {DATE_RANGES.map((range) => {
            const isSelected = dateRange === range.key;
            return (
              <Box
                key={range.key}
                onClick={() => setDateRange(range.key)}
                sx={(theme) => ({
                  px: 1.25,
                  py: 0.75,
                  borderRadius: 1,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  bgcolor: isSelected ? theme.vars.palette.action.selected : 'transparent',
                  '&:hover': { bgcolor: theme.vars.palette.action.hover },
                })}
              >
                <Typography
                  variant="body2"
                  fontWeight={isSelected ? 700 : 500}
                  color={isSelected ? 'primary.main' : 'text.primary'}
                >
                  {range.label}
                </Typography>
              </Box>
            );
          })}
        </Stack>
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
          Kategori
        </Typography>
        <Stack spacing={0.5}>
          {CATEGORIES.map((category) => {
            const count =
              category === 'Tümü'
                ? items.length
                : items.filter((item) => item.category === category).length;
            const isSelected = activeCategory === category;

            return (
              <Button
                key={category}
                fullWidth
                size="small"
                color={isSelected ? 'primary' : 'inherit'}
                variant={isSelected ? 'contained' : 'text'}
                onClick={() => {
                  setActiveCategory(category);
                  setMobileFiltersOpen(false);
                }}
                sx={{ justifyContent: 'space-between', px: 1.25, py: 0.75 }}
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  {category !== 'Tümü' && (
                    <Iconify icon={ANNOUNCEMENT_BADGE_META[category].icon} width={16} />
                  )}
                  <span>{category}</span>
                </Stack>
                <Typography
                  variant="caption"
                  sx={{ opacity: isSelected ? 0.9 : 0.65, fontWeight: 600 }}
                >
                  {count}
                </Typography>
              </Button>
            );
          })}
        </Stack>
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
          Ekli Dosya Tipi
        </Typography>
        <Stack spacing={0.5}>
          {FILE_TYPES.map((item) => {
            const isSelected = fileType === item.key;
            return (
              <Button
                key={item.key}
                fullWidth
                size="small"
                color={isSelected ? 'primary' : 'inherit'}
                variant={isSelected ? 'contained' : 'text'}
                onClick={() => setFileType(item.key)}
                sx={{ justifyContent: 'flex-start', px: 1.25, py: 0.75 }}
              >
                {item.label}
              </Button>
            );
          })}
        </Stack>
      </Box>

      <Divider />

      <FormControlLabel
        control={
          <Switch
            size="small"
            checked={onlyWithAttachments}
            onChange={(event) => setOnlyWithAttachments(event.target.checked)}
          />
        }
        label={<Typography variant="body2">Sadece Ekli Dosyası Olanlar</Typography>}
      />
    </Stack>
  );

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={0.75} sx={{ mb: 3 }}>
        <Typography variant="h4">Duyurular ve Kampanyalar</Typography>
        <Typography variant="body2" color="text.secondary">
          En yeniden en eskiye doğru sıralanmış platform duyuruları, kampanyalar ve güncellemeler.
        </Typography>
      </Stack>

      <Grid container spacing={3} alignItems="flex-start">
        <Grid size={{ xs: 12, lg: 3 }} sx={{ display: { xs: 'none', lg: 'block' } }}>
          <Card sx={{ p: 2.5, position: 'sticky', top: 132 }}>{sidebarContent}</Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 9 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            alignItems={{ xs: 'stretch', sm: 'center' }}
            justifyContent="space-between"
            sx={{ mb: 3 }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Button
                variant="outlined"
                color="inherit"
                startIcon={<Iconify icon="ic:round-filter-list" width={18} />}
                onClick={() => setMobileFiltersOpen(true)}
                sx={{ display: { xs: 'inline-flex', lg: 'none' } }}
              >
                Filtreler {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
              </Button>

              <Typography variant="body2" color="text.secondary">
                <strong>{filtered.length}</strong> duyuru listeleniyor
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1.25} alignItems="center" flexWrap="wrap" useFlexGap>
              <Select
                size="small"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value as SortOrder)}
                sx={{ minWidth: 135 }}
              >
                <MenuItem value="newest">En Yeni</MenuItem>
                <MenuItem value="oldest">En Eski</MenuItem>
              </Select>

              <TextField
                size="small"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Duyurularda ara..."
                sx={{ minWidth: { sm: 240 } }}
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
                      sx={{ width: 1, height: 175, objectFit: 'cover' }}
                    />

                    <Stack spacing={1.5} sx={{ p: 2.25, flexGrow: 1 }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Label
                          color={badge.color}
                          variant="soft"
                          startIcon={<Iconify icon={badge.icon} width={14} />}
                        >
                          {item.category}
                        </Label>
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <Iconify
                            icon="solar:clock-circle-outline"
                            width={14}
                            sx={{ color: 'text.disabled' }}
                          />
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
                        <Stack
                          direction="row"
                          spacing={0.5}
                          alignItems="center"
                          sx={{ color: 'primary.main' }}
                        >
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
              <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
                Arama kriterlerinize uygun duyuru bulunamadı.
              </Typography>
              <Button variant="outlined" onClick={handleReset}>
                Filtreleri Temizle
              </Button>
            </Card>
          )}
        </Grid>
      </Grid>

      <Drawer
        anchor="left"
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        slotProps={{ paper: { sx: { width: 300, p: 2.5 } } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
          <IconButton onClick={() => setMobileFiltersOpen(false)} aria-label="Kapat">
            <Iconify icon="mingcute:close-line" width={20} />
          </IconButton>
        </Box>
        {sidebarContent}
      </Drawer>

      <AnnouncementModal
        open={Boolean(selected)}
        announcement={selected}
        onClose={handleCloseModal}
      />
    </DashboardContent>
  );
}

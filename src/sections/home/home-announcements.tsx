import type { IconifyName } from 'src/components/iconify';
import type { AnnouncementItem, AnnouncementCategory } from 'src/types';

import dayjs from 'dayjs';
import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';

import { RouterLink } from 'src/routes/components';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { AnnouncementModal } from './announcement-modal';

type Props = {
  announcements: AnnouncementItem[];
};

export const ANNOUNCEMENT_BADGE_META: Record<
  AnnouncementCategory,
  { color: 'primary' | 'secondary' | 'warning' | 'info'; icon: IconifyName }
> = {
  Duyuru: { color: 'info', icon: 'solar:megaphone-bold' },
  Kampanya: { color: 'warning', icon: 'solar:tag-price-bold' },
  Fırsat: { color: 'secondary', icon: 'solar:star-bold' },
  Güncelleme: { color: 'primary', icon: 'solar:bolt-bold' },
};

export function HomeAnnouncements({ announcements }: Props) {
  const [selected, setSelected] = useState<AnnouncementItem | null>(null);

  return (
    <>
      <Card>
        <CardHeader
          avatar={<Iconify icon="solar:megaphone-bold" width={24} sx={{ color: 'primary.main' }} />}
          title="Duyurular, Fırsatlar ve Kampanyalar"
          subheader="Detayları ve ekli dosyaları görmek için ilgili duyuruya tıklayın"
          sx={{ mb: 1 }}
        />

        <Box>
          {announcements.map((item) => {
            const badge = ANNOUNCEMENT_BADGE_META[item.category];

            return (
              <Box
                key={item.id}
                onClick={() => setSelected(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelected(item);
                  }
                }}
                sx={(theme) => ({
                  py: 2,
                  px: 3,
                  gap: 2,
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                  borderBottom: `dashed 1px ${theme.vars.palette.divider}`,
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                })}
              >
                <Avatar
                  variant="rounded"
                  alt={item.title}
                  src={item.coverUrl}
                  sx={{ width: 54, height: 54, flexShrink: 0 }}
                />

                <ListItemText
                  primary={
                    <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" useFlexGap>
                      <Label
                        color={badge.color}
                        variant="soft"
                        startIcon={<Iconify icon={badge.icon} width={14} />}
                      >
                        {item.category}
                      </Label>
                      <Typography variant="subtitle2" noWrap>
                        {item.title}
                      </Typography>
                    </Stack>
                  }
                  secondary={item.summary}
                  slotProps={{
                    secondary: {
                      noWrap: true,
                      sx: { mt: 0.5 },
                    },
                  }}
                />

                <Stack
                  alignItems="flex-end"
                  spacing={0.5}
                  sx={{ flexShrink: 0, display: { xs: 'none', sm: 'flex' } }}
                >
                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <Iconify icon="solar:clock-circle-outline" width={14} sx={{ color: 'text.disabled' }} />
                    <Typography variant="caption" color="text.secondary">
                      {dayjs(item.publishedAt).format('DD.MM.YYYY')}
                    </Typography>
                  </Stack>
                  {item.attachments.length > 0 && (
                    <Label
                      color="default"
                      variant="soft"
                      startIcon={<Iconify icon="solar:document-text-bold" width={13} />}
                    >
                      {item.attachments.length} ek
                    </Label>
                  )}
                </Stack>
              </Box>
            );
          })}
        </Box>

        <Box sx={{ p: 2, textAlign: 'right' }}>
          <Button
            component={RouterLink}
            href="/announcements"
            size="small"
            color="inherit"
            endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}
          >
            Daha Fazla
          </Button>
        </Box>
      </Card>

      <AnnouncementModal
        open={Boolean(selected)}
        announcement={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}

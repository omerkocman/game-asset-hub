import type { IconifyName } from 'src/components/iconify';
import type { AnnouncementItem, AttachmentFileType } from 'src/types';

import dayjs from 'dayjs';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { ANNOUNCEMENT_BADGE_META } from './home-announcements';

type Props = {
  open: boolean;
  onClose: () => void;
  announcement: AnnouncementItem | null;
};

const FILE_TYPE_META: Record<
  AttachmentFileType,
  { label: string; color: 'error' | 'info' | 'success'; icon: IconifyName }
> = {
  pdf: { label: 'PDF', color: 'error', icon: 'solar:document-text-bold' },
  word: { label: 'WORD', color: 'info', icon: 'solar:document-text-bold' },
  image: { label: 'RESİM', color: 'success', icon: 'solar:gallery-bold' },
};

export function AnnouncementModal({ open, onClose, announcement }: Props) {
  if (!announcement) {
    return null;
  }

  const badge = ANNOUNCEMENT_BADGE_META[announcement.category];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pr: 6 }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <Label
            color={badge.color}
            variant="soft"
            startIcon={<Iconify icon={badge.icon} width={14} />}
          >
            {announcement.category}
          </Label>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <Iconify icon="solar:clock-circle-outline" width={14} sx={{ color: 'text.disabled' }} />
            <Typography variant="caption" color="text.secondary">
              {dayjs(announcement.publishedAt).format('DD.MM.YYYY HH:mm')}
            </Typography>
          </Stack>
        </Stack>
        {announcement.title}

        <IconButton
          aria-label="Kapat"
          onClick={onClose}
          sx={{ position: 'absolute', right: 12, top: 12 }}
        >
          <Iconify icon="mingcute:close-line" width={20} />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Box
          component="img"
          src={announcement.coverUrl}
          alt={announcement.title}
          sx={{
            width: 1,
            height: 210,
            objectFit: 'cover',
            borderRadius: 1.5,
            mb: 2.5,
          }}
        />

        <Typography variant="body1" sx={{ whiteSpace: 'pre-line', color: 'text.primary' }}>
          {announcement.content}
        </Typography>

        {announcement.attachments.length > 0 && (
          <>
            <Divider sx={{ my: 2.5 }} />
            <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
              Ekli Dosyalar ({announcement.attachments.length})
            </Typography>
            <Stack spacing={1}>
              {announcement.attachments.map((file) => {
                const meta = FILE_TYPE_META[file.fileType];
                return (
                  <Stack
                    key={file.id}
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                      p: 1.25,
                      borderRadius: 1,
                      border: (theme) => `1px solid ${theme.vars.palette.divider}`,
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={1.5} sx={{ minWidth: 0 }}>
                      <Label
                        color={meta.color}
                        variant="soft"
                        startIcon={<Iconify icon={meta.icon} width={13} />}
                      >
                        {meta.label}
                      </Label>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="body2" noWrap>
                          {file.fileName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {file.fileSizeKb} KB
                        </Typography>
                      </Box>
                    </Stack>

                    <Button
                      size="small"
                      variant="outlined"
                      color="inherit"
                      startIcon={<Iconify icon="solar:eye-bold" width={15} />}
                      component="a"
                      href={file.url}
                      target={file.url === '#' ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      onClick={(event) => {
                        if (file.url === '#') {
                          event.preventDefault();
                        }
                      }}
                    >
                      Görüntüle
                    </Button>
                  </Stack>
                );
              })}
            </Stack>
          </>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained" color="inherit">
          Kapat
        </Button>
      </DialogActions>
    </Dialog>
  );
}

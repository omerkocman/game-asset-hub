import type { IconifyName } from 'src/components/iconify';
import type { AttachmentFile, AnnouncementItem, AttachmentFileType } from 'src/types';

import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Collapse from '@mui/material/Collapse';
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
  pdf: { label: '.PDF', color: 'error', icon: 'solar:document-text-bold' },
  word: { label: '.DOCX', color: 'info', icon: 'solar:document-text-bold' },
  image: { label: 'GÖRSEL', color: 'success', icon: 'solar:gallery-bold' },
};

export function AnnouncementModal({ open, onClose, announcement }: Props) {
  const [previewFile, setPreviewFile] = useState<AttachmentFile | null>(null);

  useEffect(() => {
    setPreviewFile(null);
  }, [announcement?.id, open]);

  if (!announcement) {
    return null;
  }

  const badge = ANNOUNCEMENT_BADGE_META[announcement.category];

  const handleTogglePreview = (file: AttachmentFile) => {
    setPreviewFile((prev) => (prev?.id === file.id ? null : file));
  };

  const handleDownloadAttachment = (file: AttachmentFile) => {
    if (file.url && file.url !== '#') {
      const link = document.createElement('a');
      link.href = file.url;
      link.download = file.fileName;
      link.click();
      return;
    }

    const content = [
      `ForgePixel Duyuru Eki`,
      `Duyuru: ${announcement.title}`,
      `Dosya: ${file.fileName}`,
      `Boyut: ${file.fileSizeKb} KB`,
      ``,
      announcement.content,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.fileName;
    link.click();
    URL.revokeObjectURL(url);
  };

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
            <Stack spacing={1.25}>
              {announcement.attachments.map((file) => {
                const meta = FILE_TYPE_META[file.fileType];
                const isPreviewing = previewFile?.id === file.id;

                return (
                  <Box key={file.id}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      spacing={1}
                      sx={{
                        p: 1.25,
                        borderRadius: 1,
                        border: (theme) =>
                          `1px solid ${isPreviewing ? theme.vars.palette.primary.main : theme.vars.palette.divider}`,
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
                        variant={isPreviewing ? 'contained' : 'outlined'}
                        color={isPreviewing ? 'primary' : 'inherit'}
                        startIcon={<Iconify icon="solar:eye-bold" width={15} />}
                        onClick={() => handleTogglePreview(file)}
                      >
                        {isPreviewing ? 'Gizle' : 'Görüntüle'}
                      </Button>
                    </Stack>

                    <Collapse in={isPreviewing} unmountOnExit>
                      <Card
                        variant="outlined"
                        sx={{ mt: 1, p: 2, bgcolor: 'background.neutral', borderRadius: 1.25 }}
                      >
                        {file.fileType === 'image' && file.url && file.url !== '#' ? (
                          <Stack spacing={1.5}>
                            <Box
                              component="img"
                              src={file.url}
                              alt={file.fileName}
                              sx={{
                                width: 1,
                                maxHeight: 280,
                                objectFit: 'contain',
                                borderRadius: 1,
                                bgcolor: 'background.paper',
                              }}
                            />
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="caption" color="text.secondary">
                                {file.fileName} ({file.fileSizeKb} KB)
                              </Typography>
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<Iconify icon="solar:download-minimalistic-bold" width={15} />}
                                onClick={() => handleDownloadAttachment(file)}
                              >
                                İndir
                              </Button>
                            </Stack>
                          </Stack>
                        ) : (
                          <Stack spacing={1.5}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Iconify
                                icon="solar:document-text-bold"
                                width={20}
                                sx={{ color: 'primary.main' }}
                              />
                              <Typography variant="subtitle2">
                                Belge Önizlemesi — {file.fileName}
                              </Typography>
                            </Stack>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                p: 1.5,
                                borderRadius: 1,
                                bgcolor: 'background.paper',
                                border: (theme) => `1px solid ${theme.vars.palette.divider}`,
                              }}
                            >
                              {announcement.content}
                            </Typography>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="caption" color="text.secondary">
                                Format: {meta.label} • Boyut: {file.fileSizeKb} KB
                              </Typography>
                              <Button
                                size="small"
                                variant="contained"
                                startIcon={<Iconify icon="solar:download-minimalistic-bold" width={15} />}
                                onClick={() => handleDownloadAttachment(file)}
                              >
                                Dosyayı İndir
                              </Button>
                            </Stack>
                          </Stack>
                        )}
                      </Card>
                    </Collapse>
                  </Box>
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

import type {
  AttachmentFile,
  AnnouncementItem,
  AttachmentFileType,
  AnnouncementCategory,
} from 'src/types';

import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import Avatar from '@mui/material/Avatar';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';

import { announcementService } from 'src/services';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { ANNOUNCEMENT_BADGE_META } from 'src/sections/home/home-announcements';

const DEFAULT_COVER = '/assets/images/game-assets/fantasy-kingdom-3d.jpg';

function detectFileType(file: File): AttachmentFileType {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.pdf') || file.type === 'application/pdf') return 'pdf';
  if (lower.endsWith('.doc') || lower.endsWith('.docx')) return 'word';
  return 'image';
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Dosya okunamadı'));
    reader.readAsDataURL(file);
  });
}

export function AdminAnnouncementManager() {
  const [items, setItems] = useState<AnnouncementItem[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<AnnouncementCategory>('Duyuru');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [coverUrl, setCoverUrl] = useState(DEFAULT_COVER);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [attachments, setAttachments] = useState<Omit<AttachmentFile, 'id'>[]>([]);
  const [rawFiles, setRawFiles] = useState<File[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadAnnouncements = async () => {
    const data = await announcementService.getAll();
    setItems(data);
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const handleCoverUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    const dataUrl = await readFileAsDataUrl(file);
    setCoverUrl(dataUrl);
  };

  const handleAttachmentsChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;

    const prepared = await Promise.all(
      files.map(async (file) => {
        const fileType = detectFileType(file);
        const url = fileType === 'image' ? await readFileAsDataUrl(file) : '#';
        return {
          fileName: file.name,
          fileType,
          fileSizeKb: Math.max(1, Math.round(file.size / 1024)),
          url,
        };
      })
    );

    setRawFiles((prev) => [...prev, ...files]);
    setAttachments((prev) => [...prev, ...prepared]);
  };

  const handleRemoveAttachment = (index: number) => {
    setRawFiles((prev) => prev.filter((_, idx) => idx !== index));
    setAttachments((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;

    await announcementService.create({
      title: title.trim(),
      category,
      summary: summary.trim() || content.trim().slice(0, 120),
      content: content.trim(),
      coverUrl: coverUrl.trim() || DEFAULT_COVER,
      attachments,
      rawFiles,
      coverFile,
    });

    setTitle('');
    setSummary('');
    setContent('');
    setCoverUrl(DEFAULT_COVER);
    setCoverFile(null);
    setAttachments([]);
    setRawFiles([]);
    setFeedback('Yeni duyuru ve dosya ekleri yayınlandı.');
    await loadAnnouncements();
  };

  const handleDelete = async (id: string) => {
    await announcementService.remove(id);
    await loadAnnouncements();
  };

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 5 }}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2.5 }}>
            Yeni Duyuru / Kampanya Ekle
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                size="small"
                label="Duyuru Başlığı"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />

              <FormControl fullWidth size="small">
                <InputLabel id="ann-category-label">Kategori</InputLabel>
                <Select
                  labelId="ann-category-label"
                  label="Kategori"
                  value={category}
                  onChange={(event) => setCategory(event.target.value as AnnouncementCategory)}
                >
                  <MenuItem value="Duyuru">Duyuru</MenuItem>
                  <MenuItem value="Kampanya">Kampanya</MenuItem>
                  <MenuItem value="Fırsat">Fırsat</MenuItem>
                  <MenuItem value="Güncelleme">Güncelleme</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                size="small"
                label="Kısa Özet"
                value={summary}
                onChange={(event) => setSummary(event.target.value)}
              />

              <TextField
                fullWidth
                size="small"
                multiline
                rows={4}
                label="Duyuru İçeriği"
                value={content}
                onChange={(event) => setContent(event.target.value)}
                required
              />

              <Stack spacing={1}>
                <TextField
                  fullWidth
                  size="small"
                  label="Kapak Görseli URL"
                  value={coverUrl}
                  onChange={(event) => setCoverUrl(event.target.value)}
                />

                <Button
                  component="label"
                  variant="outlined"
                  size="small"
                  startIcon={<Iconify icon="solar:gallery-bold" width={16} />}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Kapak Görseli Seç
                  <input hidden type="file" accept="image/*" onChange={handleCoverUpload} />
                </Button>
              </Stack>

              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Dosya Ekleri (PDF, Word, Resim)
                </Typography>

                <Button
                  component="label"
                  variant="outlined"
                  color="inherit"
                  size="small"
                  startIcon={<Iconify icon="solar:document-text-bold" width={16} />}
                >
                  Dosya Ekle (.pdf, .doc, .docx, resim)
                  <input
                    hidden
                    multiple
                    type="file"
                    accept=".pdf,.doc,.docx,image/*"
                    onChange={handleAttachmentsChange}
                  />
                </Button>

                {attachments.length > 0 && (
                  <Stack spacing={1} sx={{ mt: 1.5 }}>
                    {attachments.map((file, index) => (
                      <Stack
                        key={`${file.fileName}-${index}`}
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        sx={(theme) => ({
                          px: 1.5,
                          py: 0.75,
                          borderRadius: 1,
                          border: `1px solid ${theme.vars.palette.divider}`,
                        })}
                      >
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
                          <Label color="info" variant="soft">
                            {file.fileType.toUpperCase()}
                          </Label>
                          <Typography variant="caption" noWrap>
                            {file.fileName} ({file.fileSizeKb} KB)
                          </Typography>
                        </Stack>

                        <IconButton size="small" onClick={() => handleRemoveAttachment(index)}>
                          <Iconify icon="mingcute:close-line" width={16} />
                        </IconButton>
                      </Stack>
                    ))}
                  </Stack>
                )}
              </Box>

              <Button type="submit" variant="contained">
                Duyuruyu Yayınla
              </Button>

              {feedback && (
                <Alert severity="success" onClose={() => setFeedback(null)}>
                  {feedback}
                </Alert>
              )}
            </Stack>
          </Box>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, lg: 7 }}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Yayındaki Duyurular ({items.length})
          </Typography>

          <Stack spacing={1.5}>
            {items.map((item) => {
              const badge = ANNOUNCEMENT_BADGE_META[item.category];

              return (
                <Stack
                  key={item.id}
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={2}
                  sx={(theme) => ({
                    p: 1.5,
                    borderRadius: 1.5,
                    border: `1px solid ${theme.vars.palette.divider}`,
                  })}
                >
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ minWidth: 0 }}>
                    <Avatar
                      variant="rounded"
                      src={item.coverUrl}
                      alt={item.title}
                      sx={{ width: 52, height: 52, flexShrink: 0 }}
                    />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="subtitle2" noWrap>
                        {item.title}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                        <Label
                          color={badge.color}
                          variant="soft"
                          startIcon={<Iconify icon={badge.icon} width={13} />}
                        >
                          {item.category}
                        </Label>
                        <Typography variant="caption" color="text.secondary">
                          {dayjs(item.publishedAt).format('DD.MM.YYYY')}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          • {item.attachments.length} ek
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>

                  <IconButton
                    color="error"
                    size="small"
                    aria-label="Sil"
                    onClick={() => handleDelete(item.id)}
                  >
                    <Iconify icon="solar:trash-bin-trash-bold" width={18} />
                  </IconButton>
                </Stack>
              );
            })}
          </Stack>
        </Card>
      </Grid>
    </Grid>
  );
}

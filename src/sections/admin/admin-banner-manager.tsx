import type { TopBannerItem } from 'src/services';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';

import { toast } from 'src/utils/toast';

import { bannerService } from 'src/services';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

export function AdminBannerManager() {
  const [banners, setBanners] = useState<TopBannerItem[]>(() => bannerService.getAll());
  const [message, setMessage] = useState('');
  const [href, setHref] = useState('/announcements');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setBanners(bannerService.getAll());
    return bannerService.subscribe(sync);
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return;

    if (editingId) {
      bannerService.update(editingId, {
        message: message.trim(),
        href: href.trim() || '/announcements',
      });
      setEditingId(null);
      setFeedback('Üst şerit mesajı güncellendi.');
      toast.success('Üst şerit mesajı güncellendi.');
    } else {
      bannerService.create({
        message: message.trim(),
        href: href.trim() || '/announcements',
        active: true,
      });
      setFeedback('Yeni üst şerit duyurusu eklendi.');
      toast.success('Yeni üst şerit duyurusu eklendi.');
    }

    setMessage('');
    setHref('/announcements');
  };

  const handleStartEdit = (item: TopBannerItem) => {
    setEditingId(item.id);
    setMessage(item.message);
    setHref(item.href);
    setFeedback(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setMessage('');
    setHref('/announcements');
  };

  const handleToggleActive = (id: string) => {
    bannerService.toggleActive(id);
  };

  const handleDelete = (id: string) => {
    bannerService.remove(id);
    if (editingId === id) {
      handleCancelEdit();
    }
    toast.info('Üst şerit mesajı silindi.');
  };

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 5 }}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            {editingId ? 'Üst Şerit Mesajını Düzenle' : 'Yeni Üst Şerit Mesajı Ekle'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
            Birden fazla aktif mesaj eklendiğinde sitenin en üstündeki duyuru şeridi otomatik olarak
            döner ve oklarla değiştirilebilir.
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                size="small"
                label="Şerit Duyuru Mesajı"
                placeholder="Örn: Yaz İndirimleri başladı — Seçili 3D paketlerde %40 fırsat"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
              />

              <TextField
                fullWidth
                size="small"
                label="Yönlendirme Bağlantısı"
                placeholder="/announcements veya /assets"
                value={href}
                onChange={(event) => setHref(event.target.value)}
                helperText="Örnekler: /announcements, /assets, /assets/3d-models, /contact"
              />

              <Stack direction="row" spacing={1}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  startIcon={<Iconify icon={editingId ? 'solar:check-circle-bold' : 'mingcute:add-line'} width={18} />}
                >
                  {editingId ? 'Değişiklikleri Kaydet' : 'Şerit Mesajı Ekle'}
                </Button>

                {editingId && (
                  <Button variant="outlined" color="inherit" onClick={handleCancelEdit}>
                    İptal
                  </Button>
                )}
              </Stack>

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
            Üst Şerit Mesajları ({banners.length})
          </Typography>

          {banners.length === 0 ? (
            <Alert severity="info">
              Henüz kayıtlı üst şerit mesajı yok. Soldaki formdan yeni bir mesaj ekleyebilirsiniz.
            </Alert>
          ) : (
            <Stack spacing={1.5}>
              {banners.map((item, idx) => (
                <Stack
                  key={item.id}
                  direction={{ xs: 'column', sm: 'row' }}
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  justifyContent="space-between"
                  spacing={2}
                  sx={(theme) => ({
                    p: 2,
                    borderRadius: 1.5,
                    border: `1px solid ${
                      editingId === item.id ? theme.vars.palette.primary.main : theme.vars.palette.divider
                    }`,
                    bgcolor: item.active ? 'transparent' : 'action.hover',
                  })}
                >
                  <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                      <Label color={item.active ? 'success' : 'default'} variant="soft">
                        {item.active ? `Aktif #${idx + 1}` : 'Pasif'}
                      </Label>
                      <Typography variant="caption" color="text.secondary" noWrap>
                        Bağlantı: {item.href}
                      </Typography>
                    </Stack>
                    <Typography variant="subtitle2">{item.message}</Typography>
                  </Box>

                  <Stack direction="row" spacing={0.5} alignItems="center" sx={{ flexShrink: 0 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          size="small"
                          checked={item.active}
                          onChange={() => handleToggleActive(item.id)}
                        />
                      }
                      label={<Typography variant="caption">Göster</Typography>}
                    />

                    <IconButton
                      size="small"
                      color="primary"
                      aria-label="Düzenle"
                      onClick={() => handleStartEdit(item)}
                    >
                      <Iconify icon="solar:pen-bold" width={17} />
                    </IconButton>

                    <IconButton
                      size="small"
                      color="error"
                      aria-label="Sil"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Iconify icon="solar:trash-bin-trash-bold" width={18} />
                    </IconButton>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          )}
        </Card>
      </Grid>
    </Grid>
  );
}

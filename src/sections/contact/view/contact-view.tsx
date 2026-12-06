import type { ContactRequestType } from 'src/types';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';

import { DashboardContent } from 'src/layouts/dashboard';
import { contactService, SUPPORT_REPRESENTATIVE_EMAIL } from 'src/services';

import { Iconify } from 'src/components/iconify';

export function ContactView() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [type, setType] = useState<ContactRequestType>('Öneri');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string>('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    await contactService.create({
      senderName: senderName.trim() || 'Misafir Kullanıcı',
      senderEmail: senderEmail.trim() || 'belirtilmedi@ornek.com',
      type,
      subject: subject.trim(),
      message: message.trim(),
    });

    const mailSubject = encodeURIComponent(`[${type}] ${subject.trim()}`);
    const mailBody = encodeURIComponent(
      `Gönderen: ${senderName.trim() || 'Misafir Kullanıcı'} (${senderEmail.trim() || 'Belirtilmedi'})\n\n${message.trim()}`
    );
    setMailtoHref(`mailto:${SUPPORT_REPRESENTATIVE_EMAIL}?subject=${mailSubject}&body=${mailBody}`);
    setSubmittedInfo(
      `Talebiniz müşteri ilişkileri temsilcisine (${SUPPORT_REPRESENTATIVE_EMAIL}) iletilmek üzere kaydedildi.`
    );

    setSenderName('');
    setSenderEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h4">İletişim</Typography>
        <Typography variant="body2" color="text.secondary">
          Konum bilgilerimiz, iletişim kanallarımız ve şikayet/öneri bildirim formu.
        </Typography>
      </Stack>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card sx={{ p: { xs: 3, md: 4 }, height: 1 }}>
            <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 1 }}>
              <Iconify icon="solar:letter-bold-duotone" width={24} sx={{ color: 'primary.main' }} />
              <Typography variant="h5">Şikayet ve Öneri Formu</Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Gönderdiğiniz mesajlar doğrudan müşteri ilişkileri temsilcimize (
              {SUPPORT_REPRESENTATIVE_EMAIL}) yönlendirilir.
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2.5}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Ad Soyad"
                      value={senderName}
                      onChange={(event) => setSenderName(event.target.value)}
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      type="email"
                      label="E-posta Adresiniz"
                      value={senderEmail}
                      onChange={(event) => setSenderEmail(event.target.value)}
                      required
                    />
                  </Grid>
                </Grid>

                <FormControl fullWidth>
                  <InputLabel id="contact-type-label">Talep Türü</InputLabel>
                  <Select
                    labelId="contact-type-label"
                    label="Talep Türü"
                    value={type}
                    onChange={(event) => setType(event.target.value as ContactRequestType)}
                  >
                    <MenuItem value="Öneri">Öneri</MenuItem>
                    <MenuItem value="Şikayet">Şikayet</MenuItem>
                    <MenuItem value="Destek">Teknik Destek</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  label="Başlık"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  required
                />

                <TextField
                  fullWidth
                  multiline
                  rows={5}
                  label="İçerik"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={<Iconify icon="solar:letter-bold-duotone" width={20} />}
                >
                  Müşteri Temsilcisine Gönder
                </Button>

                {submittedInfo && (
                  <Alert
                    severity="success"
                    action={
                      mailtoHref ? (
                        <Button color="inherit" size="small" component="a" href={mailtoHref}>
                          E-posta Uygulamasını Aç
                        </Button>
                      ) : undefined
                    }
                  >
                    {submittedInfo}
                  </Alert>
                )}
              </Stack>
            </Box>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <Stack spacing={3} sx={{ height: 1 }}>
            <Card sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 1.5 }}>
                Merkez Ofis ve Destek Bilgileri
              </Typography>
              <Stack spacing={1.25}>
                <Stack direction="row" spacing={1} alignItems="flex-start">
                  <Iconify icon="solar:map-point-bold-duotone" width={18} sx={{ color: 'primary.main', mt: 0.25 }} />
                  <Typography variant="body2" color="text.secondary">
                    Kocaeli Üniversitesi Umuttepe Yerleşkesi, Teknoloji Fakültesi B Blok, 41001
                    İzmit / Kocaeli
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Iconify icon="solar:phone-bold-duotone" width={18} sx={{ color: 'primary.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    +90 (262) 303 22 00
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Iconify icon="solar:letter-bold-duotone" width={18} sx={{ color: 'primary.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    {SUPPORT_REPRESENTATIVE_EMAIL}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Iconify icon="solar:clock-circle-outline" width={18} sx={{ color: 'primary.main' }} />
                  <Typography variant="body2" color="text.secondary">
                    Hafta içi 09:00 - 18:00
                  </Typography>
                </Stack>
              </Stack>
            </Card>

            <Card sx={{ overflow: 'hidden', flexGrow: 1, minHeight: 340 }}>
              <Box
                component="iframe"
                title="ForgePixel Konum Haritası"
                src="https://www.google.com/maps?q=Kocaeli+Universitesi+Umuttepe+Yerleskesi&output=embed"
                sx={{ width: 1, height: 1, minHeight: 340, border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </DashboardContent>
  );
}

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import Divider from '@mui/material/Divider';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Autocomplete from '@mui/material/Autocomplete';
import FormControlLabel from '@mui/material/FormControlLabel';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { toast } from 'src/utils/toast';

import { USER_INTEREST_OPTIONS } from 'src/types';
import { useAuth } from 'src/contexts/auth-context';
import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

const PRESET_AVATARS = [
  '/assets/images/avatar/avatar-25.webp',
  '/assets/images/avatar/avatar-2.webp',
  '/assets/images/avatar/avatar-4.webp',
  '/assets/images/avatar/avatar-7.webp',
  '/assets/images/avatar/avatar-9.webp',
  '/assets/images/avatar/avatar-12.webp',
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Dosya okunamadı'));
    reader.readAsDataURL(file);
  });
}

export function SettingsView() {
  const router = useRouter();
  const { user, updateProfile, logout } = useAuth();

  const [name, setName] = useState(user?.name ?? '');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl ?? PRESET_AVATARS[0]);
  const [interests, setInterests] = useState<string[]>(user?.interests ?? []);
  const [emailNotifications, setEmailNotifications] = useState(user?.emailNotifications ?? true);
  const [releaseAlerts, setReleaseAlerts] = useState(user?.releaseAlerts ?? true);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [passwordMsg, setPasswordMsg] = useState<string | null>(null);

  if (!user) {
    return (
      <DashboardContent maxWidth="md">
        <Card sx={{ p: { xs: 4, md: 6 }, textAlign: 'center' }}>
          <Stack spacing={2} alignItems="center">
            <Iconify icon="solar:settings-bold-duotone" width={52} sx={{ color: 'primary.main' }} />
            <Typography variant="h4">Hesap Ayarları</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 440 }}>
              Hesap ve bildirim ayarlarını düzenlemek için giriş yap.
            </Typography>
            <Button component={RouterLink} href="/sign-in" variant="contained" size="large">
              Giriş Yap
            </Button>
          </Stack>
        </Card>
      </DashboardContent>
    );
  }

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setAvatarUrl(dataUrl);
  };

  const handleSaveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    await updateProfile({
      name: name.trim() || user.name,
      bio: bio.trim(),
      avatarUrl,
      interests,
      emailNotifications,
      releaseAlerts,
    });
    setSavedMsg('Profil ve hesap ayarların kaydedildi.');
    toast.success('Profil ayarların kaydedildi.');
  };

  const isDemoAccount =
    user.email.toLowerCase() === 'admin@forgepixel.io' ||
    user.email.toLowerCase() === 'dev@forgepixel.io';

  const handlePasswordSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isDemoAccount) {
      toast.warning('Demo test hesaplarının şifreleri değiştirilemez.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMsg('Şifre en az 6 karakter olmalıdır.');
      toast.warning('Şifre en az 6 karakter olmalıdır.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg('Girilen şifreler eşleşmiyor.');
      toast.warning('Girilen şifreler eşleşmiyor.');
      return;
    }
    setNewPassword('');
    setConfirmPassword('');
    setPasswordMsg('Şifren güncellendi.');
    toast.success('Şifren güncellendi.');
  };

  const handleLogout = async () => {
    await logout();
    toast.info('Oturum kapatıldı.');
    router.push('/');
  };

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={0.5} sx={{ mb: 3 }}>
        <Typography variant="h4">Hesap Ayarları</Typography>
        <Typography variant="body2" color="text.secondary">
          Profil bilgilerini, bildirim tercihlerini ve güvenlik ayarlarını yönet.
        </Typography>
      </Stack>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 3 }}>
            <Box component="form" onSubmit={handleSaveProfile}>
              <Stack spacing={2.5}>
                <Typography variant="h6">Profil Bilgileri</Typography>

                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar src={avatarUrl} alt={name} sx={{ width: 64, height: 64 }} />
                  <Button
                    component="label"
                    variant="outlined"
                    size="small"
                    startIcon={<Iconify icon="solar:gallery-bold" width={16} />}
                  >
                    Fotoğraf Yükle
                    <input hidden type="file" accept="image/*" onChange={handleAvatarUpload} />
                  </Button>
                </Stack>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {PRESET_AVATARS.map((url) => (
                    <Avatar
                      key={url}
                      src={url}
                      onClick={() => setAvatarUrl(url)}
                      sx={(theme) => ({
                        width: 38,
                        height: 38,
                        cursor: 'pointer',
                        border:
                          avatarUrl === url
                            ? `2px solid ${theme.vars.palette.primary.main}`
                            : '2px solid transparent',
                      })}
                    />
                  ))}
                </Stack>

                <TextField
                  fullWidth
                  label="Ad Soyad"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />

                <TextField fullWidth label="E-posta" value={user.email} disabled />

                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Hakkımda"
                  value={bio}
                  onChange={(event) => setBio(event.target.value)}
                />

                <Autocomplete
                  multiple
                  disableCloseOnSelect
                  options={USER_INTEREST_OPTIONS}
                  value={interests}
                  onChange={(_, newValue) => setInterests(newValue)}
                  noOptionsText="Eşleşen alan bulunamadı"
                  renderOption={(props, option, { selected }) => {
                    const { key, ...rest } = props;
                    return (
                      <li key={key} {...rest}>
                        <Checkbox size="small" checked={selected} sx={{ mr: 1 }} />
                        {option}
                      </li>
                    );
                  }}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue.map((option, index) => {
                      const { key, ...tagProps } = getTagProps({ index });
                      return (
                        <Chip
                          key={key}
                          label={option}
                          size="small"
                          color="primary"
                          variant="filled"
                          {...tagProps}
                        />
                      );
                    })
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="İlgi Alanları & Uzmanlıklar"
                      placeholder={interests.length ? 'Ekle...' : 'Aramak veya seçmek için tıkla'}
                    />
                  )}
                />

                <Divider />

                <Stack spacing={0.5}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={emailNotifications}
                        onChange={(event) => setEmailNotifications(event.target.checked)}
                      />
                    }
                    label="Yeni duyuru ve kampanya bildirimleri"
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={releaseAlerts}
                        onChange={(event) => setReleaseAlerts(event.target.checked)}
                      />
                    }
                    label="Ürünlerimle ilgili indirme bildirimleri"
                  />
                </Stack>

                <Button type="submit" variant="contained">
                  Ayarları Kaydet
                </Button>

                {savedMsg && (
                  <Alert severity="success" onClose={() => setSavedMsg(null)}>
                    {savedMsg}
                  </Alert>
                )}
              </Stack>
            </Box>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 3 }}>
            <Box component="form" onSubmit={handlePasswordSubmit}>
              <Stack spacing={2.5}>
                <Typography variant="h6">Güvenlik & Oturum</Typography>

                {isDemoAccount && (
                  <Alert severity="info">
                    Demo test hesaplarının şifreleri güvenlik nedeniyle değiştirilemez.
                  </Alert>
                )}

                <TextField
                  fullWidth
                  type="password"
                  label="Yeni Şifre"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  disabled={isDemoAccount}
                  required
                />

                <TextField
                  fullWidth
                  type="password"
                  label="Yeni Şifre (Tekrar)"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  disabled={isDemoAccount}
                  required
                />

                <Button type="submit" variant="contained" color="inherit" disabled={isDemoAccount}>
                  Şifreyi Güncelle
                </Button>

                {passwordMsg && (
                  <Alert
                    severity={passwordMsg.includes('güncellendi') ? 'success' : 'warning'}
                    onClose={() => setPasswordMsg(null)}
                  >
                    {passwordMsg}
                  </Alert>
                )}

                <Divider />

                <Button variant="outlined" color="error" onClick={handleLogout}>
                  Çıkış Yap
                </Button>
              </Stack>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </DashboardContent>
  );
}

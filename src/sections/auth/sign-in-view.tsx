import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useAuth } from 'src/contexts/auth-context';

import { Iconify } from 'src/components/iconify';

export function SignInView() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('admin@forgepixel.io');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const user = await login({ email, password });
      router.push(user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Giriş yapılamadı.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          gap: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          mb: 4,
          textAlign: 'center',
        }}
      >
        <Typography variant="h5">ForgePixel Hesabına Giriş Yap</Typography>
        <Typography variant="body2" color="text.secondary">
          Asset indirmek, kütüphaneni yönetmek veya yönetim paneline erişmek için giriş yap.
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2.5}>
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            fullWidth
            name="email"
            type="email"
            label="E-posta Adresi"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <TextField
            fullWidth
            name="password"
            label="Şifre"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type={showPassword ? 'text' : 'password'}
            required
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Button
            fullWidth
            size="large"
            type="submit"
            color="primary"
            variant="contained"
            disabled={submitting}
          >
            Giriş Yap
          </Button>
        </Stack>
      </Box>

      <Divider sx={{ my: 3, '&::before, &::after': { borderTopStyle: 'dashed' } }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          HIZLI DEMO GİRİŞİ
        </Typography>
      </Divider>

      <Stack spacing={1.25}>
        <Button
          fullWidth
          variant="outlined"
          color="primary"
          size="small"
          startIcon={<Iconify icon="solar:shield-keyhole-bold-duotone" width={18} />}
          onClick={() => {
            setEmail('admin@forgepixel.io');
            setPassword('admin123');
            setError(null);
          }}
        >
          Yönetici Hesabı (admin@forgepixel.io)
        </Button>

        <Button
          fullWidth
          variant="outlined"
          color="inherit"
          size="small"
          startIcon={<Iconify icon="solar:gamepad-bold-duotone" width={18} />}
          onClick={() => {
            setEmail('dev@forgepixel.io');
            setPassword('dev123');
            setError(null);
          }}
        >
          Geliştirici Hesabı (dev@forgepixel.io)
        </Button>

        <Button component={RouterLink} href="/" color="inherit" size="small" sx={{ mt: 1 }}>
          Ana Sayfaya Dön
        </Button>
      </Stack>
    </>
  );
}

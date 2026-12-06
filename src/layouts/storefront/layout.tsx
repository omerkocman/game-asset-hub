import type { TopBannerItem } from 'src/services';
import type { IconifyName } from 'src/components/iconify';

import { varAlpha } from 'minimal-shared/utils';
import { useBoolean } from 'minimal-shared/hooks';
import { useMemo, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import AppBar from '@mui/material/AppBar';
import Popover from '@mui/material/Popover';
import Toolbar from '@mui/material/Toolbar';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { _notifications } from 'src/_mock';
import { useAuth } from 'src/contexts/auth-context';
import { assetService, bannerService } from 'src/services';

import { Logo } from 'src/components/logo';
import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { NavMobile } from '../dashboard/nav';
import { Footer } from '../components/footer';
import { _account } from '../nav-config-account';
import { navData } from '../nav-config-dashboard';
import { _workspaces } from '../nav-config-workspace';
import { MenuButton } from '../components/menu-button';
import { StorefrontSearch } from './storefront-search';
import { AccountPopover } from '../components/account-popover';
import { NotificationsPopover } from '../components/notifications-popover';

type MegaNavItem = {
  id: string;
  label: string;
  path: string;
  icon?: IconifyName;
  badge?: string;
  children?: {
    title: string;
    subtitle: string;
    path: string;
    icon?: IconifyName;
  }[];
  promo?: {
    title: string;
    subtitle: string;
    image: string;
    path: string;
  };
};

const STORE_CATEGORIES: MegaNavItem[] = [
  {
    id: 'products',
    label: 'Assetler',
    path: '/assets',
    icon: 'solar:gamepad-bold-duotone',
    children: [
      {
        title: 'Tümü',
        subtitle: 'Tüm dijital asset ve paket kütüphanesini incele',
        path: '/assets',
        icon: 'solar:gamepad-bold-duotone',
      },
      {
        title: '3D Modeller',
        subtitle: 'Modüler dünyalar, karakterler, objeler ve mimari setler',
        path: '/assets/3d-models',
        icon: 'solar:box-bold-duotone',
      },
      {
        title: '2D Assetler',
        subtitle: 'GUI/HUD arayüz kitleri, spritelar, tilesetler ve ikonlar',
        path: '/assets/2d-ui',
        icon: 'solar:layers-bold-duotone',
      },
      {
        title: 'Ses & Müzik',
        subtitle: 'Döngülü oyun müzikleri, SFX ve atmosferik sesler',
        path: '/assets/audio',
        icon: 'solar:music-notes-bold-duotone',
      },
      {
        title: 'VFX',
        subtitle: 'Parçacık efektleri, shader graph ve büyü efekt setleri',
        path: '/assets/vfx-shaders',
        icon: 'solar:magic-stick-3-bold-duotone',
      },
    ],
    promo: {
      title: 'Öne Çıkan Paketler',
      subtitle: 'Unity, Unreal ve Godot uyumlu dijital varlık koleksiyonları.',
      image: '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
      path: '/assets',
    },
  },
  {
    id: 'units',
    label: 'Birimlerimiz',
    path: '/units',
    icon: 'solar:shield-check-bold',
    children: [
      {
        title: 'Tüm Birimlerimiz',
        subtitle: 'Platformun teknik destek ve içerik denetim birimleri',
        path: '/units',
        icon: 'solar:shield-check-bold',
      },
      {
        title: '3D Modelleme Birimi',
        subtitle: 'PBR doku ve poligon optimizasyon standartları',
        path: '/units/3d-art',
      },
      {
        title: 'Motor & Araç Birimi',
        subtitle: 'Unity, Unreal ve Godot uyumluluk testleri',
        path: '/units/engine-tools',
      },
      {
        title: 'Ses Tasarımı Birimi',
        subtitle: 'FMOD / Wwise entegrasyon ve ses kalitesi',
        path: '/units/audio-lab',
      },
      {
        title: 'Kalite & Lisans Birimi',
        subtitle: 'İçerik denetimi ve lisans danışmanlığı',
        path: '/units/qa-licensing',
      },
    ],
  },
  {
    id: 'announcements',
    label: 'Duyurular',
    path: '/announcements',
    icon: 'solar:megaphone-bold',
    badge: 'Yeni',
  },
  {
    id: 'stats',
    label: 'Sayılarla Platform',
    path: '/stats',
    icon: 'solar:chart-2-bold-duotone',
  },
];

const RIGHT_LINKS: MegaNavItem[] = [
  {
    id: 'about',
    label: 'Hakkımızda',
    path: '/about',
    icon: 'solar:buildings-2-bold-duotone',
  },
  {
    id: 'mission-vision',
    label: 'Misyon-Vizyon',
    path: '/mission-vision',
    icon: 'solar:flag-bold-duotone',
  },
  {
    id: 'contact',
    label: 'İletişim',
    path: '/contact',
    icon: 'solar:letter-bold-duotone',
  },
  {
    id: 'project-test',
    label: 'Proje Testi',
    path: '/proje-testi',
    icon: 'solar:check-circle-bold',
    badge: 'Rehber',
  },
];

type StorefrontLayoutProps = {
  children: React.ReactNode;
};

export function StorefrontLayout({ children }: StorefrontLayoutProps) {
  const pathname = usePathname();
  const { isAuthenticated, isAdmin } = useAuth();
  const { value: mobileOpen, onTrue: onMobileOpen, onFalse: onMobileClose } = useBoolean();

  const [banners, setBanners] = useState<TopBannerItem[]>(() => bannerService.getActive());
  const [bannerIndex, setBannerIndex] = useState(0);
  const [ownedCount, setOwnedCount] = useState(() => assetService.getOwnedIds().length);
  const [savedCount, setSavedCount] = useState(() => assetService.getSavedIds().length);

  const [popoverState, setPopoverState] = useState<{
    anchorEl: HTMLElement;
    item: MegaNavItem;
  } | null>(null);

  useEffect(() => {
    const syncBanners = () => {
      const next = bannerService.getActive();
      setBanners(next);
      setBannerIndex((prev) => (next.length ? prev % next.length : 0));
    };
    return bannerService.subscribe(syncBanners);
  }, []);

  useEffect(() => {
    if (banners.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [banners.length]);

  useEffect(() => {
    const syncLibrary = () => {
      setOwnedCount(assetService.getOwnedIds().length);
      setSavedCount(assetService.getSavedIds().length);
    };
    return assetService.subscribeLibrary(syncLibrary);
  }, []);

  const currentBanner = banners[bannerIndex] ?? banners[0];

  const mobileNavData = useMemo(
    () =>
      navData
        .filter((item) => item.path !== '/admin' || isAdmin)
        .map((item) => {
          if (item.path === '/my-assets' && ownedCount > 0) {
            return {
              ...item,
              info: (
                <Label color="primary" variant="soft">
                  {ownedCount}
                </Label>
              ),
            };
          }
          if (item.path === '/saved-assets' && savedCount > 0) {
            return {
              ...item,
              info: (
                <Label color="warning" variant="soft">
                  {savedCount}
                </Label>
              ),
            };
          }
          return item;
        }),
    [isAdmin, ownedCount, savedCount]
  );

  const mobileBottomArea = (
    <Stack spacing={1} sx={{ py: 2, flexShrink: 0 }}>
      {isAuthenticated ? (
        <Button
          component={RouterLink}
          href="/profile?tab=publish"
          fullWidth
          variant="contained"
          color="primary"
          startIcon={<Iconify icon="mingcute:add-line" width={18} />}
        >
          Asset Paylaş
        </Button>
      ) : (
        <Button
          component={RouterLink}
          href="/sign-in"
          fullWidth
          variant="contained"
          color="primary"
          startIcon={<Iconify icon="solar:shield-keyhole-bold-duotone" width={18} />}
        >
          Giriş Yap
        </Button>
      )}
    </Stack>
  );

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>, item: MegaNavItem) => {
    setPopoverState({ anchorEl: event.currentTarget, item });
  };

  const handleCloseMenu = () => {
    setPopoverState(null);
  };

  const renderNavButton = (item: MegaNavItem) => {
    const hasChildren = Boolean(item.children?.length);
    const isActive =
      pathname === item.path ||
      (item.path !== '/assets' && pathname.startsWith(`${item.path}/`)) ||
      Boolean(item.children?.some((child) => pathname === child.path));
    const isOpen = popoverState?.item.id === item.id;

    if (hasChildren) {
      return (
        <Button
          key={item.id}
          size="small"
          color="inherit"
          onClick={(event) => handleOpenMenu(event, item)}
          startIcon={item.icon ? <Iconify icon={item.icon} width={16} /> : undefined}
          endIcon={
            <Iconify
              icon={isOpen ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'}
              width={14}
            />
          }
          sx={{
            px: 1.5,
            py: 0.75,
            borderRadius: 0,
            fontWeight: isActive || isOpen ? 700 : 500,
            color: isActive || isOpen ? 'primary.main' : 'text.secondary',
            borderBottom: '2px solid',
            borderColor: isActive || isOpen ? 'primary.main' : 'transparent',
            '&:hover': {
              color: 'text.primary',
              bgcolor: 'transparent',
            },
          }}
        >
          {item.label}
        </Button>
      );
    }

    return (
      <Button
        key={item.id}
        component={RouterLink}
        href={item.path}
        size="small"
        color="inherit"
        startIcon={item.icon ? <Iconify icon={item.icon} width={16} /> : undefined}
        sx={{
          px: 1.5,
          py: 0.75,
          gap: 0.5,
          borderRadius: 0,
          fontWeight: isActive ? 700 : 500,
          color: isActive ? 'primary.main' : 'text.secondary',
          borderBottom: '2px solid',
          borderColor: isActive ? 'primary.main' : 'transparent',
          '&:hover': {
            color: 'text.primary',
            bgcolor: 'transparent',
          },
        }}
      >
        <span>{item.label}</span>
        {item.badge && (
          <Label color="info" variant="soft" sx={{ height: 18, fontSize: 10, px: 0.75 }}>
            {item.badge}
          </Label>
        )}
      </Button>
    );
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      {(currentBanner || isAdmin) && (
        <Box
          sx={(theme) => ({
            py: { xs: 0.5, sm: 0.65 },
            px: { xs: 1, sm: 2 },
            color: 'common.white',
            background: `linear-gradient(90deg, ${theme.vars.palette.primary.dark} 0%, ${theme.vars.palette.primary.main} 50%, ${theme.vars.palette.secondary.main} 100%)`,
          })}
        >
          <Container maxWidth="xl" sx={{ px: { xs: 0.5, sm: 2 } }}>
            <Stack direction="row" alignItems="center" justifyContent="center" spacing={{ xs: 0.5, sm: 1 }}>
              {banners.length > 1 && (
                <IconButton
                  size="small"
                  aria-label="Önceki duyuru"
                  onClick={() =>
                    setBannerIndex((prev) => (prev - 1 + banners.length) % banners.length)
                  }
                  sx={{ color: 'common.white', p: 0.25, flexShrink: 0 }}
                >
                  <Iconify
                    icon="eva:arrow-ios-forward-fill"
                    width={14}
                    sx={{ transform: 'rotate(180deg)' }}
                  />
                </IconButton>
              )}

              {currentBanner ? (
                <Link
                  component={RouterLink}
                  href={currentBanner.href || '/announcements'}
                  underline="hover"
                  sx={{
                    color: 'common.white',
                    typography: 'caption',
                    fontSize: { xs: '0.7rem', sm: '0.75rem' },
                    lineHeight: 1.35,
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.5,
                    textAlign: 'center',
                    minWidth: 0,
                  }}
                >
                  <Iconify
                    icon="solar:bolt-bold"
                    width={13}
                    sx={{ flexShrink: 0, display: { xs: 'none', sm: 'inline-flex' } }}
                  />
                  <span>{currentBanner.message}</span>
                  <Iconify icon="eva:arrow-ios-forward-fill" width={13} sx={{ flexShrink: 0 }} />
                </Link>
              ) : (
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  Aktif üst şerit duyurusu yok
                </Typography>
              )}

              {banners.length > 1 && (
                <>
                  <IconButton
                    size="small"
                    aria-label="Sonraki duyuru"
                    onClick={() => setBannerIndex((prev) => (prev + 1) % banners.length)}
                    sx={{ color: 'common.white', p: 0.25, flexShrink: 0 }}
                  >
                    <Iconify icon="eva:arrow-ios-forward-fill" width={14} />
                  </IconButton>
                  <Typography
                    variant="caption"
                    sx={{ opacity: 0.8, fontSize: 11, display: { xs: 'none', sm: 'inline' } }}
                  >
                    {bannerIndex + 1}/{banners.length}
                  </Typography>
                </>
              )}

              {isAdmin && (
                <Tooltip title="Üst şerit duyurularını düzenle">
                  <IconButton
                    component={RouterLink}
                    href="/admin?tab=banners"
                    size="small"
                    aria-label="Üst şerit duyurularını düzenle"
                    sx={{
                      color: 'common.white',
                      p: 0.4,
                      ml: 0.5,
                      flexShrink: 0,
                      bgcolor: 'rgba(255, 255, 255, 0.14)',
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.24)' },
                    }}
                  >
                    <Iconify icon="solar:pen-bold" width={13} />
                  </IconButton>
                </Tooltip>
              )}
            </Stack>
          </Container>
        </Box>
      )}

      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={(theme) => ({
          borderBottom: `1px solid ${theme.vars.palette.divider}`,
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          bgcolor: varAlpha(theme.vars.palette.background.paperChannel, 0.94),
        })}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{ gap: { xs: 0.5, sm: 1.5, md: 3 }, minHeight: { xs: 56, md: 68 } }}
          >
            <MenuButton
              onClick={onMobileOpen}
              sx={{
                display: { xs: 'inline-flex', lg: 'none' },
                ml: -1,
                p: { xs: 0.75, sm: 1 },
                flexShrink: 0,
              }}
            />

            <Logo />

            <Box
              sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1, justifyContent: 'center' }}
            >
              <StorefrontSearch />
            </Box>

            <Stack
              direction="row"
              alignItems="center"
              spacing={{ xs: 0.25, sm: 0.75, md: 1 }}
              sx={{ ml: 'auto', flexShrink: 0 }}
            >
              {isAuthenticated && (
                <Button
                  component={RouterLink}
                  href="/profile?tab=publish"
                  variant="contained"
                  color="primary"
                  size="small"
                  startIcon={<Iconify icon="mingcute:add-line" width={16} />}
                  sx={{
                    display: { xs: 'none', sm: 'inline-flex' },
                    borderRadius: 99,
                    px: 2,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Asset Paylaş
                </Button>
              )}

              {isAdmin && (
                <Button
                  component={RouterLink}
                  href="/admin"
                  variant={pathname === '/admin' ? 'contained' : 'outlined'}
                  color="inherit"
                  size="small"
                  startIcon={<Iconify icon="solar:shield-keyhole-bold-duotone" width={18} />}
                  sx={{
                    display: { xs: 'none', md: 'inline-flex' },
                    borderRadius: 99,
                    px: 2,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Yönetim Paneli
                </Button>
              )}

              <Tooltip title="Sahip Olduklarım">
                <IconButton
                  component={RouterLink}
                  href="/my-assets"
                  color={pathname === '/my-assets' ? 'primary' : 'default'}
                  aria-label="Sahip Olduklarım"
                  sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
                >
                  <Badge badgeContent={ownedCount} color="primary">
                    <Iconify icon="solar:box-bold-duotone" width={22} />
                  </Badge>
                </IconButton>
              </Tooltip>

              <Tooltip title="Kaydedilenler">
                <IconButton
                  component={RouterLink}
                  href="/saved-assets"
                  color={pathname === '/saved-assets' ? 'primary' : 'default'}
                  aria-label="Kaydedilenler"
                  sx={{ p: { xs: 0.75, sm: 1 } }}
                >
                  <Badge
                    badgeContent={savedCount}
                    color="warning"
                    sx={{
                      '& .MuiBadge-badge': {
                        fontSize: { xs: 10, sm: 11 },
                        minWidth: { xs: 16, sm: 20 },
                        height: { xs: 16, sm: 20 },
                      },
                    }}
                  >
                    <Iconify icon="solar:star-bold" width={20} />
                  </Badge>
                </IconButton>
              </Tooltip>

              {isAuthenticated ? (
                <>
                  <NotificationsPopover
                    data={_notifications}
                    sx={{ p: { xs: 0.75, sm: 1 } }}
                  />
                  <AccountPopover
                    data={_account}
                    sx={{ width: { xs: 34, sm: 40 }, height: { xs: 34, sm: 40 } }}
                  />
                </>
              ) : (
                <Button
                  component={RouterLink}
                  href="/sign-in"
                  variant="contained"
                  color="primary"
                  size="small"
                  startIcon={<Iconify icon="solar:shield-keyhole-bold-duotone" width={18} />}
                  sx={{
                    borderRadius: 99,
                    px: { xs: 1.5, sm: 2.25 },
                    py: { xs: 0.5, sm: 0.6 },
                    minWidth: 'auto',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    fontSize: { xs: '0.75rem', sm: '0.8125rem' },
                    '& .MuiButton-startIcon': {
                      display: { xs: 'none', sm: 'inherit' },
                    },
                  }}
                >
                  Giriş Yap
                </Button>
              )}
            </Stack>
          </Toolbar>

          <Box sx={{ display: { xs: 'block', md: 'none' }, pb: 1.5 }}>
            <StorefrontSearch />
          </Box>
        </Container>

        <Box
          sx={(theme) => ({
            display: { xs: 'none', lg: 'block' },
            borderTop: `1px solid ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)}`,
          })}
        >
          <Container maxWidth="xl">
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Stack direction="row" alignItems="center" spacing={0.5}>
                {STORE_CATEGORIES.map((item) => renderNavButton(item))}
              </Stack>

              <Stack direction="row" alignItems="center" spacing={0.5}>
                {RIGHT_LINKS.map((item) => renderNavButton(item))}
              </Stack>
            </Stack>
          </Container>
        </Box>
      </AppBar>

      <Popover
        open={Boolean(popoverState)}
        anchorEl={popoverState?.anchorEl}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{
          paper: {
            sx: {
              mt: 0.5,
              p: 2.5,
              borderRadius: 2,
              width: popoverState?.item.promo ? 580 : 300,
              maxWidth: '92vw',
              boxShadow: (theme) => theme.vars.customShadows.z20,
            },
          },
        }}
      >
        {popoverState && (
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2.5}
            divider={
              popoverState.item.promo ? (
                <Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />
              ) : undefined
            }
          >
            <Stack spacing={0.5} sx={{ flex: 1 }}>
              <Typography
                variant="overline"
                sx={{ px: 1.25, pb: 0.5, color: 'text.disabled', display: 'block' }}
              >
                {popoverState.item.label}
              </Typography>

              {popoverState.item.children?.map((child) => {
                const isSelected = pathname === child.path;
                return (
                  <Box
                    key={child.path}
                    component={RouterLink}
                    href={child.path}
                    onClick={handleCloseMenu}
                    sx={{
                      p: 1.25,
                      borderRadius: 1,
                      textDecoration: 'none',
                      color: 'inherit',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1.25,
                      bgcolor: isSelected ? 'action.selected' : 'transparent',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    {child.icon && (
                      <Iconify
                        icon={child.icon}
                        width={20}
                        sx={{ color: 'primary.main', mt: 0.25, flexShrink: 0 }}
                      />
                    )}
                    <Box>
                      <Typography variant="subtitle2" color={isSelected ? 'primary.main' : 'text.primary'}>
                        {child.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" display="block">
                        {child.subtitle}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Stack>

            {popoverState.item.promo && (
              <Card
                component={RouterLink}
                href={popoverState.item.promo.path}
                onClick={handleCloseMenu}
                sx={{
                  width: { xs: 1, sm: 210 },
                  flexShrink: 0,
                  overflow: 'hidden',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  border: (theme) => `1px solid ${theme.vars.palette.divider}`,
                }}
              >
                <Box
                  component="img"
                  src={popoverState.item.promo.image}
                  alt={popoverState.item.promo.title}
                  sx={{ width: 1, height: 112, objectFit: 'cover' }}
                />
                <Box sx={{ p: 1.5 }}>
                  <Typography variant="subtitle2" color="text.primary" sx={{ mb: 0.5 }}>
                    {popoverState.item.promo.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {popoverState.item.promo.subtitle}
                  </Typography>
                </Box>
              </Card>
            )}
          </Stack>
        )}
      </Popover>

      <NavMobile
        data={mobileNavData}
        open={mobileOpen}
        onClose={onMobileClose}
        workspaces={_workspaces}
        slots={{ bottomArea: mobileBottomArea }}
      />

      <Box component="main" sx={{ flex: '1 1 auto', py: { xs: 3, md: 4 } }}>
        {children}
      </Box>

      <Footer />
    </Box>
  );
}

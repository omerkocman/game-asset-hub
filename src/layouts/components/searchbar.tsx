import type { BoxProps } from '@mui/material/Box';
import type { UnitItem, AssetItem, AnnouncementItem } from 'src/types';

import { varAlpha } from 'minimal-shared/utils';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Slide from '@mui/material/Slide';
import Input from '@mui/material/Input';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import ClickAwayListener from '@mui/material/ClickAwayListener';

import { useRouter } from 'src/routes/hooks';

import { unitService, assetService, announcementService } from 'src/services';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

type SearchResultItem = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  badge: string;
  image?: string;
};

export function Searchbar({ sx, ...other }: BoxProps) {
  const theme = useTheme();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [units, setUnits] = useState<UnitItem[]>([]);

  useEffect(() => {
    if (!open) return undefined;

    let active = true;

    async function loadAll() {
      const [assetList, annList, unitList] = await Promise.all([
        assetService.getAll(),
        announcementService.getAll(),
        unitService.getAll(),
      ]);
      if (active) {
        setAssets(assetList);
        setAnnouncements(annList);
        setUnits(unitList);
      }
    }

    loadAll();

    return () => {
      active = false;
    };
  }, [open]);

  const handleOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    setQuery('');
  }, []);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matchedAssets: SearchResultItem[] = assets
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.engineCompatibility.some((eng) => eng.toLowerCase().includes(q))
      )
      .slice(0, 4)
      .map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: item.price === 0 ? 'Ücretsiz Paket' : `${item.price.toLocaleString('tr-TR')} TL`,
        href: `/assets/detail/${item.slug}`,
        badge: 'Asset',
        image: item.thumbnailUrl,
      }));

    const matchedAnnouncements: SearchResultItem[] = announcements
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: item.summary,
        href: '/announcements',
        badge: item.category,
        image: item.coverUrl,
      }));

    const matchedUnits: SearchResultItem[] = units
      .filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.tools.some((tool) => tool.toLowerCase().includes(q))
      )
      .slice(0, 2)
      .map((item) => ({
        id: item.id,
        title: item.name,
        subtitle: item.shortDescription,
        href: `/units/${item.slug}`,
        badge: 'Birim',
        image: item.coverUrl,
      }));

    return [...matchedAssets, ...matchedAnnouncements, ...matchedUnits];
  }, [query, assets, announcements, units]);

  const handleSelect = (href: string) => {
    handleClose();
    router.push(href);
  };

  const handleSearchAction = () => {
    if (results.length > 0) {
      handleSelect(results[0].href);
    } else if (query.trim()) {
      handleSelect('/assets');
    } else {
      handleClose();
    }
  };

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <div>
        {!open && (
          <IconButton onClick={handleOpen} aria-label="Ara">
            <Iconify icon="eva:search-fill" />
          </IconButton>
        )}

        <Slide direction="down" in={open} mountOnEnter unmountOnExit>
          <Box
            sx={{
              top: 0,
              left: 0,
              zIndex: 99,
              width: '100%',
              position: 'absolute',
              ...sx,
            }}
            {...other}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                px: { xs: 3, md: 5 },
                boxShadow: theme.vars.customShadows.z8,
                height: {
                  xs: 'var(--layout-header-mobile-height)',
                  md: 'var(--layout-header-desktop-height)',
                },
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                backgroundColor: varAlpha(theme.vars.palette.background.defaultChannel, 0.94),
              }}
            >
              <Input
                autoFocus
                fullWidth
                disableUnderline
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') handleSearchAction();
                  if (event.key === 'Escape') handleClose();
                }}
                placeholder="Asset, oyun motoru, duyuru veya birim ara (örn: Unity, 3D, Cyberpunk)..."
                startAdornment={
                  <InputAdornment position="start">
                    <Iconify width={20} icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                }
                sx={{ fontWeight: 'fontWeightMedium' }}
              />

              <Stack direction="row" spacing={1}>
                <Button variant="contained" onClick={handleSearchAction}>
                  Ara
                </Button>
                <IconButton onClick={handleClose} aria-label="Aramayı kapat">
                  <Iconify icon="mingcute:close-line" width={20} />
                </IconButton>
              </Stack>
            </Box>

            {query.trim().length > 0 && (
              <Box sx={{ px: { xs: 2, md: 5 }, pt: 1 }}>
                <Card
                  sx={{
                    p: 1.5,
                    maxHeight: 380,
                    overflowY: 'auto',
                    boxShadow: theme.vars.customShadows.z20,
                  }}
                >
                  {results.length === 0 ? (
                    <Typography variant="body2" color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>
                      &ldquo;{query}&rdquo; için eşleşen sonuç bulunamadı.
                    </Typography>
                  ) : (
                    <Stack spacing={0.5}>
                      {results.map((item) => (
                        <Box
                          key={`${item.badge}-${item.id}`}
                          onClick={() => handleSelect(item.href)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter') handleSelect(item.href);
                          }}
                          sx={{
                            p: 1.25,
                            gap: 1.5,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'action.hover' },
                          }}
                        >
                          <Avatar
                            variant="rounded"
                            src={item.image}
                            alt={item.title}
                            sx={{ width: 44, height: 44, flexShrink: 0 }}
                          />
                          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                            <Typography variant="subtitle2" noWrap>
                              {item.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" noWrap display="block">
                              {item.subtitle}
                            </Typography>
                          </Box>
                          <Label color="primary" variant="soft">
                            {item.badge}
                          </Label>
                        </Box>
                      ))}
                    </Stack>
                  )}
                </Card>
              </Box>
            )}
          </Box>
        </Slide>
      </div>
    </ClickAwayListener>
  );
}

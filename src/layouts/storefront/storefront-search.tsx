import type { UnitItem, AssetItem, AnnouncementItem } from 'src/types';

import { useMemo, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TextField from '@mui/material/TextField';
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
  creatorName?: string;
  creatorHref?: string;
};

export function StorefrontSearch() {
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [units, setUnits] = useState<UnitItem[]>([]);

  useEffect(() => {
    if (!focused || loaded) return undefined;

    let active = true;

    async function loadData() {
      const [assetList, annList, unitList] = await Promise.all([
        assetService.getAll(),
        announcementService.getAll(),
        unitService.getAll(),
      ]);
      if (active) {
        setAssets(assetList);
        setAnnouncements(annList);
        setUnits(unitList);
        setLoaded(true);
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, [focused, loaded]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const creatorMap = new Map<string, { name: string; avatar?: string; count: number }>();
    assets.forEach((item) => {
      const existing = creatorMap.get(item.authorSlug);
      creatorMap.set(item.authorSlug, {
        name: item.authorName,
        avatar: item.authorAvatarUrl,
        count: (existing?.count ?? 0) + 1,
      });
    });

    const matchedCreators: SearchResultItem[] = Array.from(creatorMap.entries())
      .filter(([, info]) => info.name.toLowerCase().includes(q))
      .slice(0, 2)
      .map(([slug, info]) => ({
        id: `creator-${slug}`,
        title: info.name,
        subtitle: `${info.count} dijital asset paketi`,
        href: `/creators/${slug}`,
        badge: 'Üretici',
        image: info.avatar,
      }));

    const matchedAssets: SearchResultItem[] = assets
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.authorName.toLowerCase().includes(q) ||
          item.fileFormats.some((fmt) => fmt.toLowerCase().includes(q)) ||
          item.engineCompatibility.some((eng) => eng.toLowerCase().includes(q))
      )
      .slice(0, 4)
      .map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: `${item.fileSizeMb} MB • ${item.fileFormats.join(', ')}`,
        href: `/assets/detail/${item.slug}`,
        badge: 'Asset',
        image: item.thumbnailUrl,
        creatorName: item.authorName,
        creatorHref: `/creators/${item.authorSlug}`,
      }));

    const matchedAnnouncements: SearchResultItem[] = announcements
      .filter((item) => item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q))
      .slice(0, 2)
      .map((item) => ({
        id: item.id,
        title: item.title,
        subtitle: item.summary,
        href: `/announcements?id=${item.id}`,
        badge: item.category,
        image: item.coverUrl,
      }));

    const matchedUnits: SearchResultItem[] = units
      .filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.tools.some((tool) => tool.toLowerCase().includes(q))
      )
      .slice(0, 1)
      .map((item) => ({
        id: item.id,
        title: item.name,
        subtitle: item.shortDescription,
        href: `/units/${item.slug}`,
        badge: 'Çözüm',
        image: item.coverUrl,
      }));

    return [...matchedCreators, ...matchedAssets, ...matchedAnnouncements, ...matchedUnits];
  }, [query, assets, announcements, units]);

  const handleSelect = (href: string) => {
    setFocused(false);
    setQuery('');
    router.push(href);
  };

  return (
    <ClickAwayListener onClickAway={() => setFocused(false)}>
      <Box sx={{ position: 'relative', flexGrow: 1, maxWidth: 580 }}>
        <TextField
          fullWidth
          size="small"
          value={query}
          onFocus={() => setFocused(true)}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && results.length > 0) {
              handleSelect(results[0].href);
            }
            if (event.key === 'Escape') {
              setFocused(false);
            }
          }}
          placeholder="3D, .fbx, .wav, Unity, Godot veya üretici ara..."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" width={19} sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
              endAdornment: query ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setQuery('')} aria-label="Temizle">
                    <Iconify icon="mingcute:close-line" width={16} />
                  </IconButton>
                </InputAdornment>
              ) : undefined,
            },
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 99,
              bgcolor: 'background.neutral',
            },
          }}
        />

        {focused && query.trim().length > 0 && (
          <Card
            sx={{
              top: '100%',
              left: 0,
              right: 0,
              mt: 1,
              p: 1.25,
              zIndex: 1300,
              maxHeight: 400,
              overflowY: 'auto',
              position: 'absolute',
              boxShadow: (theme) => theme.vars.customShadows.z20,
            }}
          >
            {results.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>
                &ldquo;{query}&rdquo; için sonuç bulunamadı.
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
                      p: 1,
                      gap: 1.5,
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <Avatar
                      variant={item.badge === 'Üretici' ? 'circular' : 'rounded'}
                      src={item.image}
                      alt={item.title}
                      sx={{ width: 42, height: 42, flexShrink: 0 }}
                    />
                    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                      <Typography variant="subtitle2" noWrap>
                        {item.title}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                        {item.creatorName && item.creatorHref && (
                          <Link
                            component="button"
                            type="button"
                            variant="caption"
                            color="primary.main"
                            fontWeight={600}
                            underline="hover"
                            onClick={(event) => {
                              event.stopPropagation();
                              handleSelect(item.creatorHref!);
                            }}
                          >
                            {item.creatorName}
                          </Link>
                        )}
                        <Typography variant="caption" color="text.secondary" noWrap>
                          {item.subtitle}
                        </Typography>
                      </Stack>
                    </Box>
                    <Label color={item.badge === 'Üretici' ? 'secondary' : 'primary'} variant="soft">
                      {item.badge}
                    </Label>
                  </Box>
                ))}
              </Stack>
            )}
          </Card>
        )}
      </Box>
    </ClickAwayListener>
  );
}

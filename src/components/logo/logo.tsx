import type { LinkProps } from '@mui/material/Link';

import { useId } from 'react';
import { mergeClasses } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { styled, useTheme } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';

import { logoClasses } from './classes';

export type LogoProps = LinkProps & {
  isSingle?: boolean;
  disabled?: boolean;
};

export function Logo({
  sx,
  disabled,
  className,
  href = '/',
  isSingle = false,
  ...other
}: LogoProps) {
  const theme = useTheme();
  const gradientId = useId();

  const PRIMARY_LIGHT = theme.vars.palette.primary.light;
  const PRIMARY_MAIN = theme.vars.palette.primary.main;
  const SECONDARY_MAIN = theme.vars.palette.secondary.main;

  const mark = (
    <Box
      component="svg"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      sx={{ width: { xs: 30, sm: 34 }, height: { xs: 30, sm: 34 }, flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`${gradientId}-bg`} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor={PRIMARY_MAIN} />
          <stop offset="1" stopColor={SECONDARY_MAIN} />
        </linearGradient>
        <linearGradient id={`${gradientId}-top`} x1="20" y1="8" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor={PRIMARY_LIGHT} />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill={`url(#${gradientId}-bg)`} />
      <path d="M20 8.5L30.5 14.5L20 20.5L9.5 14.5L20 8.5Z" fill={`url(#${gradientId}-top)`} />
      <path d="M9.5 16.5L19 22V31.5L9.5 26V16.5Z" fill="#FFFFFF" fillOpacity="0.88" />
      <path d="M30.5 16.5L21 22V31.5L30.5 26V16.5Z" fill="#FFFFFF" fillOpacity="0.58" />
      <rect x="24.5" y="9" width="4" height="4" rx="1" fill="#FFFFFF" />
    </Box>
  );

  return (
    <LogoRoot
      component={RouterLink}
      href={href}
      aria-label="ForgePixel"
      underline="none"
      className={mergeClasses([logoClasses.root, className])}
      sx={[
        {
          gap: { xs: 0.75, sm: 1.25 },
          alignItems: 'center',
          ...(disabled && { pointerEvents: 'none' }),
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      {mark}
      {!isSingle && (
        <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 800,
              letterSpacing: -0.3,
              color: 'text.primary',
              lineHeight: 1.1,
              fontSize: { xs: '0.95rem', sm: '1rem' },
              whiteSpace: 'nowrap',
            }}
          >
            Forge
            <Box component="span" sx={{ color: 'primary.main' }}>
              Pixel
            </Box>
          </Typography>
          <Typography
            variant="caption"
            sx={{
              display: { xs: 'none', sm: 'block' },
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: 0.6,
              color: 'text.secondary',
              textTransform: 'uppercase',
            }}
          >
            Asset Hub
          </Typography>
        </Box>
      )}
    </LogoRoot>
  );
}

const LogoRoot = styled(Link)(() => ({
  flexShrink: 0,
  display: 'inline-flex',
  verticalAlign: 'middle',
}));

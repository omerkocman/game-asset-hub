import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import ListItem from '@mui/material/ListItem';
import { useTheme } from '@mui/material/styles';
import ListItemButton from '@mui/material/ListItemButton';
import Drawer, { drawerClasses } from '@mui/material/Drawer';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Logo } from 'src/components/logo';
import { Iconify } from 'src/components/iconify';

import type { NavItem } from '../nav-config-dashboard';
import type { WorkspacesPopoverProps } from '../components/workspaces-popover';

export type NavContentProps = {
  data: NavItem[];
  slots?: {
    topArea?: React.ReactNode;
    bottomArea?: React.ReactNode;
  };
  workspaces: WorkspacesPopoverProps['data'];
  sx?: SxProps<Theme>;
};

export function NavDesktop({
  sx,
  data,
  slots,
  workspaces,
  layoutQuery,
}: NavContentProps & { layoutQuery: Breakpoint }) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        pt: 2.5,
        px: 2.5,
        top: 0,
        left: 0,
        height: '100vh',
        overflow: 'hidden',
        display: 'none',
        position: 'fixed',
        flexDirection: 'column',
        zIndex: 'var(--layout-nav-zIndex)',
        width: 'var(--layout-nav-vertical-width)',
        borderRight: `1px solid ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)}`,
        [theme.breakpoints.up(layoutQuery)]: {
          display: 'flex',
        },
        ...sx,
      }}
    >
      <NavContent data={data} slots={slots} workspaces={workspaces} />
    </Box>
  );
}

export function NavMobile({
  sx,
  data,
  open,
  slots,
  onClose,
  workspaces,
}: NavContentProps & { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      sx={{
        [`& .${drawerClasses.paper}`]: {
          pt: 2.5,
          px: 2.5,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          width: 'var(--layout-nav-mobile-width)',
          ...sx,
        },
      }}
    >
      <NavContent data={data} slots={slots} workspaces={workspaces} />
    </Drawer>
  );
}

export function NavContent({ data, slots, sx }: NavContentProps) {
  const pathname = usePathname();
  const { search } = useLocation();
  const currentUrl = `${pathname}${search}`;

  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    data.forEach((item) => {
      if (item.children?.some((child) => pathname.startsWith(child.path))) {
        initial[item.title] = true;
      }
    });
    return initial;
  });

  const handleToggle = (title: string) => {
    setOpenMenus((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <>
      <Box sx={{ flexShrink: 0, mb: 2.5 }}>
        <Logo />
        {slots?.topArea}
      </Box>

      <Box
        component="nav"
        sx={[
          {
            flex: '1 1 auto',
            minHeight: 0,
            overflowY: 'auto',
            pr: 0.5,
            pb: 3,
            display: 'flex',
            flexDirection: 'column',
            '&::-webkit-scrollbar': { width: 6 },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: 3,
              bgcolor: (theme) => varAlpha(theme.vars.palette.grey['500Channel'], 0.28),
            },
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        <Box
          component="ul"
          sx={{
            gap: 0.5,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {data.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isParentActive = hasChildren
              ? pathname === item.path || pathname.startsWith(`${item.path}/`)
              : item.path.includes('?')
                ? currentUrl === item.path
                : item.path === pathname && !search;
            const isOpen = Boolean(openMenus[item.title]);

            if (hasChildren) {
              return (
                <Box key={item.title} component="li" sx={{ listStyle: 'none' }}>
                  <ListItemButton
                    disableGutters
                    onClick={() => handleToggle(item.title)}
                    sx={[
                      (theme) => ({
                        pl: 2,
                        py: 1,
                        gap: 1.75,
                        pr: 1.5,
                        borderRadius: 0.75,
                        typography: 'body2',
                        fontWeight: 'fontWeightMedium',
                        color: theme.vars.palette.text.secondary,
                        minHeight: 44,
                        ...(isParentActive && {
                          fontWeight: 'fontWeightSemiBold',
                          color: theme.vars.palette.primary.main,
                          bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.08),
                          '&:hover': {
                            bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.16),
                          },
                        }),
                      }),
                    ]}
                  >
                    <Box
                      component="span"
                      sx={{ width: 24, height: 24, display: 'inline-flex', alignItems: 'center' }}
                    >
                      {item.icon}
                    </Box>

                    <Box component="span" sx={{ flexGrow: 1 }}>
                      {item.title}
                    </Box>

                    <Iconify
                      width={16}
                      icon={isOpen ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'}
                    />
                  </ListItemButton>

                  <Collapse in={isOpen} unmountOnExit>
                    <Box
                      component="ul"
                      sx={{
                        pl: 2.5,
                        pt: 0.5,
                        gap: 0.25,
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      {item.children?.map((child) => {
                        const isChildActive = pathname === child.path;

                        return (
                          <ListItem disableGutters disablePadding key={child.path}>
                            <ListItemButton
                              disableGutters
                              component={RouterLink}
                              href={child.path}
                              sx={[
                                (theme) => ({
                                  pl: 1.75,
                                  py: 0.75,
                                  pr: 1.5,
                                  gap: 1.25,
                                  borderRadius: 0.75,
                                  typography: 'body2',
                                  color: theme.vars.palette.text.secondary,
                                  minHeight: 36,
                                  ...(isChildActive && {
                                    fontWeight: 'fontWeightSemiBold',
                                    color: theme.vars.palette.primary.main,
                                    bgcolor: varAlpha(
                                      theme.vars.palette.primary.mainChannel,
                                      0.08
                                    ),
                                  }),
                                }),
                              ]}
                            >
                              {child.icon ? (
                                <Box
                                  component="span"
                                  sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    color: isChildActive ? 'primary.main' : 'text.disabled',
                                  }}
                                >
                                  {child.icon}
                                </Box>
                              ) : (
                                <Box
                                  component="span"
                                  sx={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: '50%',
                                    bgcolor: isChildActive ? 'primary.main' : 'text.disabled',
                                  }}
                                />
                              )}
                              <Box component="span" sx={{ flexGrow: 1 }}>
                                {child.title}
                              </Box>
                            </ListItemButton>
                          </ListItem>
                        );
                      })}
                    </Box>
                  </Collapse>
                </Box>
              );
            }

            return (
              <ListItem disableGutters disablePadding key={item.title}>
                <ListItemButton
                  disableGutters
                  component={RouterLink}
                  href={item.path}
                  sx={[
                    (theme) => ({
                      pl: 2,
                      py: 1,
                      gap: 1.75,
                      pr: 1.5,
                      borderRadius: 0.75,
                      typography: 'body2',
                      fontWeight: 'fontWeightMedium',
                      color: theme.vars.palette.text.secondary,
                      minHeight: 44,
                      ...(isParentActive && {
                        fontWeight: 'fontWeightSemiBold',
                        color: theme.vars.palette.primary.main,
                        bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.08),
                        '&:hover': {
                          bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.16),
                        },
                      }),
                    }),
                  ]}
                >
                  <Box
                    component="span"
                    sx={{ width: 24, height: 24, display: 'inline-flex', alignItems: 'center' }}
                  >
                    {item.icon}
                  </Box>

                  <Box component="span" sx={{ flexGrow: 1 }}>
                    {item.title}
                  </Box>

                  {item.info && item.info}
                </ListItemButton>
              </ListItem>
            );
          })}
        </Box>
      </Box>

      {slots?.bottomArea}
    </>
  );
}

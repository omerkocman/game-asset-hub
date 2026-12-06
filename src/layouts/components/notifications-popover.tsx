import type { IconifyName } from 'src/components/iconify';
import type { IconButtonProps } from '@mui/material/IconButton';
import type { AppNotification, AppNotificationType } from 'src/services';

import dayjs from 'dayjs';
import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';

import { useRouter } from 'src/routes/hooks';

import { notificationService, NOTIFICATIONS_UPDATED_EVENT } from 'src/services';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

export type NotificationsPopoverProps = IconButtonProps & {
  data?: unknown[];
};

const TYPE_META: Record<
  AppNotificationType,
  { icon: IconifyName; color: string; bgcolor: string }
> = {
  asset: { icon: 'solar:box-bold-duotone', color: '#1877F2', bgcolor: 'rgba(24, 119, 242, 0.12)' },
  announcement: {
    icon: 'solar:megaphone-bold',
    color: '#FFAB00',
    bgcolor: 'rgba(255, 171, 0, 0.14)',
  },
  message: {
    icon: 'solar:letter-bold-duotone',
    color: '#8E33FF',
    bgcolor: 'rgba(142, 51, 255, 0.12)',
  },
  purchase: {
    icon: 'solar:check-circle-bold',
    color: '#22C55E',
    bgcolor: 'rgba(34, 197, 94, 0.14)',
  },
};

export function NotificationsPopover({ sx, ...other }: NotificationsPopoverProps) {
  const router = useRouter();
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    notificationService.getAll()
  );
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);

  useEffect(() => {
    const sync = () => setNotifications(notificationService.getAll());
    window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const totalUnRead = notifications.filter((item) => item.isUnRead).length;
  const unreadList = notifications.filter((item) => item.isUnRead);
  const readList = notifications.filter((item) => !item.isUnRead);

  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleMarkAllAsRead = useCallback(() => {
    notificationService.markAllAsRead();
  }, []);

  const handleClearAll = useCallback(() => {
    notificationService.clearAll();
  }, []);

  const handleClickItem = useCallback(
    (item: AppNotification) => {
      notificationService.markAsRead(item.id);
      handleClosePopover();
      router.push(item.href);
    },
    [handleClosePopover, router]
  );

  return (
    <>
      <IconButton
        color={openPopover ? 'primary' : 'default'}
        onClick={handleOpenPopover}
        aria-label="Bildirimler"
        sx={sx}
        {...other}
      >
        <Badge badgeContent={totalUnRead} color="error">
          <Iconify width={24} icon="solar:bell-bing-bold-duotone" />
        </Badge>
      </IconButton>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              width: 370,
              maxWidth: 'calc(100vw - 24px)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            },
          },
        }}
      >
        <Box
          sx={{
            py: 2,
            pl: 2.5,
            pr: 1.5,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1">Bildirimler</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {totalUnRead > 0
                ? `${totalUnRead} okunmamış bildiriminiz var`
                : 'Tüm bildirimler okundu'}
            </Typography>
          </Box>

          {totalUnRead > 0 && (
            <Tooltip title="Tümünü okundu işaretle">
              <IconButton color="primary" onClick={handleMarkAllAsRead}>
                <Iconify icon="eva:done-all-fill" />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Scrollbar fillContent sx={{ minHeight: 200, maxHeight: 380 }}>
          {notifications.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Henüz bir bildirim bulunmuyor.
              </Typography>
            </Box>
          ) : (
            <>
              {unreadList.length > 0 && (
                <List
                  disablePadding
                  subheader={
                    <ListSubheader disableSticky sx={{ py: 1, px: 2.5, typography: 'overline' }}>
                      Yeni
                    </ListSubheader>
                  }
                >
                  {unreadList.map((notification) => (
                    <NotificationRow
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleClickItem(notification)}
                    />
                  ))}
                </List>
              )}

              {readList.length > 0 && (
                <List
                  disablePadding
                  subheader={
                    <ListSubheader disableSticky sx={{ py: 1, px: 2.5, typography: 'overline' }}>
                      Daha Önce
                    </ListSubheader>
                  }
                >
                  {readList.map((notification) => (
                    <NotificationRow
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleClickItem(notification)}
                    />
                  ))}
                </List>
              )}
            </>
          )}
        </Scrollbar>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box sx={{ p: 1, display: 'flex', gap: 1 }}>
          <Button
            fullWidth
            size="small"
            color="inherit"
            onClick={() => {
              handleClosePopover();
              router.push('/announcements');
            }}
          >
            Tüm Duyurular
          </Button>
          {notifications.length > 0 && (
            <Button size="small" color="error" onClick={handleClearAll}>
              Temizle
            </Button>
          )}
        </Box>
      </Popover>
    </>
  );
}

function NotificationRow({
  notification,
  onClick,
}: {
  notification: AppNotification;
  onClick: () => void;
}) {
  const meta = TYPE_META[notification.type];

  return (
    <ListItemButton
      onClick={onClick}
      sx={{
        py: 1.5,
        px: 2.5,
        mt: '1px',
        ...(notification.isUnRead && {
          bgcolor: 'action.selected',
        }),
      }}
    >
      <ListItemAvatar>
        <Avatar sx={{ bgcolor: meta.bgcolor, color: meta.color }}>
          <Iconify icon={meta.icon} width={22} />
        </Avatar>
      </ListItemAvatar>
      <ListItemText
        primary={
          <Typography variant="subtitle2" sx={{ lineHeight: 1.35 }}>
            {notification.title}
          </Typography>
        }
        secondary={
          <Box component="span" sx={{ display: 'block', mt: 0.25 }}>
            <Typography
              component="span"
              variant="caption"
              color="text.secondary"
              sx={{ display: 'block', mb: 0.5 }}
            >
              {notification.description}
            </Typography>
            <Typography
              component="span"
              variant="caption"
              sx={{
                gap: 0.5,
                display: 'inline-flex',
                alignItems: 'center',
                color: 'text.disabled',
              }}
            >
              <Iconify width={13} icon="solar:clock-circle-outline" />
              {dayjs(notification.createdAt).format('DD.MM.YYYY HH:mm')}
            </Typography>
          </Box>
        }
      />
    </ListItemButton>
  );
}

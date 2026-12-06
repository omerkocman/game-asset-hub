import type { ContactMessage, ContactMessageStatus } from 'src/types';

import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { contactService } from 'src/services';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

export function AdminMessagesManager() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const loadMessages = async () => {
    const data = await contactService.getAll();
    setMessages(data);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleStatusChange = async (id: string, status: ContactMessageStatus) => {
    await contactService.updateStatus(id, status);
    await loadMessages();
  };

  const handleDelete = async (id: string) => {
    await contactService.remove(id);
    await loadMessages();
  };

  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Gelen Şikayet ve Öneri Talepleri ({messages.length})
      </Typography>

      {messages.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          Henüz iletişim formundan gelen bir mesaj bulunmuyor.
        </Typography>
      ) : (
        <Stack spacing={2}>
          {messages.map((msg) => (
            <Box
              key={msg.id}
              sx={(theme) => ({
                p: 2,
                borderRadius: 1.5,
                border: `1px solid ${theme.vars.palette.divider}`,
              })}
            >
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
                spacing={1.5}
                sx={{ mb: 1 }}
              >
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                  <Label
                    color={msg.type === 'Şikayet' ? 'error' : 'info'}
                    variant="soft"
                    startIcon={<Iconify icon="solar:letter-bold-duotone" width={14} />}
                  >
                    {msg.type}
                  </Label>
                  <Typography variant="subtitle1">{msg.subject}</Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <Select
                    size="small"
                    value={msg.status}
                    onChange={(event) =>
                      handleStatusChange(msg.id, event.target.value as ContactMessageStatus)
                    }
                    sx={{ minWidth: 130 }}
                  >
                    <MenuItem value="Yeni">Yeni</MenuItem>
                    <MenuItem value="İncelendi">İncelendi</MenuItem>
                    <MenuItem value="Yanıtlandı">Yanıtlandı</MenuItem>
                  </Select>

                  <IconButton
                    color="error"
                    size="small"
                    aria-label="Sil"
                    onClick={() => handleDelete(msg.id)}
                  >
                    <Iconify icon="solar:trash-bin-trash-bold" width={18} />
                  </IconButton>
                </Stack>
              </Stack>

              <Typography variant="body2" color="text.primary" sx={{ mb: 1.5 }}>
                {msg.message}
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                justifyContent="space-between"
              >
                <Typography variant="caption" color="text.secondary">
                  Gönderen: {msg.senderName} ({msg.senderEmail}) → Alıcı: {msg.recipientEmail}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {dayjs(msg.createdAt).format('DD.MM.YYYY HH:mm')}
                </Typography>
              </Stack>
            </Box>
          ))}
        </Stack>
      )}
    </Card>
  );
}

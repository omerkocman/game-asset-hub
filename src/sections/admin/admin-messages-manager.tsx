import type { ContactMessage } from 'src/types';

import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { toast } from 'src/utils/toast';

import { contactService } from 'src/services';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

const STATUS_COLOR = {
  Yeni: 'warning',
  İncelendi: 'info',
  Yanıtlandı: 'success',
} as const;

export function AdminMessagesManager() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [activeMessage, setActiveMessage] = useState<ContactMessage | null>(null);
  const [replyText, setReplyText] = useState('');

  const loadMessages = async () => {
    const data = await contactService.getAll();
    setMessages(data);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleOpenInspect = async (msg: ContactMessage) => {
    if (msg.status === 'Yeni') {
      await contactService.updateStatus(msg.id, 'İncelendi');
      const updatedMsg: ContactMessage = { ...msg, status: 'İncelendi' };
      setActiveMessage(updatedMsg);
      setReplyText(updatedMsg.replyText ?? '');
      await loadMessages();
      toast.info('Talep incelendi olarak işaretlendi.');
      return;
    }

    setActiveMessage(msg);
    setReplyText(msg.replyText ?? '');
  };

  const handleSendReply = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!activeMessage || !replyText.trim()) return;

    await contactService.reply(activeMessage.id, replyText);
    setActiveMessage(null);
    setReplyText('');
    await loadMessages();
    toast.success('Yanıt kaydedildi ve talep yanıtlandı olarak güncellendi.');
  };

  const handleDelete = async (id: string) => {
    await contactService.remove(id);
    if (activeMessage?.id === id) {
      setActiveMessage(null);
    }
    await loadMessages();
    toast.info('Talep silindi.');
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
                  <Label color={STATUS_COLOR[msg.status]} variant="soft">
                    {msg.status}
                  </Label>
                  <Typography variant="subtitle1">{msg.subject}</Typography>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <Button
                    size="small"
                    variant={msg.status === 'Yeni' ? 'contained' : 'outlined'}
                    color={msg.status === 'Yanıtlandı' ? 'success' : 'primary'}
                    startIcon={<Iconify icon="solar:eye-bold" width={16} />}
                    onClick={() => handleOpenInspect(msg)}
                  >
                    {msg.status === 'Yanıtlandı' ? 'Yanıtı Gör' : 'İncele & Yanıtla'}
                  </Button>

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

              {msg.replyText && (
                <Box
                  sx={(theme) => ({
                    p: 1.5,
                    mb: 1.5,
                    borderRadius: 1,
                    bgcolor: 'background.neutral',
                    borderLeft: `3px solid ${theme.vars.palette.success.main}`,
                  })}
                >
                  <Typography variant="caption" color="success.main" fontWeight={700} display="block">
                    Yönetici Yanıtı{' '}
                    {msg.repliedAt ? `• ${dayjs(msg.repliedAt).format('DD.MM.YYYY HH:mm')}` : ''}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                    {msg.replyText}
                  </Typography>
                </Box>
              )}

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

      <Dialog
        open={Boolean(activeMessage)}
        onClose={() => setActiveMessage(null)}
        maxWidth="sm"
        fullWidth
      >
        {activeMessage && (
          <Box component="form" onSubmit={handleSendReply}>
            <DialogTitle>
              <Stack direction="row" spacing={1} alignItems="center">
                <Label color={STATUS_COLOR[activeMessage.status]} variant="soft">
                  {activeMessage.status}
                </Label>
                <Typography variant="h6" noWrap>
                  {activeMessage.subject}
                </Typography>
              </Stack>
            </DialogTitle>

            <DialogContent dividers>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Gönderen: <strong>{activeMessage.senderName}</strong> ({activeMessage.senderEmail}) •{' '}
                    {dayjs(activeMessage.createdAt).format('DD.MM.YYYY HH:mm')}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {activeMessage.message}
                  </Typography>
                </Box>

                <Divider />

                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Yönetici Yanıtı"
                  placeholder="Kullanıcıya gönderilecek yanıtınızı yazın..."
                  value={replyText}
                  onChange={(event) => setReplyText(event.target.value)}
                  required
                />
              </Stack>
            </DialogContent>

            <DialogActions>
              <Button color="inherit" onClick={() => setActiveMessage(null)}>
                Kapat
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="success"
                startIcon={<Iconify icon="solar:check-circle-bold" width={18} />}
              >
                Yanıtı Gönder
              </Button>
            </DialogActions>
          </Box>
        )}
      </Dialog>
    </Card>
  );
}

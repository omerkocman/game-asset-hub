import type { ToastPayload } from 'src/utils/toast';
import type { SlideProps } from '@mui/material/Slide';

import { useState, useEffect } from 'react';

import Alert from '@mui/material/Alert';
import Slide from '@mui/material/Slide';
import Snackbar from '@mui/material/Snackbar';

import { toast } from 'src/utils/toast';

function SlideUpTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

export function ToastHost() {
  const [current, setCurrent] = useState<ToastPayload | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = toast.subscribe((payload) => {
      setCurrent(payload);
      setOpen(true);
    });
    return unsubscribe;
  }, []);

  const handleClose = (_?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  return (
    <Snackbar
      key={current?.id}
      open={open}
      autoHideDuration={3200}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      slots={{ transition: SlideUpTransition }}
      sx={{ mb: 1, mr: 1 }}
    >
      <Alert
        onClose={handleClose}
        severity={current?.severity ?? 'info'}
        variant="filled"
        elevation={8}
        sx={{
          minWidth: 280,
          maxWidth: 420,
          borderRadius: 1.5,
          fontWeight: 600,
          alignItems: 'center',
          boxShadow: (theme) => theme.vars.customShadows.z20,
        }}
      >
        {current?.message}
      </Alert>
    </Snackbar>
  );
}

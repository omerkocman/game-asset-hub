export type ToastSeverity = 'success' | 'info' | 'warning' | 'error';

export type ToastPayload = {
  id: number;
  message: string;
  severity: ToastSeverity;
};

const TOAST_EVENT = 'forgepixel:toast';

function dispatch(severity: ToastSeverity, message: string) {
  if (typeof window === 'undefined') return;
  const detail: ToastPayload = {
    id: Date.now() + Math.random(),
    message,
    severity,
  };
  window.dispatchEvent(new CustomEvent<ToastPayload>(TOAST_EVENT, { detail }));
}

export const toast = {
  success: (message: string) => dispatch('success', message),
  info: (message: string) => dispatch('info', message),
  warning: (message: string) => dispatch('warning', message),
  error: (message: string) => dispatch('error', message),
  subscribe(listener: (payload: ToastPayload) => void): () => void {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<ToastPayload>;
      if (customEvent.detail) {
        listener(customEvent.detail);
      }
    };
    window.addEventListener(TOAST_EVENT, handler);
    return () => window.removeEventListener(TOAST_EVENT, handler);
  },
};

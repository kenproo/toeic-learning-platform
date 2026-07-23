import {useEffect} from 'react';
import {toast} from 'sonner';

function exceptionMessage(reason: unknown) {
  if (reason instanceof Error) return reason.message || 'Ứng dụng gặp lỗi ngoài dự kiến.';
  if (typeof reason === 'string' && reason.trim()) return reason;
  if (reason && typeof reason === 'object') {
    const candidate = reason as {message?: unknown; response?: {data?: {message?: unknown}}};
    const message = candidate.response?.data?.message ?? candidate.message;
    if (typeof message === 'string' && message.trim()) return message;
  }
  return 'Ứng dụng gặp lỗi ngoài dự kiến.';
}

export function GlobalExceptionHandler() {
  useEffect(() => {
    let lastMessage = '';
    let lastShownAt = 0;

    const notify = (reason: unknown) => {
      const message = exceptionMessage(reason);
      const now = Date.now();
      if (message === lastMessage && now - lastShownAt < 2500) return;
      lastMessage = message;
      lastShownAt = now;
      toast.error('Có lỗi xảy ra', {description: message});
      console.error('[TOEIC Master] Unhandled exception', reason);
    };

    const handleError = (event: ErrorEvent) => notify(event.error ?? event.message);
    const handleRejection = (event: PromiseRejectionEvent) => notify(event.reason);
    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleRejection);
    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);
  return null;
}

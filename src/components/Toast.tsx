import { useEffect } from 'react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

const styles: Record<ToastType, string> = {
  success: 'bg-emerald-600',
  error: 'bg-red-600',
  info: 'bg-blue-600'
};

function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 3000);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed right-4 top-20 z-[100] flex max-w-sm items-center gap-3 rounded-xl px-5 py-4 text-white shadow-xl ${styles[type]}`}
    >
      <p className="flex-1 text-sm font-medium">{message}</p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng thông báo"
        className="rounded px-2 py-1 hover:bg-white/20"
      >
        ×
      </button>
    </div>
  );
}

export default Toast;

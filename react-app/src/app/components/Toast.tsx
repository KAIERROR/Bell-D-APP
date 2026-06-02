import { useEffect } from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  isOpen: boolean;
  message: string;
  subtitle?: string;
  onClose: () => void;
  duration?: number;
}

/**
 * TOAST COMPONENT
 *
 * 簡潔的成功提示 toast
 * 用於「已加入桌面」等即時回饋
 */
export function Toast({ isOpen, message, subtitle, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top duration-200">
      <div className="bg-[#111111] text-white rounded-xl px-4 py-3 shadow-lg flex items-start gap-3 min-w-[280px] max-w-[340px]">
        <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center flex-shrink-0">
          <Check className="w-3.5 h-3.5 stroke-[#111111]" strokeWidth={3} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">{message}</p>
          {subtitle && <p className="text-xs text-[#A1A1AA] mt-0.5">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

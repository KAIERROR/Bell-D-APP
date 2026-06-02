import { X } from 'lucide-react';

interface LogoutModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

/**
 * LOGOUT CONFIRMATION MODAL
 *
 * 登出確認彈窗
 *
 * 位置：
 * Profile 頁面最底部或低視覺權重區域點擊後顯示
 */
export function LogoutModal({ onClose, onConfirm }: LogoutModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <div className="bg-white rounded-t-2xl w-full max-w-md p-6 pb-safe animate-slide-up">
        <div className="flex items-start justify-between mb-4">
          <h2 className="font-medium text-[#111111]">確定要登出嗎？</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center flex-shrink-0"
          >
            <X className="w-4 h-4 stroke-[#111111]" />
          </button>
        </div>
        <p className="text-sm text-[#A1A1AA] mb-6">
          登出後，你需要重新登入才能使用 BELL AI。
        </p>
        <div className="space-y-3">
          <button
            onClick={onConfirm}
            className="w-full bg-[#111111] text-white rounded-xl px-4 py-3 font-medium hover:bg-[#333333] transition-colors"
          >
            登出
          </button>
          <button
            onClick={onClose}
            className="w-full bg-white border border-[#E6E6DD] text-[#111111] rounded-xl px-4 py-3 font-medium hover:border-[#111111] transition-colors"
          >
            取消
          </button>
        </div>
      </div>
    </div>
  );
}

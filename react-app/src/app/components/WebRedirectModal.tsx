import { ExternalLink, X } from 'lucide-react';
import logo from '../../imports/__logo.png';

interface WebRedirectModalProps {
  action: string;
  onClose: () => void;
  onConfirm: () => void;
}

const actionContent: Record<string, { title: string; description: string; button: string }> = {
  upload: {
    title: '前往 Web 版完成上架',
    description: '產品上架需要在 Web 版完成，你將在 Web 端上傳檔案、填寫產品資訊並提交審核。',
    button: '前往 Web 版上架',
  },
  'become-developer': {
    title: '前往 Web 版註冊開發者帳號',
    description: '升級為開發者帳號需要在 Web 版完成註冊流程，完成後即可在 App 端管理你的產品。',
    button: '前往 Web 版註冊',
  },
  'edit-product': {
    title: '前往 Web 版編輯產品',
    description: '產品資訊編輯需要在 Web 版完成，以確保你能完整設定所有產品細節。',
    button: '前往 Web 版',
  },
  dashboard: {
    title: '前往 Web Dashboard',
    description: '完整的數據分析、漏斗分析與技術細節需要在 Web Dashboard 查看。',
    button: '前往 Web Dashboard',
  },
  analytics: {
    title: '前往 Web 版完整分析',
    description: '進階數據分析與詳細報表需要在 Web 版查看，以獲得最佳瀏覽體驗。',
    button: '前往 Web 版',
  },
};

export function WebRedirectModal({ action, onClose, onConfirm }: WebRedirectModalProps) {
  const content = actionContent[action] || actionContent.dashboard;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50" data-web-redirect-modal>
      <div className="bg-white rounded-t-2xl w-full max-w-md p-6 pb-safe animate-slide-up">
        <div className="flex items-center justify-center mb-4">
          <img src={logo} alt="BELL AI" className="w-8 h-8" />
        </div>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h2 className="font-medium text-[#111111]">{content.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center flex-shrink-0"
          >
            <X className="w-4 h-4 stroke-[#111111]" />
          </button>
        </div>
        <p className="text-sm text-[#A1A1AA] mb-6">{content.description}</p>
        <div className="space-y-3">
          <button
            onClick={onConfirm}
            className="w-full bg-[#111111] text-white rounded-xl px-4 py-3 font-medium flex items-center justify-center gap-2 hover:bg-[#333333] transition-colors"
          >
            {content.button}
            <ExternalLink className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="w-full bg-white border border-[#E6E6DD] text-[#111111] rounded-xl px-4 py-3 font-medium hover:border-[#111111] transition-colors"
          >
            稍後再說
          </button>
        </div>
      </div>
    </div>
  );
}

import { ArrowLeft, Copy, ExternalLink } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

interface DeveloperLogDetailProps {
  onBack: () => void;
  onCopyPrompt?: () => void;
  onGoToWeb?: () => void;
}

/**
 * DEVELOPER LOG DETAIL
 *
 * 開發日誌詳情頁
 *
 * 顯示：
 * - 事件標題、產品、時間、類型、狀態
 * - 問題摘要 / 成長摘要
 * - BELL AI 建議
 * - 相關操作按鈕
 *
 * 注意：
 * - 修正本身仍然在 Web 或開發工具完成
 * - App 只顯示狀態、摘要、建議與提示
 */
export function DeveloperLogDetail({
  onBack,
  onCopyPrompt,
  onGoToWeb,
}: DeveloperLogDetailProps) {
  // Mock data
  const logDetail = {
    title: '資料權限設定有風險',
    product: 'AI簡報助手',
    date: '2024-05-12',
    type: 'security',
    status: 'pending',
    summary:
      '部分資料讀取規則可能讓未授權使用者取得內容。我們偵測到你的資料庫讀取權限設定可能不夠嚴謹。',
    bellAISuggestion:
      '請檢查資料庫讀取權限，並限制只有登入使用者可以讀取自己的資料。建議使用 Row Level Security (RLS) 來保護使用者資料。',
    aiPrompt: `請幫我檢查以下資料庫權限設定是否安全：

[你的資料庫 schema]

請確保：
1. 只有登入使用者可以讀取自己的資料
2. 使用 Row Level Security (RLS)
3. 沒有公開的 read 權限

請提供具體的修正建議。`,
    completed: [],
  };

  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-24">
        {/* Event Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-3">
            <h1 className="text-xl font-medium text-[#111111] flex-1">
              {logDetail.title}
            </h1>
            <StatusBadge variant="offline" label="需要修正" />
          </div>
          <div className="space-y-1 text-sm text-[#A1A1AA]">
            <p>產品：{logDetail.product}</p>
            <p>發生時間：{logDetail.date}</p>
            <p>類型：Security</p>
          </div>
        </div>

        {/* Summary */}
        <div className="mb-6">
          <h2 className="font-medium text-[#111111] mb-3">問題摘要</h2>
          <div className="bg-white rounded-xl border border-[#E6E6DD] p-4">
            <p className="text-sm text-[#111111]">{logDetail.summary}</p>
          </div>
        </div>

        {/* BELL AI Suggestion */}
        <div className="mb-6">
          <h2 className="font-medium text-[#111111] mb-3">BELL AI 建議</h2>
          <div className="bg-[#F4F4EE] rounded-xl p-4">
            <p className="text-sm text-[#111111]">{logDetail.bellAISuggestion}</p>
          </div>
        </div>

        {/* AI Prompt */}
        <div className="mb-6">
          <h2 className="font-medium text-[#111111] mb-3">開發 AI Prompt</h2>
          <div className="bg-white rounded-xl border border-[#E6E6DD] p-4">
            <p className="text-xs text-[#111111] whitespace-pre-wrap font-mono">
              {logDetail.aiPrompt}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={onCopyPrompt}
            className="w-full bg-white border border-[#E6E6DD] text-[#111111] rounded-xl px-4 py-3 font-medium hover:border-[#111111] transition-colors flex items-center justify-center gap-2"
          >
            <Copy className="w-4 h-4" />
            複製給開發 AI 的 Prompt
          </button>
          <button
            onClick={onGoToWeb}
            className="w-full bg-[#111111] text-white rounded-xl px-4 py-3 font-medium hover:bg-[#333333] transition-colors flex items-center justify-center gap-2"
          >
            前往 Web 版修正
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

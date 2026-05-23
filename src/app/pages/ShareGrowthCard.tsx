import { ArrowLeft, Share2 } from 'lucide-react';
import logo from '../../imports/__logo.png';

interface ShareGrowthCardProps {
  onBack: () => void;
  onShare: () => void;
}

/**
 * SHARE GROWTH CARD
 *
 * 產生成長卡畫面
 *
 * 用途：
 * 開發者可以把自己的開發紀錄分享到 IG / Threads / LinkedIn
 *
 * 視覺：
 * - 極簡
 * - 黑白灰
 * - 適合社群分享
 * - 不要塞太多數字
 */
export function ShareGrowthCard({ onBack, onShare }: ShareGrowthCardProps) {
  // Mock data
  const weekSummary = {
    developerName: 'Sarah Chen',
    fixes: 8,
    reviews: 2,
    updates: 1,
    skillGrowth: {
      security: 12,
      product: 8,
    },
  };

  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        {/* Growth Card - This is what gets shared */}
        <div className="w-full max-w-sm bg-white rounded-2xl border border-[#E6E6DD] p-8 shadow-lg">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <img src={logo} alt="BELL AI" className="w-6 h-6" />
            <span className="text-sm font-medium text-[#111111]">BELL AI</span>
          </div>

          {/* Developer Name */}
          <h2 className="text-xl font-medium text-[#111111] mb-2">
            {weekSummary.developerName}
          </h2>
          <p className="text-sm text-[#A1A1AA] mb-8">本週開發摘要</p>

          {/* Summary Stats */}
          <div className="space-y-3 mb-8">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#A1A1AA]">修正問題</span>
              <span className="text-sm font-medium text-[#111111]">
                {weekSummary.fixes} 個
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#A1A1AA]">完成審核</span>
              <span className="text-sm font-medium text-[#111111]">
                {weekSummary.reviews} 次
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#A1A1AA]">更新版本</span>
              <span className="text-sm font-medium text-[#111111]">
                {weekSummary.updates} 個
              </span>
            </div>
          </div>

          {/* Skill Growth */}
          <div className="border-t border-[#E6E6DD] pt-6">
            <h3 className="text-sm font-medium text-[#111111] mb-3">技能成長</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#A1A1AA]">安全意識</span>
                <span className="text-sm font-medium text-green-600">
                  +{weekSummary.skillGrowth.security}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#A1A1AA]">產品邏輯</span>
                <span className="text-sm font-medium text-green-600">
                  +{weekSummary.skillGrowth.product}%
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-[#E6E6DD] text-center">
            <p className="text-xs text-[#A1A1AA]">Created with BELL AI</p>
          </div>
        </div>
      </div>

      {/* Share Button */}
      <div className="px-6 pb-8">
        <button
          onClick={onShare}
          className="w-full bg-[#111111] text-white rounded-xl px-4 py-3 font-medium hover:bg-[#333333] transition-colors flex items-center justify-center gap-2"
        >
          <Share2 className="w-4 h-4" />
          分享到社群
        </button>
      </div>
    </div>
  );
}

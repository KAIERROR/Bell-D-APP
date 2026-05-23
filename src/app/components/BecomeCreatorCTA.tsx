import { ArrowRight } from 'lucide-react';

interface BecomeCreatorCTAProps {
  onClick: () => void;
  variant?: 'default' | 'compact';
}

export function BecomeCreatorCTA({ onClick, variant = 'default' }: BecomeCreatorCTAProps) {
  if (variant === 'compact') {
    return (
      <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_30px_rgba(17,17,17,0.04)]">
        <div className="mb-2 inline-flex items-center rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
          Builder Upgrade
        </div>
        <h3 className="mb-1 text-sm font-medium text-[#111111]">把靈感變成你自己的 AI 產品</h3>
        <p className="mb-4 text-xs leading-5 text-[#666666]">
          發布工具、累積成長訊號、讓更多人看見你的作品。
        </p>
        <button
          onClick={onClick}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#EA580C]"
        >
          成為創作者
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6 shadow-[0_12px_36px_rgba(17,17,17,0.05)]">
      <div className="mb-3 inline-flex items-center rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-medium text-[#C2410C]">
        Creator Journey
      </div>
      <h3 className="mb-2 text-base font-medium text-[#111111]">你也可以開始打造自己的 AI 工具</h3>
      <p className="mb-5 text-sm leading-6 text-[#666666]">
        從想法到產品，BELL AI 讓非工程背景的創作者也能開始建立作品、累積成長、被更多人發現。
      </p>
      <button
        onClick={onClick}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#EA580C]"
      >
        成為創作者
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

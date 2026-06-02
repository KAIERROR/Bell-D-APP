import { ChevronRight, User as UserIcon } from 'lucide-react';
import { BecomeCreatorCTA } from '../components/BecomeCreatorCTA';
import { StatusBadge } from '../components/StatusBadge';
import logo from '../../imports/__logo.png';

interface ProfileProps {
  userRole: 'normal' | 'developer';
  onBecomeDeveloper: () => void;
  onNavigateToDashboard?: () => void;
  onNavigateToMyTools?: () => void;
  onNavigateToFollowingCreators?: () => void;
  onLogout?: () => void;
}

export function Profile({
  userRole,
  onBecomeDeveloper,
  onNavigateToDashboard,
  onNavigateToMyTools,
  onNavigateToFollowingCreators,
  onLogout,
}: ProfileProps) {
  const user = {
    displayName: 'BELL 使用者',
    bio:
      userRole === 'developer'
        ? '正在打造自己的 AI 工具，持續累積作品與成長動能。'
        : '探索 AI 工具、追蹤創作者，也準備開始打造自己的第一個作品。',
  };

  const developerSummary = {
    publishedApps: 3,
    followers: '1.3K',
    weeklyGrowth: '+18%',
    reviewStatus: '1 個待審核',
  };

  const baseMenuItems = [
    { label: '個人帳戶', onClick: undefined },
    { label: '已追蹤的創作者', onClick: onNavigateToFollowingCreators },
    { label: '我的工具', onClick: onNavigateToMyTools },
    { label: '下載紀錄', onClick: undefined },
    { label: '付費軟體', onClick: undefined },
    { label: '收藏', onClick: undefined },
    { label: '付費方案', onClick: undefined },
    { label: '設定', onClick: undefined },
  ];

  const developerMenuItems =
    userRole === 'developer'
      ? [{ label: '創作者後台', onClick: undefined, permission: 'developer-only' }]
      : [];

  const allMenuItems = [
    ...baseMenuItems.map((item) => ({ ...item, permission: 'all' })),
    ...developerMenuItems,
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-[#F7F7F5] pb-20">
      <div className="px-6 pb-6 pt-12" data-permission="all">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFEFEA]">
            <UserIcon className="h-8 w-8 stroke-[#111111]" />
          </div>
          <div className="flex-1">
            <h2 className="font-medium text-[#111111]">{user.displayName}</h2>
            <p className="mt-1 text-sm leading-6 text-[#666666]">{user.bio}</p>
            <div className="mt-3">
              {userRole === 'developer' ? (
                <StatusBadge variant="developer" label="BELL 創作者" />
              ) : (
                <StatusBadge variant="offline" label="AI 探索者" />
              )}
            </div>
          </div>
        </div>
      </div>

      {userRole === 'developer' && (
        <div className="mb-6 px-6" data-permission="developer-only">
          <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
            <h3 className="mb-3 text-sm font-medium text-[#111111]">創作者摘要</h3>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="mb-1 text-xs text-[#666666]">已上架產品</p>
                <p className="text-lg font-medium text-[#111111]">{developerSummary.publishedApps}</p>
              </div>
              <div>
                <p className="mb-1 text-xs text-[#666666]">粉絲</p>
                <p className="text-lg font-medium text-[#111111]">{developerSummary.followers}</p>
              </div>
              <div>
                <p className="mb-1 text-xs text-[#666666]">本週成長</p>
                <p className="text-lg font-medium text-[#F97316]">{developerSummary.weeklyGrowth}</p>
              </div>
              <div>
                <p className="mb-1 text-xs text-[#666666]">審核狀態</p>
                <p className="pt-1 text-xs font-medium text-[#111111]">{developerSummary.reviewStatus}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {userRole === 'developer' && onNavigateToDashboard && (
        <div className="mb-6 px-6" data-permission="developer-only">
          <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
            <div className="mb-2 inline-flex rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
              Growth Pulse
            </div>
            <h3 className="mb-2 font-medium text-[#111111]">查看你的創作者動能</h3>
            <p className="mb-3 text-sm leading-6 text-[#666666]">用最精簡的方式看見成長、互動與最近更新節奏。</p>
            <div className="mb-4 rounded-xl bg-[#F7F7F5] p-3">
              <p className="mb-2 text-xs text-[#666666]">最新訊號</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-[#F97316]">曝光 +18%</span>
                <span className="text-[#111111]">收藏 +9%</span>
                <span className="text-[#666666]">更新 2 次</span>
              </div>
            </div>
            <button
              onClick={onNavigateToDashboard}
              className="w-full rounded-xl bg-[#111111] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#222222]"
            >
              前往創作者面板
            </button>
          </div>
        </div>
      )}

      {userRole === 'normal' && (
        <div className="mb-6 px-6" data-permission="normal-user-only">
          <BecomeCreatorCTA onClick={onBecomeDeveloper} />
        </div>
      )}

      <div className="mb-6 px-6">
        <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          {allMenuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F7F7F5] ${
                index !== allMenuItems.length - 1 ? 'border-b border-[#E5E5E0]' : ''
              }`}
              data-permission={item.permission}
            >
              <span className="text-[#111111]">{item.label}</span>
              <ChevronRight className="h-5 w-5 stroke-[#666666]" />
            </button>
          ))}
        </div>
      </div>

      {onLogout && (
        <div className="mb-6 px-6">
          <button
            onClick={onLogout}
            className="w-full py-2 text-sm text-[#666666] transition-colors hover:text-[#111111]"
          >
            登出
          </button>
        </div>
      )}

      <div className="flex flex-col items-center gap-2 px-6 pb-8">
        <img src={logo} alt="BELL AI" className="h-6 w-6 opacity-40" />
        <p className="text-xs text-[#666666]">BELL AI</p>
      </div>
    </div>
  );
}

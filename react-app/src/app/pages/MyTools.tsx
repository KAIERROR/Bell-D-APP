import { ArrowLeft, Sparkles } from 'lucide-react';

interface MyToolsProps {
  onBack: () => void;
  onViewApp: (appId: string) => void;
  onOpenApp: (appId: string) => void;
  onExplore: () => void;
}

/**
 * MY TOOLS / WORKSPACE PAGE
 *
 * 顯示使用者已加入桌面的 Mini Apps
 *
 * 包含：
 * - 已加入桌面的工具
 * - 最近開啟
 * - Empty State
 *
 * 從 Profile 進入
 */
export function MyTools({ onBack, onViewApp, onOpenApp, onExplore }: MyToolsProps) {
  // Mock data
  const addedApps = [
    {
      id: '1',
      name: 'AI簡報助手',
      description: '快速產生專業簡報草稿',
      category: 'Productivity',
    },
    {
      id: '2',
      name: '英文練習工具',
      description: '透過對話練習英文',
      category: 'Education',
    },
    {
      id: '3',
      name: '圖片生成器',
      description: '文字轉圖片創作工具',
      category: 'Content',
    },
  ];

  const recentlyOpened = [
    {
      id: '1',
      name: 'AI簡報助手',
      description: '快速產生專業簡報草稿',
      lastOpened: '2 小時前',
    },
    {
      id: '3',
      name: '圖片生成器',
      description: '文字轉圖片創作工具',
      lastOpened: '昨天',
    },
  ];

  const isEmpty = addedApps.length === 0;

  if (isEmpty) {
    return (
      <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-12 pb-6">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
            </button>
            <h1 className="font-medium text-[#111111]">我的工具</h1>
            <div className="w-8" />
          </div>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#F4F4EE] flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 stroke-[#111111]" />
          </div>
          <h2 className="font-medium text-[#111111] mb-2">你的工具桌面還是空的</h2>
          <p className="text-sm text-[#6B6B6B] mb-6 max-w-[280px]">
            去探索一些 AI 工具，加入後就能在這裡快速開啟。
          </p>
          <button
            onClick={onExplore}
            className="bg-[#111111] text-white rounded-xl px-6 py-3 font-medium hover:bg-[#333333] transition-colors"
          >
            探索 Mini Apps
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
          </button>
          <h1 className="font-medium text-[#111111]">我的工具</h1>
          <div className="w-8" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-20">
        {/* Recently Opened */}
        {recentlyOpened.length > 0 && (
          <div className="mb-8">
            <h2 className="font-medium text-[#111111] mb-4">最近開啟</h2>
            <div className="space-y-3">
              {recentlyOpened.map((app) => (
                <div
                  key={app.id}
                  className="bg-white rounded-xl border border-[#E6E6DD] p-4 hover:border-[#111111] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#F4F4EE] flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">{app.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-[#111111] truncate">{app.name}</h3>
                      <p className="text-sm text-[#6B6B6B] truncate">{app.description}</p>
                      <p className="text-xs text-[#A1A1AA] mt-1">{app.lastOpened}</p>
                    </div>
                    <button
                      onClick={() => onOpenApp(app.id)}
                      className="px-3 py-1.5 bg-[#111111] text-white rounded-lg text-xs font-medium hover:bg-[#333333] transition-colors flex-shrink-0"
                    >
                      開啟
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Added Apps */}
        <div className="mb-8">
          <h2 className="font-medium text-[#111111] mb-4">已加入桌面</h2>
          <div className="grid grid-cols-2 gap-3">
            {addedApps.map((app) => (
              <div
                key={app.id}
                onClick={() => onViewApp(app.id)}
                className="bg-white rounded-xl border border-[#E6E6DD] p-4 hover:border-[#111111] transition-colors cursor-pointer"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-xl bg-[#F4F4EE] flex items-center justify-center mb-3">
                    <span className="text-xl">{app.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-sm font-medium text-[#111111] line-clamp-1 mb-1">
                    {app.name}
                  </h3>
                  <p className="text-xs text-[#6B6B6B] line-clamp-2 mb-3">{app.description}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenApp(app.id);
                    }}
                    className="w-full px-3 py-1.5 bg-[#111111] text-white rounded-lg text-xs font-medium hover:bg-[#333333] transition-colors"
                  >
                    開啟
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explore More */}
        <div className="text-center">
          <button
            onClick={onExplore}
            className="text-sm text-[#111111] font-medium hover:underline"
          >
            探索更多工具 →
          </button>
        </div>
      </div>
    </div>
  );
}

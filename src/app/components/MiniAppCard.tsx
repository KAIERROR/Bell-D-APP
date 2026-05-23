import { Star, Heart, ArrowRight } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface MiniAppCardProps {
  variant?: 'compact' | 'featured' | 'studio';
  name: string;
  description: string;
  developer?: string;
  category: string;
  rating?: number;
  usage?: string;
  status?: 'published' | 'pending' | 'needs-fix' | 'offline';
  todayViews?: number;
  todayDownloads?: number;
  reviewsCount?: number;
  isFavorited?: boolean;
  isAdded?: boolean;
  onView?: () => void;
  onFavorite?: () => void;
  onManage?: () => void;
  onAddToDesktop?: () => void;
}

/**
 * MINI APP CARD
 *
 * 用於顯示 Mini App 的共用卡片元件
 *
 * 三種變體：
 * 1. compact - 精簡版（Search, 列表, 收藏, 下載紀錄）
 * 2. featured - 精選版（Home 推薦, 橫向滑動 carousel）
 * 3. studio - Studio 開發者版（我的產品）
 */
export function MiniAppCard({
  variant = 'compact',
  name,
  description,
  developer,
  category,
  rating,
  usage,
  status,
  todayViews,
  todayDownloads,
  reviewsCount,
  isFavorited = false,
  isAdded = false,
  onView,
  onFavorite,
  onManage,
  onAddToDesktop,
}: MiniAppCardProps) {
  // Studio 開發者版
  if (variant === 'studio') {
    return (
      <div className="bg-white rounded-xl border border-[#E6E6DD] p-4 hover:border-[#111111] transition-colors">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-12 h-12 rounded-lg bg-[#F4F4EE] flex items-center justify-center flex-shrink-0">
            <span className="text-xl">{name.charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-[#111111] truncate">{name}</h3>
            <StatusBadge
              variant={status === 'published' ? 'published' : status === 'pending' ? 'pending' : status === 'needs-fix' ? 'review' : 'offline'}
              label={status === 'published' ? '已上架' : status === 'pending' ? '審核中' : status === 'needs-fix' ? '需修改' : '已下架'}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-3">
          <div>
            <div className="text-sm font-medium text-[#111111]">{todayViews || 0}</div>
            <div className="text-xs text-[#A1A1AA]">今日曝光</div>
          </div>
          <div>
            <div className="text-sm font-medium text-[#111111]">{todayDownloads || 0}</div>
            <div className="text-xs text-[#A1A1AA]">今日使用</div>
          </div>
          <div>
            <div className="text-sm font-medium text-[#111111]">{reviewsCount || 0}</div>
            <div className="text-xs text-[#A1A1AA]">評價</div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onView}
            className="flex-1 text-xs text-[#111111] border border-[#E6E6DD] rounded-lg px-3 py-2 hover:border-[#111111] transition-colors"
          >
            查看詳情
          </button>
          <button
            onClick={onManage}
            className="flex-1 text-xs text-white bg-[#111111] rounded-lg px-3 py-2 hover:bg-[#333333] transition-colors"
          >
            購買廣告
          </button>
        </div>
      </div>
    );
  }

  // Featured 精選版 - 用於 Home 推薦
  if (variant === 'featured') {
    return (
      <div
        onClick={onView}
        className="bg-white rounded-xl border border-[#E6E6DD] p-4 w-[240px] flex-shrink-0 hover:border-[#111111] transition-colors cursor-pointer"
      >
        <div className="flex items-start gap-3 mb-3">
          <div className="w-14 h-14 rounded-xl bg-[#F4F4EE] flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">{name.charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-[#111111] line-clamp-1">{name}</h3>
            <p className="text-xs text-[#A1A1AA] line-clamp-2 mt-1">{description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F4F4EE] text-xs text-[#111111]">
            {category}
          </span>
          {rating && (
            <div className="flex items-center gap-1 text-xs text-[#111111]">
              <Star className="w-3 h-3 fill-[#111111]" />
              {rating}
            </div>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToDesktop?.();
          }}
          className={`w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            isAdded
              ? 'bg-[#F4F4EE] text-[#111111] hover:bg-[#E6E6DD]'
              : 'bg-[#111111] text-white hover:bg-[#333333]'
          }`}
        >
          {isAdded ? '開啟' : '加入桌面'}
        </button>
      </div>
    );
  }

  // Compact 精簡版 - 預設，用於列表、搜尋結果
  return (
    <div
      onClick={onView}
      className="bg-white rounded-xl border border-[#E6E6DD] p-4 hover:border-[#111111] transition-colors cursor-pointer"
    >
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#F4F4EE] flex items-center justify-center flex-shrink-0">
          <span className="text-xl">{name.charAt(0)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-[#111111] truncate">{name}</h3>
          <p className="text-sm text-[#A1A1AA] line-clamp-1 mt-0.5">{description}</p>
          {developer && (
            <p className="text-xs text-[#A1A1AA] mt-1">by {developer}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F4F4EE] text-xs text-[#111111]">
              {category}
            </span>
            {rating && (
              <div className="flex items-center gap-1 text-xs text-[#111111]">
                <Star className="w-3 h-3 fill-[#111111]" />
                {rating}
              </div>
            )}
            {usage && (
              <span className="text-xs text-[#A1A1AA]">{usage}</span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToDesktop?.();
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              isAdded
                ? 'bg-[#F4F4EE] text-[#111111] hover:bg-[#E6E6DD]'
                : 'bg-[#111111] text-white hover:bg-[#333333]'
            }`}
          >
            {isAdded ? '開啟' : '加入桌面'}
          </button>
        </div>
      </div>
    </div>
  );
}

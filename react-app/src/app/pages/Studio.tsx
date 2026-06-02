import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock3, Megaphone, Plus, Star, X } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { StatusBadge } from '../components/StatusBadge';

interface StudioProps {
  onWebRedirect: (action: string) => void;
  onNavigateToAds: () => void;
  onNavigateToGrowth: () => void;
}

type ProductItem = {
  id: string;
  name: string;
  status: 'live' | 'review' | 'fix-needed';
  statusLabel: string;
  impressions: string;
  downloads: string;
  featuredDefault?: boolean;
};

const studioProducts: ProductItem[] = [
  {
    id: 'ai-presentation-assistant',
    name: 'AI 簡報助手',
    status: 'live',
    statusLabel: '已上架',
    impressions: '1,240',
    downloads: '89',
    featuredDefault: true,
  },
  {
    id: 'english-speaking-coach',
    name: '英文口說教練',
    status: 'review',
    statusLabel: '審核中',
    impressions: '-',
    downloads: '-',
    featuredDefault: true,
  },
  {
    id: 'content-draft-generator',
    name: '內容草稿生成器',
    status: 'fix-needed',
    statusLabel: '需修正',
    impressions: '-',
    downloads: '-',
  },
];

export function Studio({ onWebRedirect, onNavigateToAds, onNavigateToGrowth }: StudioProps) {
  const [isReviewStatusOpen, setIsReviewStatusOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [featuredProductIds, setFeaturedProductIds] = useState<string[]>(
    studioProducts.filter((product) => product.featuredDefault).map((product) => product.id),
  );

  const featuredProducts = useMemo(
    () => studioProducts.filter((product) => featuredProductIds.includes(product.id)).slice(0, 3),
    [featuredProductIds],
  );

  const todos = [
    { icon: AlertCircle, text: '1 個產品需要補充上架資訊', color: 'text-[#C2410C]' },
    { icon: Clock3, text: '英文口說教練正在審核中，預計 12 小時內完成', color: 'text-[#666666]' },
    { icon: CheckCircle2, text: '本週已完成 1 次產品優化', color: 'text-[#2F5D3A]' },
  ];

  const activeAds = [{ product: 'AI 簡報助手', budget: 'NT$300 / day', status: '投放中', impressions: '2,400', clicks: '156' }];

  const reviewTimeline = [
    { title: '已送出審核', time: '今天 09:10', status: 'done' as const, note: '產品資料與封面已成功提交。' },
    { title: '內容檢查中', time: '今天 11:40', status: 'active' as const, note: '正在檢查說明、截圖與公開資訊。' },
    { title: '預計完成審核', time: '預計 12 小時內', status: 'upcoming' as const, note: '若資料完整，通常會在今天內完成。' },
  ];

  const pressableCardClass =
    'w-full text-left transition-[transform,box-shadow] duration-150 active:scale-[0.98] active:shadow-[0_6px_16px_rgba(17,17,17,0.08)] motion-reduce:transform-none';
  const pressableButtonClass =
    'transition-[transform,box-shadow] duration-150 active:scale-[0.98] active:shadow-[0_6px_16px_rgba(17,17,17,0.10)] motion-reduce:transform-none';

  const toggleFeaturedProduct = (productId: string) => {
    setFeaturedProductIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, productId];
    });
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto bg-[#F7F7F5] pb-20" data-permission="developer-only">
        <div className="px-6 pb-6 pt-12">
          <div className="mb-2 inline-flex items-center rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-medium text-[#C2410C]">
            Creator Workspace
          </div>
          <h1 className="font-medium text-[#111111]">Studio</h1>
          <p className="mt-1 text-sm text-[#666666]">管理產品、追蹤狀態、推進你的下一次成長。</p>
        </div>

        <div className="mb-8 px-6">
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setIsProductsOpen(true)} className={pressableCardClass}>
              <MetricCard title="我的產品" value="3" subtitle="點擊查看完整列表" />
            </button>
            <button onClick={() => setIsReviewStatusOpen(true)} className={pressableCardClass}>
              <MetricCard title="審核中" value="1" subtitle="點擊查看進度" />
            </button>
            <button onClick={() => onWebRedirect('fix-product')} className={pressableCardClass}>
              <MetricCard title="需修正" value="1" subtitle="前往 Web 修正" />
            </button>
            <button onClick={onNavigateToGrowth} className={pressableCardClass}>
              <MetricCard title="本週成長" value="+18%" change="持續上升" changeType="neutral" subtitle="進入創作者成長" />
            </button>
          </div>
        </div>

        <div className="mb-8 px-6" data-app-native="true">
          <h2 className="mb-4 font-medium text-[#111111]">待辦重點</h2>
          <div className="space-y-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
            {todos.map((todo) => {
              const Icon = todo.icon;
              return (
                <div key={todo.text} className="flex items-center gap-3">
                  <Icon className={`h-4 w-4 ${todo.color}`} />
                  <span className="text-sm text-[#111111]">{todo.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-8 px-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium text-[#111111]">我的產品</h2>
            <button onClick={() => setIsProductsOpen(true)} className="text-sm font-medium text-[#666666] transition-colors hover:text-[#111111]">
              管理列表
            </button>
          </div>
          <div className="space-y-3">
            {featuredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  if (product.status === 'review') {
                    setIsReviewStatusOpen(true);
                  } else if (product.status === 'fix-needed') {
                    onWebRedirect('fix-product');
                  }
                }}
                className={`${pressableCardClass} rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]`}
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFEFEA] text-base">{product.name.charAt(0)}</div>
                    <div>
                      <h3 className="font-medium text-[#111111]">{product.name}</h3>
                      <div className="mt-1">
                        <StatusBadge variant={product.status} label={product.statusLabel} />
                      </div>
                    </div>
                  </div>
                  <div className="rounded-full bg-[#EFEFEA] px-2 py-1 text-[11px] text-[#666666]">首頁顯示</div>
                </div>
                <div className="grid grid-cols-2 gap-3 border-t border-[#E5E5E0] pt-3">
                  <div>
                    <div className="text-xs text-[#666666]">累積曝光</div>
                    <div className="mt-0.5 text-base font-medium text-[#111111]">{product.impressions}</div>
                  </div>
                  <div>
                    <div className="text-xs text-[#666666]">累積下載</div>
                    <div className="mt-0.5 text-base font-medium text-[#F97316]">{product.downloads}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#666666]">Studio 主頁最多顯示 3 個產品，預設顯示 2 個。你可以在我的產品列表中自行選擇。</p>
        </div>

        {activeAds.length > 0 && (
          <div className="mb-8 px-6" data-app-native="true">
            <h2 className="mb-4 font-medium text-[#111111]">推廣中的產品</h2>
            <div className="space-y-3">
              {activeAds.map((ad) => (
                <div key={ad.product} className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <h3 className="font-medium text-[#111111]">{ad.product}</h3>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">{ad.status}</span>
                        <span className="text-xs text-[#666666]">{ad.budget}</span>
                      </div>
                    </div>
                    <Megaphone className="h-5 w-5 stroke-[#F97316]" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 border-t border-[#E5E5E0] pt-3">
                    <div>
                      <div className="text-xs text-[#666666]">今日曝光</div>
                      <div className="mt-0.5 text-base font-medium text-[#111111]">{ad.impressions}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#666666]">今日點擊</div>
                      <div className="mt-0.5 text-base font-medium text-[#F97316]">{ad.clicks}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="px-6">
          <h2 className="mb-4 font-medium text-[#111111]">快速操作</h2>
          <div className="space-y-3">
            <button
              onClick={() => onWebRedirect('upload')}
              className={`${pressableButtonClass} flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#EA580C]`}
              data-web-action="upload"
            >
              <Plus className="h-5 w-5" />
              上架新產品
            </button>

            <button
              onClick={() => setIsReviewStatusOpen(true)}
              className={`${pressableButtonClass} flex w-full items-center justify-center gap-2 rounded-2xl border border-[#E5E5E0] bg-white px-4 py-3 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]`}
              data-app-native="true"
            >
              <Clock3 className="h-5 w-5" />
              查看審核狀態
            </button>

            <button
              onClick={onNavigateToAds}
              className={`${pressableButtonClass} flex w-full items-center justify-center gap-2 rounded-2xl border border-[#FED7AA] bg-[#FFF4EC] px-4 py-3 text-sm font-medium text-[#C2410C] transition-colors hover:bg-[#FFE9D5]`}
              data-app-native="true"
            >
              <Megaphone className="h-5 w-5" />
              推廣我的產品
            </button>
          </div>
        </div>
      </div>

      {isProductsOpen && (
        <div className="fixed inset-0 z-20 bg-[rgba(17,17,17,0.14)]">
          <div className="absolute inset-0 flex flex-col bg-[#F7F7F5]">
            <div className="flex items-center justify-between px-6 pb-4 pt-12">
              <div>
                <h2 className="text-[22px] font-medium tracking-[-0.03em] text-[#111111]">我的產品</h2>
                <p className="mt-1 text-sm text-[#666666]">選擇要顯示在 Studio 主頁的產品，最多 3 個，預設 2 個。</p>
              </div>
              <button onClick={() => setIsProductsOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                <X className="h-4 w-4 stroke-[#111111]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-24">
              <div className="space-y-3">
                {studioProducts.map((product) => {
                  const isFeatured = featuredProductIds.includes(product.id);
                  const isDisabled = !isFeatured && featuredProductIds.length >= 3;

                  return (
                    <div
                      key={product.id}
                      className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
                    >
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFEFEA] text-base">{product.name.charAt(0)}</div>
                          <div>
                            <h3 className="font-medium text-[#111111]">{product.name}</h3>
                            <div className="mt-1">
                              <StatusBadge variant={product.status} label={product.statusLabel} />
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleFeaturedProduct(product.id)}
                          disabled={isDisabled}
                          className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                            isFeatured
                              ? 'bg-[#FFF4EC] text-[#C2410C]'
                              : isDisabled
                                ? 'bg-[#EFEFEA] text-[#A1A1AA]'
                                : 'bg-[#EFEFEA] text-[#111111]'
                          }`}
                        >
                          <Star className={`h-3.5 w-3.5 ${isFeatured ? 'fill-[#F97316] stroke-[#F97316]' : 'stroke-current'}`} />
                          {isFeatured ? '已顯示' : isDisabled ? '已滿 3 個' : '顯示到首頁'}
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3 border-t border-[#E5E5E0] pt-3">
                        <div>
                          <div className="text-xs text-[#666666]">累積曝光</div>
                          <div className="mt-0.5 text-base font-medium text-[#111111]">{product.impressions}</div>
                        </div>
                        <div>
                          <div className="text-xs text-[#666666]">累積下載</div>
                          <div className="mt-0.5 text-base font-medium text-[#F97316]">{product.downloads}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {isReviewStatusOpen && (
        <div className="fixed inset-0 z-20 bg-[rgba(17,17,17,0.14)]">
          <div className="absolute inset-0 flex flex-col bg-[#F7F7F5]">
            <div className="flex items-center justify-between px-6 pb-4 pt-12">
              <div>
                <h2 className="text-[22px] font-medium tracking-[-0.03em] text-[#111111]">審核狀態</h2>
                <p className="mt-1 text-sm text-[#666666]">用最簡單的時間線看目前進度。</p>
              </div>
              <button onClick={() => setIsReviewStatusOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                <X className="h-4 w-4 stroke-[#111111]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-24">
              <div className="mb-6 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
                <div className="mb-1 text-sm font-medium text-[#111111]">英文口說教練</div>
                <div className="text-sm text-[#666666]">目前狀態：審核中</div>
                <div className="mt-3 inline-flex rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
                  預計 12 小時內完成
                </div>
              </div>

              <div className="space-y-3">
                {reviewTimeline.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-2.5 w-2.5 rounded-full ${
                            item.status === 'done'
                              ? 'bg-[#111111]'
                              : item.status === 'active'
                                ? 'bg-[#F97316]'
                                : 'bg-[#D9D9D2]'
                          }`}
                        />
                        <div className="text-sm font-medium text-[#111111]">{item.title}</div>
                      </div>
                      <div className="text-xs text-[#666666]">{item.time}</div>
                    </div>
                    <p className="text-sm leading-6 text-[#666666]">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

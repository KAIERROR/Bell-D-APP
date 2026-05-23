import { useState } from 'react';
import { ArrowLeft, ExternalLink, Heart, MoreHorizontal, Share2, Star } from 'lucide-react';
import { DeveloperInfoCard } from '../components/DeveloperInfoCard';
import { StatusBadge } from '../components/StatusBadge';

interface MiniAppDetailProps {
  isOwner?: boolean;
  hasUsedApp?: boolean;
  hasReviewed?: boolean;
  isAdded?: boolean;
  onBack: () => void;
  onUse?: () => void;
  onAddToDesktop?: () => void;
  onFavorite?: () => void;
  onViewReviews?: () => void;
  onWriteReview?: () => void;
  onViewMyReview?: () => void;
  onShare?: () => void;
  onMore?: () => void;
  onViewStatus?: () => void;
  onViewDashboard?: () => void;
  onBuyAd?: () => void;
  onEditProduct?: () => void;
  onViewDeveloperProfile?: () => void;
}

export function MiniAppDetail({
  isOwner = false,
  hasUsedApp = false,
  hasReviewed = false,
  isAdded = false,
  onBack,
  onUse,
  onAddToDesktop,
  onFavorite,
  onViewReviews,
  onWriteReview,
  onViewMyReview,
  onShare,
  onMore,
  onViewStatus,
  onViewDashboard,
  onBuyAd,
  onEditProduct,
  onViewDeveloperProfile,
}: MiniAppDetailProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isAddedToDesktop, setIsAddedToDesktop] = useState(isAdded);

  const app = {
    name: 'AI 簡報助手',
    tagline: '把凌亂靈感整理成清楚提案與簡報架構。',
    description:
      '這是一款給創作者、自由工作者與非工程背景使用者的 AI 簡報工具。你可以快速整理重點、生成大綱、補強敘事節奏，從想法到可展示的簡報更順手。',
    developer: {
      name: 'Kai Studio',
      bio: '專注打造簡單、直覺、能被更多人真正用起來的 AI 工具。',
      publishedApps: 5,
    },
    category: '生產力',
    tags: ['簡報', '提案', 'AI 工作流'],
    rating: 4.8,
    reviewsCount: 23,
    usageCount: 12000,
    growth: '+18%',
  };

  const benefits = ['快速整理簡報架構', '降低提案前期準備時間', '適合非設計背景也能上手'];
  const suitableFor = ['創作者', '自由工作者', '行銷團隊', '產品提案'];
  const screenshots = ['首頁流程', '內容整理', '輸出畫面'];

  const productStatus = {
    status: '已上架',
    todayExposure: 1240,
    todayUsage: 86,
    rating: 4.8,
    reviewsCount: 23,
  };

  const recentReviews = [
    { user: 'Alex Chen', rating: 5, comment: '很適合快速整理想法，提案前真的省很多時間。', date: '2 天前' },
    { user: 'Sarah Lin', rating: 4, comment: '介面很乾淨，如果之後有更多模板會更好。', date: '1 週前' },
  ];

  const relatedApps = [
    { name: '英文口說教練', category: '學習', rating: 4.6, usageCount: 8500 },
    { name: '圖片生成器', category: '設計', rating: 4.9, usageCount: 15000 },
    { name: '工作流程助手', category: '生產力', rating: 4.7, usageCount: 10500 },
  ];

  return (
    <div className="fixed inset-0 flex flex-col bg-[#F7F7F5]">
      <div className="px-6 pb-4 pt-12">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
            <ArrowLeft className="h-4 w-4 stroke-[#111111]" />
          </button>
          <div className="flex items-center gap-3">
            <button onClick={onShare} className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
              <Share2 className="h-4 w-4 stroke-[#111111]" />
            </button>
            <button onClick={onMore} className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
              <MoreHorizontal className="h-4 w-4 stroke-[#111111]" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="mb-6 px-6">
          <div className="mb-4 flex items-start gap-4">
            <div className="flex h-[72px] w-[72px] items-center justify-center rounded-3xl bg-white text-3xl shadow-[0_12px_30px_rgba(17,17,17,0.06)]">
              {app.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
                  Trending This Week
                </span>
                <span className="rounded-full bg-[#EFEFEA] px-2.5 py-1 text-[11px] text-[#666666]">{app.category}</span>
              </div>
              <h1 className="text-lg font-medium text-[#111111]">{app.name}</h1>
              <p className="mt-1 text-sm leading-6 text-[#666666]">{app.tagline}</p>
              <button
                onClick={onViewDeveloperProfile}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs text-[#111111]"
              >
                <span>{app.developer.name}</span>
                <StatusBadge variant="developer" label="Verified Builder" />
              </button>
            </div>
          </div>

          {!isOwner && (
            <>
              <div className="mb-2 flex gap-3">
                <button
                  onClick={() => {
                    if (isAddedToDesktop) {
                      onUse?.();
                    } else {
                      setIsAddedToDesktop(true);
                      onAddToDesktop?.();
                    }
                  }}
                  className="flex-1 rounded-2xl bg-[#F97316] px-4 py-3 font-medium text-white transition-colors hover:bg-[#EA580C]"
                >
                  {isAddedToDesktop ? (hasUsedApp ? '立即使用' : '開啟工具') : '加入我的工具'}
                </button>
                <button
                  onClick={() => {
                    setIsFavorited(!isFavorited);
                    onFavorite?.();
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white transition-colors hover:bg-[#F3F3EF]"
                >
                  <Heart className={`h-5 w-5 ${isFavorited ? 'fill-[#F97316] stroke-[#F97316]' : 'stroke-[#111111]'}`} />
                </button>
              </div>

              {!isAddedToDesktop && (
                <p className="mb-4 text-center text-xs text-[#666666]">加入後可從首頁與我的工具快速開啟。</p>
              )}

              {isAddedToDesktop && (
                <div className="mb-4 flex items-center justify-center gap-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  <p className="text-xs text-[#111111]">已加入你的工具列</p>
                </div>
              )}
            </>
          )}

          {!isOwner && (
            <div className="grid grid-cols-4 rounded-2xl border border-[#E5E5E0] bg-white px-2 py-3 text-center shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
              <div>
                <div className="mb-0.5 flex items-center justify-center gap-1 text-sm font-medium text-[#111111]">
                  <Star className="h-4 w-4 fill-[#F59E0B] stroke-[#F59E0B]" />
                  {app.rating}
                </div>
                <div className="text-xs text-[#666666]">評分</div>
              </div>
              <div>
                <div className="mb-0.5 text-sm font-medium text-[#111111]">{app.reviewsCount}</div>
                <div className="text-xs text-[#666666]">評論</div>
              </div>
              <div>
                <div className="mb-0.5 text-sm font-medium text-[#111111]">{(app.usageCount / 1000).toFixed(1)}K</div>
                <div className="text-xs text-[#666666]">使用者</div>
              </div>
              <div>
                <div className="mb-0.5 text-sm font-medium text-[#F97316]">{app.growth}</div>
                <div className="text-xs text-[#666666]">本週成長</div>
              </div>
            </div>
          )}

          {isOwner && (
            <>
              <div className="mb-4 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-1 text-xs text-[#666666]">產品狀態</div>
                    <div className="text-sm font-medium text-[#111111]">{productStatus.status}</div>
                  </div>
                  <div>
                    <div className="mb-1 text-xs text-[#666666]">評價總覽</div>
                    <div className="text-sm font-medium text-[#111111]">
                      {productStatus.rating} / {productStatus.reviewsCount} 則
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 text-xs text-[#666666]">今日曝光</div>
                    <div className="text-sm font-medium text-[#111111]">{productStatus.todayExposure.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="mb-1 text-xs text-[#666666]">今日使用</div>
                    <div className="text-sm font-medium text-[#F97316]">{productStatus.todayUsage}</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
                <h3 className="mb-3 text-sm font-medium text-[#111111]">創作者操作</h3>
                <div className="space-y-2">
                  <button
                    onClick={onViewStatus}
                    className="w-full rounded-xl bg-[#F7F7F5] px-4 py-2.5 text-left text-sm text-[#111111] transition-colors hover:bg-[#F1F1ED]"
                  >
                    查看審核狀態
                  </button>
                  <button
                    onClick={onViewDashboard}
                    className="w-full rounded-xl bg-[#F7F7F5] px-4 py-2.5 text-left text-sm text-[#111111] transition-colors hover:bg-[#F1F1ED]"
                  >
                    查看數據面板
                  </button>
                  <button
                    onClick={onViewReviews}
                    className="w-full rounded-xl bg-[#F7F7F5] px-4 py-2.5 text-left text-sm text-[#111111] transition-colors hover:bg-[#F1F1ED]"
                  >
                    查看使用者評價
                  </button>
                  <button
                    onClick={onBuyAd}
                    className="w-full rounded-xl bg-[#F97316] px-4 py-2.5 text-left text-sm font-medium text-white transition-colors hover:bg-[#EA580C]"
                  >
                    推廣這個產品
                  </button>
                </div>
                <div className="mt-3 border-t border-[#E5E5E0] pt-3">
                  <button
                    onClick={onEditProduct}
                    className="flex w-full items-center justify-between rounded-xl bg-[#F7F7F5] px-4 py-2.5 text-left text-sm text-[#111111] transition-colors hover:bg-[#F1F1ED]"
                  >
                    <span>編輯產品內容</span>
                    <ExternalLink className="h-4 w-4 stroke-[#666666]" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="mb-6 px-6">
          <h2 className="mb-4 font-medium text-[#111111]">你可以用它做什麼</h2>
          <div className="space-y-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2 text-sm text-[#111111]">
                <div className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                {benefit}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6 px-6">
          <h2 className="mb-4 font-medium text-[#111111]">適合誰使用</h2>
          <div className="flex flex-wrap gap-2">
            {suitableFor.map((item) => (
              <span key={item} className="rounded-full border border-[#E5E5E0] bg-white px-3 py-1.5 text-sm text-[#111111]">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-6 px-6">
          <h2 className="mb-4 font-medium text-[#111111]">畫面預覽</h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {screenshots.map((shot) => (
              <div
                key={shot}
                className="flex h-40 w-40 flex-shrink-0 items-end rounded-3xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
              >
                <div className="rounded-full bg-[#FFF4EC] px-2.5 py-1 text-xs font-medium text-[#C2410C]">{shot}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6 px-6">
          <h2 className="mb-4 font-medium text-[#111111]">產品介紹</h2>
          <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
            <p className="text-sm leading-7 text-[#666666]">{app.description}</p>
          </div>
        </div>

        <div className="mb-6 px-6">
          <DeveloperInfoCard
            name={app.developer.name}
            bio={app.developer.bio}
            badge="verified"
            publishedApps={app.developer.publishedApps}
            onViewProfile={onViewDeveloperProfile}
          />
        </div>

        {!isOwner && (
          <div className="mb-6 px-6">
            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-medium text-[#111111]">使用者評價</h2>
                <button onClick={onViewReviews} className="text-sm font-medium text-[#C2410C]">
                  查看全部
                </button>
              </div>
              <div className="space-y-3">
                {recentReviews.map((review) => (
                  <div key={`${review.user}-${review.date}`} className="rounded-xl bg-[#F7F7F5] p-3">
                    <div className="mb-1 flex items-center justify-between">
                      <div className="text-sm font-medium text-[#111111]">{review.user}</div>
                      <div className="text-xs text-[#666666]">{review.date}</div>
                    </div>
                    <div className="mb-1 text-xs text-[#F59E0B]">{'★'.repeat(review.rating)}</div>
                    <p className="text-sm leading-6 text-[#666666]">{review.comment}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-3">
                {!hasReviewed ? (
                  <button
                    onClick={onWriteReview}
                    className="flex-1 rounded-xl border border-[#FED7AA] bg-[#FFF4EC] px-4 py-2.5 text-sm font-medium text-[#C2410C]"
                  >
                    寫下你的評價
                  </button>
                ) : (
                  <button
                    onClick={onViewMyReview}
                    className="flex-1 rounded-xl border border-[#E5E5E0] bg-white px-4 py-2.5 text-sm font-medium text-[#111111]"
                  >
                    查看我的評價
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="px-6">
          <h2 className="mb-4 font-medium text-[#111111]">你可能也會喜歡</h2>
          <div className="space-y-3">
            {relatedApps.map((related) => (
              <button
                key={related.name}
                className="flex w-full items-center justify-between rounded-2xl border border-[#E5E5E0] bg-white p-4 text-left shadow-[0_10px_28px_rgba(17,17,17,0.04)] transition-colors hover:border-[#F97316]"
              >
                <div>
                  <div className="text-sm font-medium text-[#111111]">{related.name}</div>
                  <div className="mt-1 text-xs text-[#666666]">
                    {related.category} ・ ★ {related.rating} ・ {(related.usageCount / 1000).toFixed(1)}K 使用者
                  </div>
                </div>
                <span className="rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
                  成長中
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

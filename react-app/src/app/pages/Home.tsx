import { useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Flame,
  Rocket,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { CTACard } from '../components/CTACard';
import logo from '../../imports/__logo.png';

interface HomeProps {
  userRole: 'normal' | 'developer';
  onNavigate: (page: string) => void;
  onBecomeDeveloper: () => void;
  onViewApp?: (appId: string) => void;
  onViewCreator?: (creatorId: string) => void;
  onViewMiniAppList?: (title: string) => void;
  onViewRankingList?: (category: string) => void;
  onOpenNotifications?: () => void;
  unreadNotificationsCount?: number;
}

const creatorSpotlight = {
  name: 'Kai Studio',
  role: '本週焦點創作者',
  statement: '簡單的 AI 產品，快速的成長節奏，乾淨的執行力。',
  followers: '12.8K',
  weeklyGrowth: '+28%',
  launched: '本週已推出 2 個新動作',
  featuredApp: 'AI 簡報助手',
};

const trendingBuilders = [
  {
    id: 'kai-studio',
    name: 'Kai Studio',
    handle: '@kaistudio',
    vibe: '為創作者打造簡單、直接、好理解的 AI 工具。',
    followers: '12.8K',
    growth: '+28%',
    socialProof: '本週有 1.8K 人加入關注',
    badge: '熱門',
    featuredApp: 'AI 簡報助手',
  },
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    handle: '@sarahbuilds',
    vibe: '把學習型產品做得更安靜、更好用，也更容易養成習慣。',
    followers: '9.4K',
    growth: '+21%',
    socialProof: '教育類分享度最高',
    badge: '最多分享',
    featuredApp: '英文練習工具',
  },
  {
    id: 'alex-kim',
    name: 'Alex Kim',
    handle: '@alexkim',
    vibe: '把視覺 AI 變成每天都會回來用的產品工作流。',
    followers: '11.1K',
    growth: '+18%',
    socialProof: '突破 10K 使用者',
    badge: '上升中',
    featuredApp: '圖片生成器',
  },
];

const creatorProducts = [
  {
    appId: 'ai-presentation-helper',
    creator: 'Kai Studio',
    verified: true,
    creatorMetric: '本週成長 +28%',
    name: 'AI 簡報助手',
    summary: '把零散筆記快速整理成清楚的大綱、講稿與簡報結構。',
    category: '生產力',
    traction: '評分 4.8',
    momentum: '2.4K 下載',
    signal: '創作者工具熱度上升中',
  },
  {
    appId: 'english-practice-tool',
    creator: 'Sarah Chen',
    verified: true,
    creatorMetric: '新增 1.2K 位追蹤者',
    name: '英文練習工具',
    summary: '用情境對話帶出自然口說節奏，適合每天練一點。',
    category: '教育',
    traction: '本週最受喜愛',
    momentum: '8K 活躍學習者',
    signal: '新對話模式上線',
  },
  {
    appId: 'image-generator',
    creator: 'Alex Kim',
    verified: true,
    creatorMetric: '突破 10K 使用者',
    name: '圖片生成器',
    summary: '適合創作者快速建立一致風格、可反覆使用的視覺流程。',
    category: '設計',
    traction: '視覺工具成長最快',
    momentum: '3.1K 收藏',
    signal: '被 620 位創作者分享',
  },
];

const rankingModes = [
  { id: 'fastest-growing', label: '成長最快' },
  { id: 'most-downloaded', label: '下載最多' },
  { id: 'content-tools', label: '內容創作' },
  { id: 'build-without-coding', label: '不用寫程式' },
  { id: 'trending-week', label: '本週熱門' },
];

const rankingBoards: Record<
  string,
  Array<{
    rank: string;
    appId: string;
    title: string;
    creator: string;
    metric: string;
    descriptor: string;
  }>
> = {
  'fastest-growing': [
    { rank: '01', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '+28%', descriptor: '本週追蹤成長' },
    { rank: '02', appId: 'image-generator', title: '圖片生成器', creator: 'Alex Kim', metric: '+18%', descriptor: '本週使用成長' },
    { rank: '03', appId: 'english-practice-tool', title: '英文練習工具', creator: 'Sarah Chen', metric: '+16%', descriptor: '本週回訪成長' },
  ],
  'most-downloaded': [
    { rank: '01', appId: 'image-generator', title: '圖片生成器', creator: 'Alex Kim', metric: '15K', descriptor: '本週下載' },
    { rank: '02', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '12K', descriptor: '本週下載' },
    { rank: '03', appId: 'english-practice-tool', title: '英文練習工具', creator: 'Sarah Chen', metric: '8K', descriptor: '本週下載' },
  ],
  'content-tools': [
    { rank: '01', appId: 'creator-caption-kit', title: '創作者文案包', creator: 'Kai Studio', metric: '4.9', descriptor: '內容創作' },
    { rank: '02', appId: 'image-generator', title: '圖片生成器', creator: 'Alex Kim', metric: '4.8', descriptor: '視覺內容' },
    { rank: '03', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '4.8', descriptor: '提案內容' },
  ],
  'build-without-coding': [
    { rank: '01', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '起步', descriptor: '先做第一版' },
    { rank: '02', appId: 'support-summary-tool', title: '客服摘要工具', creator: 'Maya Lin', metric: '推薦', descriptor: '流程自動化' },
    { rank: '03', appId: 'english-practice-tool', title: '英文練習工具', creator: 'Sarah Chen', metric: '靈感', descriptor: '互動體驗' },
  ],
  'trending-week': [
    { rank: '01', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '1.8K', descriptor: '加入關注' },
    { rank: '02', appId: 'english-practice-tool', title: '英文練習工具', creator: 'Sarah Chen', metric: '1.5K', descriptor: '加入關注' },
    { rank: '03', appId: 'image-generator', title: '圖片生成器', creator: 'Alex Kim', metric: '1.2K', descriptor: '加入關注' },
  ],
};

const activityFeed = [
  {
    eyebrow: '創作者發佈',
    title: 'Kai Studio 又推出了一個新的創作者工作流。',
    description: 'AI 簡報助手被持續關注，是因為問題清楚、價值明確，而且一看就知道會怎麼用。',
  },
  {
    eyebrow: '成長訊號',
    title: 'Sarah Chen 的產品正在慢慢變成每日習慣。',
    description: '新的對話模式不只是提高點擊，而是把使用者帶回來持續練習。',
  },
  {
    eyebrow: '動能累積',
    title: 'Alex Kim 把視覺 AI 做成了可重複回來使用的產品循環。',
    description: '創作者會收藏、會分享，也會因為工作流順手而持續回訪。',
  },
];

function CreatorAvatar({ name, tone = 'default' }: { name: string; tone?: 'default' | 'accent' }) {
  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-medium ${
        tone === 'accent' ? 'bg-[#FFF4EC] text-[#C2410C]' : 'bg-[#EFEFEA] text-[#111111]'
      }`}
    >
      {name
        .split(' ')
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('')}
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
}: {
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-[19px] font-medium tracking-[-0.02em] text-[#111111]">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-[#666666]">{subtitle}</p>
      </div>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="flex items-center gap-1 whitespace-nowrap text-sm font-medium text-[#111111] transition-colors hover:text-[#F97316]"
        >
          {actionLabel}
          <ArrowUpRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export function Home({
  userRole,
  onNavigate,
  onBecomeDeveloper,
  onViewApp,
  onViewCreator,
  onViewMiniAppList,
  onViewRankingList,
  onOpenNotifications,
  unreadNotificationsCount = 0,
}: HomeProps) {
  const [activeRankingMode, setActiveRankingMode] = useState('fastest-growing');
  const rankingItems = rankingBoards[activeRankingMode];

  return (
    <div className="flex-1 overflow-y-auto bg-[#F7F7F5] pb-24" data-permission="all">
      <div className="px-6 pb-4 pt-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logo} alt="BELL AI" className="h-6 w-6" />
            <span className="font-medium tracking-[-0.02em] text-[#111111]">BELL AI</span>
          </div>
          <button
            onClick={onOpenNotifications}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#EFEFEA] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E7E7E2]"
          >
            <Bell className="h-4 w-4 stroke-[#111111]" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex min-w-4 items-center justify-center rounded-full bg-[#F97316] px-1 text-[10px] leading-4 text-white shadow-[0_4px_12px_rgba(249,115,22,0.24)]">
                {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="px-6">
        <div className="relative overflow-hidden rounded-[28px] border border-[#E5E5E0] bg-white p-5 shadow-[0_18px_40px_rgba(17,17,17,0.06)]">
          <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[#FFF4EC]" />
          <div className="absolute right-14 top-14 h-2 w-2 rounded-full bg-[#F97316] animate-pulse" />
          <div className="absolute left-24 top-20 h-1.5 w-1.5 rounded-full bg-[#FB923C]" />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EFEFEA] px-3 py-1 text-xs font-medium text-[#111111]">
              <Sparkles className="h-3.5 w-3.5" />
              下一代 AI 創作者的起點
            </div>

            <h1 className="max-w-[260px] text-[31px] font-medium leading-[1.08] tracking-[-0.04em] text-[#111111]">
              做出一個讓人想持續關注成長的產品。
            </h1>
            <p className="mt-3 max-w-[290px] text-sm leading-6 text-[#666666]">
              探索創作者、追蹤動能、關注新發佈，感受自己也正在走向成為 AI 創作者的路上。
            </p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => onNavigate('search')}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#111111] px-4 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#222222]"
              >
                <Search className="h-4 w-4" />
                探索創作者
              </button>
              <button
                onClick={onOpenNotifications}
                className="flex items-center justify-center rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-4 py-3 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                關注中
              </button>
            </div>

            <div className="mt-5 rounded-2xl bg-[#F7F7F5] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#666666]">
                    {creatorSpotlight.role}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <CreatorAvatar name={creatorSpotlight.name} tone="accent" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-[#111111]">{creatorSpotlight.name}</h3>
                        <BadgeCheck className="h-4 w-4 text-[#F97316]" />
                      </div>
                      <p className="text-sm text-[#666666]">{creatorSpotlight.statement}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-medium text-[#C2410C]">
                  {creatorSpotlight.weeklyGrowth}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-white p-3">
                  <p className="text-xs text-[#666666]">追蹤者</p>
                  <p className="mt-1 text-sm font-medium text-[#111111]">{creatorSpotlight.followers}</p>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <p className="text-xs text-[#666666]">成長</p>
                  <p className="mt-1 text-sm font-medium text-[#111111]">{creatorSpotlight.weeklyGrowth}</p>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <p className="text-xs text-[#666666]">焦點作品</p>
                  <p className="mt-1 text-sm font-medium text-[#111111]">{creatorSpotlight.featuredApp}</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-[#666666]">{creatorSpotlight.launched}</p>
                <button
                  onClick={() => onViewCreator?.('kai-studio')}
                  className="text-xs font-medium text-[#111111] transition-colors hover:text-[#F97316]"
                >
                  追蹤創作者
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 px-6">
        <button
          onClick={() => onNavigate('search')}
          className="flex w-full items-center gap-3 rounded-2xl border border-[#E5E5E0] bg-white px-4 py-3 shadow-[0_10px_24px_rgba(17,17,17,0.04)] transition-colors hover:border-[#111111]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EFEFEA]">
            <Search className="h-4 w-4 stroke-[#666666]" />
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-[#111111]">探索創作者、產品與成長動能</p>
            <p className="text-xs text-[#666666]">看看現在大家正在用 AI 做出什麼</p>
          </div>
        </button>
      </div>

      <section className="mt-10 px-6">
        <SectionHeader
          title="大家都在關注的創作者"
          subtitle="以創作者為主角的探索入口，先看成長，再看作品。"
          actionLabel="查看全部"
          onAction={() => onViewMiniAppList?.('大家都在關注的創作者')}
        />

        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {trendingBuilders.map((builder) => (
            <div
              key={builder.id}
              onClick={() => onViewCreator?.(builder.id)}
              className="w-[286px] flex-shrink-0 rounded-[24px] border border-[#E5E5E0] bg-white p-4 text-left shadow-[0_14px_34px_rgba(17,17,17,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(17,17,17,0.08)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CreatorAvatar name={builder.name} />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-medium text-[#111111]">{builder.name}</h3>
                      <BadgeCheck className="h-4 w-4 text-[#F97316]" />
                    </div>
                    <p className="text-xs text-[#666666]">{builder.handle}</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
                  {builder.badge}
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-[#111111]">{builder.vibe}</p>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-[#F7F7F5] p-3">
                  <p className="text-[11px] text-[#666666]">追蹤者</p>
                  <p className="mt-1 text-sm font-medium text-[#111111]">{builder.followers}</p>
                </div>
                <div className="rounded-xl bg-[#F7F7F5] p-3">
                  <p className="text-[11px] text-[#666666]">成長</p>
                  <p className="mt-1 text-sm font-medium text-[#F97316]">{builder.growth}</p>
                </div>
                <div className="rounded-xl bg-[#F7F7F5] p-3">
                  <p className="text-[11px] text-[#666666]">焦點</p>
                  <p className="mt-1 text-sm font-medium text-[#111111]">創作者</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E5E5E0] pt-4">
                <div>
                  <p className="text-xs text-[#666666]">{builder.socialProof}</p>
                  <p className="mt-1 text-sm font-medium text-[#111111]">{builder.featuredApp}</p>
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onViewCreator?.(builder.id);
                  }}
                  className="rounded-full border border-[#E5E5E0] px-3 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
                >
                  追蹤
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 px-6">
        <SectionHeader
          title="帶著創作者動能的產品發佈"
          subtitle="知道是誰做的、為什麼正在成長，產品自然更有吸引力。"
          actionLabel="打開動態"
          onAction={() => onViewMiniAppList?.('帶著創作者動能的產品發佈')}
        />

        <div className="space-y-4">
          {creatorProducts.map((product) => (
            <button
              key={product.appId}
              onClick={() => onViewApp?.(product.appId)}
              className="w-full rounded-[24px] border border-[#E5E5E0] bg-white p-4 text-left shadow-[0_14px_28px_rgba(17,17,17,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-3 flex items-center gap-3">
                    <CreatorAvatar name={product.creator} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium text-[#111111]">{product.creator}</p>
                        {product.verified && <BadgeCheck className="h-4 w-4 text-[#F97316]" />}
                      </div>
                      <p className="text-xs text-[#666666]">{product.creatorMetric}</p>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-base font-medium tracking-[-0.02em] text-[#111111]">{product.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#666666]">{product.summary}</p>
                    </div>
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-[#EFEFEA]">
                      <ArrowUpRight className="h-4 w-4 text-[#111111]" />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#EFEFEA] px-3 py-1.5 text-xs text-[#111111]">
                      {product.category}
                    </span>
                    <span className="rounded-full bg-[#FFF4EC] px-3 py-1.5 text-xs font-medium text-[#C2410C]">
                      {product.signal}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-[#F7F7F5] p-3">
                  <p className="text-[11px] text-[#666666]">社群證明</p>
                  <p className="mt-1 text-sm font-medium text-[#111111]">{product.traction}</p>
                </div>
                <div className="rounded-xl bg-[#F7F7F5] p-3">
                  <p className="text-[11px] text-[#666666]">動能</p>
                  <p className="mt-1 text-sm font-medium text-[#111111]">{product.momentum}</p>
                </div>
                <div className="rounded-xl bg-[#F7F7F5] p-3">
                  <p className="text-[11px] text-[#666666]">行動</p>
                  <p className="mt-1 text-sm font-medium text-[#F97316]">下載</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-10 px-6">
        <SectionHeader
          title="成長榜單"
          subtitle="讓排行榜看起來像真實在流動的創作者競爭系統。"
          actionLabel="完整榜單"
          onAction={() => onViewRankingList?.(activeRankingMode)}
        />

        <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar">
          {rankingModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveRankingMode(mode.id)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-all duration-200 ${
                activeRankingMode === mode.id
                  ? 'bg-[#111111] text-white'
                  : 'border border-[#E5E5E0] bg-white text-[#111111] hover:border-[#111111]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-[24px] border border-[#E5E5E0] bg-white shadow-[0_14px_30px_rgba(17,17,17,0.04)]">
          {rankingItems.map((item, index) => (
            <button
              key={`${activeRankingMode}-${item.rank}-${item.title}`}
              onClick={() => onViewApp?.(item.appId)}
              className={`flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-[#F7F7F5] ${
                index !== rankingItems.length - 1 ? 'border-b border-[#E5E5E0]' : ''
              }`}
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#EFEFEA] text-sm font-medium text-[#111111]">
                {item.rank}
              </div>
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[16px] border border-[#E5E5E0] bg-[#F7F7F5] text-sm font-medium text-[#111111]">
                {item.title.slice(0, 1)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-medium text-[#111111]">{item.title}</p>
                  {index === 0 && <Flame className="h-4 w-4 text-[#F97316]" />}
                </div>
                <p className="mt-1 text-xs text-[#666666]">{item.creator}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-[#F97316]">{item.metric}</p>
                <p className="mt-1 text-[11px] text-[#666666]">{item.descriptor}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-10 px-6">
        <SectionHeader
          title="生態系正在發生的事"
          subtitle="短而有感的更新，讓整個平台像是一直在往前推進。"
        />

        <div className="space-y-3">
          {activityFeed.map((item, index) => (
            <div
              key={item.title}
              className="rounded-[22px] border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_24px_rgba(17,17,17,0.04)]"
            >
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EFEFEA]">
                  {index === 0 ? (
                    <Rocket className="h-4 w-4 text-[#111111]" />
                  ) : index === 1 ? (
                    <TrendingUp className="h-4 w-4 text-[#F97316]" />
                  ) : (
                    <Zap className="h-4 w-4 text-[#111111]" />
                  )}
                </div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#666666]">{item.eyebrow}</p>
              </div>
              <h3 className="text-sm font-medium text-[#111111]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#666666]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 px-6">
        <div className="rounded-[28px] border border-[#E5E5E0] bg-white p-5 shadow-[0_18px_40px_rgba(17,17,17,0.05)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#666666]">
                創作者生態
              </p>
              <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-[#111111]">
                這不只是工具市集，而是一個能讓好點子被看見的地方。
              </h2>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4EC]">
              <Star className="h-5 w-5 text-[#F97316]" />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-[#F7F7F5] p-3">
              <Users className="h-4 w-4 text-[#111111]" />
              <p className="mt-2 text-xs text-[#666666]">追蹤創作者</p>
            </div>
            <div className="rounded-xl bg-[#F7F7F5] p-3">
              <TrendingUp className="h-4 w-4 text-[#F97316]" />
              <p className="mt-2 text-xs text-[#666666]">追蹤成長</p>
            </div>
            <div className="rounded-xl bg-[#F7F7F5] p-3">
              <Rocket className="h-4 w-4 text-[#111111]" />
              <p className="mt-2 text-xs text-[#666666]">推出想法</p>
            </div>
          </div>
        </div>
      </section>

      {userRole === 'normal' && (
        <div className="mt-10 px-6" data-permission="normal-user-only">
          <CTACard
            title="準備成為 AI 創作者了嗎？"
            subtitle="從小問題開始、快速推出、持續成長，讓你的好點子在創作者生態裡被看見。"
            buttonText="成為創作者"
            onClick={onBecomeDeveloper}
          />
        </div>
      )}
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Flame, Star, TrendingUp } from 'lucide-react';

interface RankingListProps {
  category?: string;
  onBack: () => void;
  onViewApp: (appId: string) => void;
}

type RankingCategory = {
  id: string;
  label: string;
  subtitle: string;
  items: Array<{
    rank: number;
    appId: string;
    name: string;
    creator: string;
    category: string;
    description: string;
    metric: string;
    signal: string;
  }>;
};

const rankingCategories: RankingCategory[] = [
  {
    id: 'fastest-growing',
    label: '快速成長',
    subtitle: '這週正在快速被看見的 AI App',
    items: [
      {
        rank: 1,
        appId: 'ai-presentation-assistant',
        name: 'AI 簡報助手',
        creator: 'Kai Studio',
        category: '生產力',
        description: '把大綱、重點和簡報頁面一次整理好。',
        metric: '+28%',
        signal: '本週成長',
      },
      {
        rank: 2,
        appId: 'english-practice-tool',
        name: '英文口說教練',
        creator: 'Sarah Chen',
        category: '學習',
        description: '用更自然的情境練習口說與表達。',
        metric: '+21%',
        signal: '成長穩定',
      },
      {
        rank: 3,
        appId: 'image-generator',
        name: '圖片生成器',
        creator: 'Alex Kim',
        category: '設計',
        description: '快速產出品牌視覺與內容配圖。',
        metric: '+18%',
        signal: '下載上升',
      },
      {
        rank: 4,
        appId: 'support-summary-tool',
        name: '客服摘要助手',
        creator: 'Maya Lin',
        category: '商業',
        description: '把客服對話濃縮成可追蹤的待辦。',
        metric: '+14%',
        signal: '新進榜',
      },
    ],
  },
  {
    id: 'most-downloaded',
    label: '下載最多',
    subtitle: '最多人正在加入自己工作流的工具',
    items: [
      {
        rank: 1,
        appId: 'image-generator',
        name: '圖片生成器',
        creator: 'Alex Kim',
        category: '設計',
        description: '生成商品圖、封面圖與社群素材。',
        metric: '15K',
        signal: '下載',
      },
      {
        rank: 2,
        appId: 'ai-presentation-assistant',
        name: 'AI 簡報助手',
        creator: 'Kai Studio',
        category: '生產力',
        description: '把提案與教學內容快速變成簡報。',
        metric: '12K',
        signal: '下載',
      },
      {
        rank: 3,
        appId: 'english-practice-tool',
        name: '英文口說教練',
        creator: 'Sarah Chen',
        category: '學習',
        description: '從日常對話到面試都能反覆練習。',
        metric: '8K',
        signal: '下載',
      },
      {
        rank: 4,
        appId: 'support-summary-tool',
        name: '客服摘要助手',
        creator: 'Maya Lin',
        category: '商業',
        description: '協助小團隊整理客服與回報流程。',
        metric: '3K',
        signal: '下載',
      },
    ],
  },
  {
    id: 'content-tools',
    label: '內容創作',
    subtitle: '適合做內容、發貼文、剪短影音的工具',
    items: [
      {
        rank: 1,
        appId: 'creator-caption-kit',
        name: '創作者文案包',
        creator: 'Kai Studio',
        category: '內容',
        description: '把標題、CTA 和貼文文案一次備好。',
        metric: '4.9',
        signal: '高評分',
      },
      {
        rank: 2,
        appId: 'image-generator',
        name: '圖片生成器',
        creator: 'Alex Kim',
        category: '設計',
        description: '快速補齊貼文配圖與品牌視覺。',
        metric: '4.8',
        signal: '高互動',
      },
      {
        rank: 3,
        appId: 'ai-presentation-assistant',
        name: 'AI 簡報助手',
        creator: 'Kai Studio',
        category: '內容',
        description: '把內容整理成好分享的視覺版型。',
        metric: '4.8',
        signal: '常被收藏',
      },
    ],
  },
  {
    id: 'build-without-coding',
    label: '不用寫程式',
    subtitle: '給想先做出第一版產品的人',
    items: [
      {
        rank: 1,
        appId: 'ai-presentation-assistant',
        name: 'AI 簡報助手',
        creator: 'Kai Studio',
        category: '產品',
        description: '先把想法、結構與提案做成能展示的版本。',
        metric: '熱門',
        signal: '最常起步',
      },
      {
        rank: 2,
        appId: 'support-summary-tool',
        name: '客服摘要助手',
        creator: 'Maya Lin',
        category: '自動化',
        description: '把常見流程變成可重複使用的工作流。',
        metric: '推薦',
        signal: '容易上手',
      },
      {
        rank: 3,
        appId: 'english-practice-tool',
        name: '英文口說教練',
        creator: 'Sarah Chen',
        category: '學習',
        description: '先理解互動型 AI App 的使用節奏。',
        metric: '靈感',
        signal: '適合參考',
      },
    ],
  },
];

function iconLabel(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2);
}

export function RankingList({ category = 'fastest-growing', onBack, onViewApp }: RankingListProps) {
  const [activeCategory, setActiveCategory] = useState(category);

  useEffect(() => {
    setActiveCategory(category);
  }, [category]);

  const currentCategory = useMemo(
    () => rankingCategories.find((item) => item.id === activeCategory) ?? rankingCategories[0],
    [activeCategory],
  );

  return (
    <div className="fixed inset-0 flex flex-col bg-[#F7F7F5]">
      <div className="px-6 pb-5 pt-12">
        <div className="mb-5 flex items-center justify-between">
          <button onClick={onBack} className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
            <ArrowLeft className="h-4 w-4 stroke-[#111111]" />
          </button>
          <div className="text-center">
            <h1 className="text-lg font-medium tracking-[-0.02em] text-[#111111]">完整榜單</h1>
            <p className="mt-1 text-xs text-[#666666]">像 App Store 一樣快速逛分類與熱門工具</p>
          </div>
          <div className="w-9" />
        </div>

        <div className="mb-4 rounded-[24px] border border-[#E5E5E0] bg-white p-4 shadow-[0_14px_32px_rgba(17,17,17,0.04)]">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
            <Flame className="h-3.5 w-3.5" />
            本週榜單
          </div>
          <h2 className="text-base font-medium text-[#111111]">{currentCategory.label}</h2>
          <p className="mt-1 text-sm leading-6 text-[#666666]">{currentCategory.subtitle}</p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {rankingCategories.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveCategory(item.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition-all duration-200 ${
                activeCategory === item.id
                  ? 'bg-[#111111] text-white'
                  : 'border border-[#E5E5E0] bg-white text-[#111111] hover:border-[#111111]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        <div className="space-y-3">
          {currentCategory.items.map((app, index) => (
            <button
              key={`${currentCategory.id}-${app.appId}`}
              onClick={() => onViewApp(app.appId)}
              className="flex w-full items-center gap-3 rounded-[22px] border border-[#E5E5E0] bg-white p-4 text-left shadow-[0_10px_24px_rgba(17,17,17,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111111]"
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#EFEFEA] text-sm font-medium text-[#111111]">
                {app.rank}
              </div>
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-[18px] border border-[#E5E5E0] bg-[#F7F7F5] text-base font-medium text-[#111111] shadow-[0_6px_16px_rgba(17,17,17,0.04)]">
                {iconLabel(app.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-sm font-medium text-[#111111]">{app.name}</h3>
                  {index === 0 && <TrendingUp className="h-4 w-4 text-[#F97316]" />}
                </div>
                <p className="mt-1 text-xs text-[#666666]">
                  {app.creator} · {app.category}
                </p>
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-[#666666]">{app.description}</p>
              </div>
              <div className="text-right">
                <div className="rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
                  {app.metric}
                </div>
                <p className="mt-2 text-[11px] text-[#666666]">{app.signal}</p>
                <ArrowUpRight className="ml-auto mt-2 h-4 w-4 text-[#111111]" />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-[24px] border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_24px_rgba(17,17,17,0.04)]">
          <div className="mb-3 flex items-center gap-2">
            <Star className="h-4 w-4 text-[#F59E0B]" />
            <h3 className="text-sm font-medium text-[#111111]">探索更多分類</h3>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {rankingCategories.map((item) => (
              <button
                key={`footer-${item.id}`}
                onClick={() => setActiveCategory(item.id)}
                className="min-w-[132px] rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] px-4 py-3 text-left transition-colors hover:border-[#111111]"
              >
                <p className="text-sm font-medium text-[#111111]">{item.label}</p>
                <p className="mt-1 text-xs leading-5 text-[#666666]">{item.items.length} 個上榜工具</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search as SearchIcon } from 'lucide-react';

interface SearchProps {
  userRole: 'normal' | 'developer';
  onViewApp?: (appId: string) => void;
  onViewCreator?: (creatorId: string) => void;
  initialTab?: string;
  initialShowResults?: boolean;
}

interface WorkflowStep {
  title: string;
  appName: string;
  appId: string;
  description: string;
  icon: string;
}

interface WorkflowItem {
  id: string;
  title: string;
  description: string;
  tools: Array<{ name: string; icon: string }>;
  toolCount: number;
  audience: string;
  steps: WorkflowStep[];
}

type ExpandedSection = 'recommended' | 'workflows' | 'creators' | null;

const searchPrompts = [
  '下載好用的 AI App',
  '找創作靈感',
  '建立網站',
  '做內容',
  '設計視覺',
  '提升工作效率',
];

const recommendedTools = [
  {
    id: 'ai-presentation-assistant',
    outcome: '快速做出清楚提案與簡報',
    name: 'AI 簡報助手',
    creator: 'Kai Studio',
    description: '幫你整理架構、生成重點，讓想法更快變成能展示的內容。',
    label: '推薦',
    icon: '簡',
  },
  {
    id: 'creator-caption-kit',
    outcome: '更快寫出社群內容與 CTA',
    name: '創作者文案工具組',
    creator: 'Sarah Chen',
    description: '適合貼文、標題、產品介紹與社群轉換文案。',
    label: '熱門',
    icon: '文',
  },
  {
    id: 'image-generator',
    outcome: '快速做出品牌感視覺',
    name: '圖片生成器',
    creator: 'Alex Kim',
    description: '從一句想法出發，快速產出品牌視覺、素材與封面概念。',
    label: '成長中',
    icon: '圖',
  },
  {
    id: 'landing-page-builder',
    outcome: '更快完成網站第一版',
    name: 'Landing Page Builder',
    creator: 'Maya Lin',
    description: '把產品介紹、價值主張與頁面區塊快速整理出來。',
    label: '新上線',
    icon: '站',
  },
  {
    id: 'video-editor',
    outcome: '快速整理短影音內容',
    name: 'Video Editor',
    creator: 'Sarah Chen',
    description: '把腳本、素材與剪輯流程整理得更容易發布。',
    label: '常用',
    icon: '影',
  },
];

const workflowItems: WorkflowItem[] = [
  {
    id: 'solo-startup-kit',
    title: '一人新創啟動包',
    description: '從想法、Logo、Landing Page 到第一版產品介紹，一次整理好。',
    tools: [
      { name: 'Idea Validator', icon: '想' },
      { name: 'Logo Generator', icon: '標' },
      { name: 'Landing Page Builder', icon: '站' },
      { name: 'Pitch Deck AI', icon: '簡' },
    ],
    toolCount: 4,
    audience: '適合想開始創業、做 Side Project、測試產品想法的人。',
    steps: [
      {
        title: 'Step 1: 整理產品想法',
        appName: 'AI Idea Validator',
        appId: 'ai-idea-validator',
        description: '先把你想做的問題、目標使用者與核心價值整理清楚。',
        icon: '想',
      },
      {
        title: 'Step 2: 產生品牌名稱與定位',
        appName: 'Brand Name AI',
        appId: 'brand-name-ai',
        description: '快速生成品牌名稱、標語與簡單定位方向。',
        icon: '牌',
      },
      {
        title: 'Step 3: 製作 Landing Page',
        appName: 'Landing Page Builder',
        appId: 'landing-page-builder',
        description: '把產品主張、區塊結構與第一版頁面內容整理出來。',
        icon: '站',
      },
      {
        title: 'Step 4: 生成 Pitch Deck',
        appName: 'Pitch Deck AI',
        appId: 'pitch-deck-ai',
        description: '把想法整理成可展示、可提案的簡報版本。',
        icon: '簡',
      },
    ],
  },
  {
    id: 'content-creator-stack',
    title: '內容創作者工具組',
    description: '從腳本、圖片、短影音剪輯到貼文排程，加快內容產出。',
    tools: [
      { name: 'Script Writer', icon: '稿' },
      { name: 'Image Generator', icon: '圖' },
      { name: 'Video Editor', icon: '影' },
      { name: 'Social Scheduler', icon: '排' },
    ],
    toolCount: 4,
    audience: '適合經營社群、做短影音或穩定輸出內容的人。',
    steps: [
      {
        title: 'Step 1: 先產生腳本方向',
        appName: 'Script Writer',
        appId: 'script-writer',
        description: '先把內容主題、節奏與開場句整理出來。',
        icon: '稿',
      },
      {
        title: 'Step 2: 製作圖片素材',
        appName: 'Image Generator',
        appId: 'image-generator',
        description: '快速生成封面、配圖與品牌視覺素材。',
        icon: '圖',
      },
      {
        title: 'Step 3: 完成短影音剪輯',
        appName: 'Video Editor',
        appId: 'video-editor',
        description: '把腳本與素材整合成更容易發布的短影音內容。',
        icon: '影',
      },
      {
        title: 'Step 4: 安排貼文排程',
        appName: 'Social Scheduler',
        appId: 'social-scheduler',
        description: '把內容排進發布節奏，減少每天重複操作。',
        icon: '排',
      },
    ],
  },
  {
    id: 'student-stack',
    title: '學生效率提升組',
    description: '整理筆記、摘要 PDF、做簡報、準備報告都更快。',
    tools: [
      { name: 'PDF Summarizer', icon: '摘' },
      { name: 'Note Organizer', icon: '記' },
      { name: 'Slide Generator', icon: '簡' },
      { name: 'Writing Assistant', icon: '寫' },
    ],
    toolCount: 4,
    audience: '適合學生、研究整理需求高，或常常需要做報告的人。',
    steps: [
      {
        title: 'Step 1: 先摘要資料',
        appName: 'PDF Summarizer',
        appId: 'pdf-summarizer',
        description: '把厚重資料快速整理成重點摘要。',
        icon: '摘',
      },
      {
        title: 'Step 2: 整理筆記結構',
        appName: 'Note Organizer',
        appId: 'note-organizer',
        description: '把零散筆記重新分類成比較清楚的結構。',
        icon: '記',
      },
      {
        title: 'Step 3: 生成簡報',
        appName: 'Slide Generator',
        appId: 'slide-generator',
        description: '把內容快速轉成簡報架構與頁面重點。',
        icon: '簡',
      },
      {
        title: 'Step 4: 修正文句與報告內容',
        appName: 'Writing Assistant',
        appId: 'writing-assistant',
        description: '讓最後輸出的內容更清楚、更流暢。',
        icon: '寫',
      },
    ],
  },
  {
    id: 'no-code-product-stack',
    title: '不會寫程式也能做產品',
    description: '用 AI 輔助你從產品想法、畫面設計到部署第一版。',
    tools: [
      { name: 'UI Generator', icon: '介' },
      { name: 'No-code Builder', icon: '搭' },
      { name: 'Debug Assistant', icon: '修' },
      { name: 'Deploy Tool', icon: '佈' },
    ],
    toolCount: 4,
    audience: '適合想做產品但沒有工程背景的人。',
    steps: [
      {
        title: 'Step 1: 定義產品畫面',
        appName: 'UI Generator',
        appId: 'ui-generator',
        description: '先把主要畫面、功能區塊與操作流程想清楚。',
        icon: '介',
      },
      {
        title: 'Step 2: 用 no-code 建第一版',
        appName: 'No-code Builder',
        appId: 'no-code-builder',
        description: '不用寫程式，也能先把功能流程做出來。',
        icon: '搭',
      },
      {
        title: 'Step 3: 找出卡住的地方',
        appName: 'Debug Assistant',
        appId: 'debug-assistant',
        description: '幫你檢查邏輯與常見問題，降低阻塞感。',
        icon: '修',
      },
      {
        title: 'Step 4: 部署第一版',
        appName: 'Deploy Tool',
        appId: 'deploy-tool',
        description: '把產品放上線，開始收回饋與驗證想法。',
        icon: '佈',
      },
    ],
  },
  {
    id: 'brand-marketing-stack',
    title: '小型品牌行銷組',
    description: '幫你做品牌文案、商品圖、廣告素材與社群內容。',
    tools: [
      { name: 'Brand Copy AI', icon: '文' },
      { name: 'Product Image Generator', icon: '圖' },
      { name: 'Ad Creative AI', icon: '廣' },
      { name: 'Post Generator', icon: '貼' },
    ],
    toolCount: 4,
    audience: '適合小品牌、個人創業者或剛起步的行銷需求。',
    steps: [
      {
        title: 'Step 1: 整理品牌文案',
        appName: 'Brand Copy AI',
        appId: 'brand-copy-ai',
        description: '先做出品牌定位、商品說明與核心語氣。',
        icon: '文',
      },
      {
        title: 'Step 2: 產生商品圖',
        appName: 'Product Image Generator',
        appId: 'product-image-generator',
        description: '快速做出基本商品圖與主視覺素材。',
        icon: '圖',
      },
      {
        title: 'Step 3: 生成廣告素材',
        appName: 'Ad Creative AI',
        appId: 'ad-creative-ai',
        description: '做出投放前期需要的廣告圖與短文案。',
        icon: '廣',
      },
      {
        title: 'Step 4: 轉成社群貼文',
        appName: 'Post Generator',
        appId: 'post-generator',
        description: '把品牌訊息整理成更適合社群發布的內容。',
        icon: '貼',
      },
    ],
  },
];

const creators = [
  {
    id: 'kai-studio',
    name: 'Kai Studio',
    bio: '把複雜流程整理成任何人都能上手的 AI 工具。',
    toolsPublished: 5,
  },
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    bio: '專注在內容、學習與 creator workflow 的 AI 體驗。',
    toolsPublished: 3,
  },
  {
    id: 'alex-kim',
    name: 'Alex Kim',
    bio: '專做生成式視覺與創意工作流工具。',
    toolsPublished: 4,
  },
  {
    id: 'maya-lin',
    name: 'Maya Lin',
    bio: '把工作流與營運任務變得更簡單、更容易開始。',
    toolsPublished: 2,
  },
];

const resultTools = [
  {
    id: 'ai-presentation-assistant',
    outcome: '把想法快速整理成簡報',
    name: 'AI 簡報助手',
    creator: 'Kai Studio',
    category: '建立網站',
    description: '適合提案、教學、產品介紹與 landing page 架構整理。',
    icon: '簡',
  },
  {
    id: 'creator-caption-kit',
    outcome: '更快寫出吸引人的內容',
    name: '創作者文案工具組',
    creator: 'Sarah Chen',
    category: '創作內容',
    description: '幫你產生社群貼文、標題、CTA 與產品介紹文字。',
    icon: '文',
  },
  {
    id: 'image-generator',
    outcome: '做出更有品牌感的視覺',
    name: '圖片生成器',
    creator: 'Alex Kim',
    category: '設計視覺',
    description: '快速產出品牌視覺、縮圖、封面與社群素材。',
    icon: '圖',
  },
];

function SectionTitle({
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
        <h2 className="text-[18px] font-medium tracking-[-0.02em] text-[#111111]">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-[#666666]">{subtitle}</p>
      </div>
      {actionLabel && onAction ? (
        <button onClick={onAction} className="text-sm font-medium text-[#666666] transition-colors hover:text-[#111111]">
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

function CreatorAvatar({ name }: { name: string }) {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EFEFEA] text-sm font-medium text-[#111111]">
      {name
        .split(' ')
        .map((part) => part.charAt(0))
        .slice(0, 2)
        .join('')}
    </div>
  );
}

function MiniAppIconCard({
  icon,
  label,
  tone = 'default',
}: {
  icon: string;
  label: string;
  tone?: 'default' | 'soft';
}) {
  return (
    <div className="flex w-[58px] flex-col items-center gap-1.5">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-[16px] border shadow-[0_6px_18px_rgba(17,17,17,0.04)] ${
          tone === 'soft'
            ? 'border-[#FED7AA] bg-[#FFF4EC] text-[#C2410C]'
            : 'border-[#E5E5E0] bg-white text-[#111111]'
        }`}
      >
        <span className="text-sm font-medium">{icon}</span>
      </div>
      <span className="line-clamp-2 text-center text-[10px] leading-4 text-[#666666]">{label}</span>
    </div>
  );
}

function DetailOverlay({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-20 bg-[rgba(17,17,17,0.14)]">
      <div className="absolute inset-0 flex flex-col bg-[#F7F7F5]">
        <div className="px-6 pb-4 pt-12">
          <button onClick={onClose} className="mb-5 flex h-9 w-9 items-center justify-center rounded-full bg-white">
            <ArrowLeft className="h-4 w-4 stroke-[#111111]" />
          </button>
          <h2 className="text-[24px] font-medium tracking-[-0.03em] text-[#111111]">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-[#666666]">{subtitle}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-24">{children}</div>
      </div>
    </div>
  );
}

export function Search({ onViewApp, onViewCreator, initialShowResults = false }: SearchProps) {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(initialShowResults);
  const [selectedIntent, setSelectedIntent] = useState<string | null>(null);
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<ExpandedSection>(null);

  const filteredResults = useMemo(() => {
    const keyword = (query || selectedIntent || '').toLowerCase().trim();
    if (!keyword) return resultTools;

    return resultTools.filter((tool) =>
      `${tool.outcome}${tool.name}${tool.creator}${tool.category}${tool.description}`
        .toLowerCase()
        .includes(keyword),
    );
  }, [query, selectedIntent]);

  const selectedWorkflow = workflowItems.find((item) => item.id === selectedWorkflowId) ?? null;

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim()) setHasSearched(true);
  };

  const selectIntent = (intent: string) => {
    setSelectedIntent(intent);
    setQuery(intent);
    setHasSearched(true);
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto bg-[#F7F7F5] pb-20">
        <div className="px-6 pb-5 pt-12">
          <h1 className="text-[24px] font-medium tracking-[-0.03em] text-[#111111]">下載 AI App，或找下一個創作靈感</h1>
          <p className="mt-2 text-sm leading-6 text-[#666666]">
            這裡主要幫你更快找到值得下載的 AI App，也讓你看見 AI 可以怎麼幫你完成一件事。
          </p>

          <form onSubmit={handleSearch} className="mt-5">
            <div className="flex items-center gap-3 rounded-2xl border border-[#E5E5E0] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(17,17,17,0.03)]">
              <SearchIcon className="h-5 w-5 stroke-[#666666]" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What do you want AI to help with?"
                className="flex-1 bg-transparent text-[#111111] outline-none placeholder:text-[#666666]"
              />
            </div>
          </form>

          <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
            {searchPrompts.map((chip) => {
              const isActive = selectedIntent === chip;
              return (
                <button
                  key={chip}
                  onClick={() => selectIntent(chip)}
                  className={`whitespace-nowrap rounded-full border px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'border-[#FED7AA] bg-[#FFF4EC] text-[#C2410C]'
                      : 'border-[#E5E5E0] bg-white text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        {!hasSearched && !query && (
          <>
            <div className="mb-8 px-6">
              <SectionTitle
                title="Recommended for you"
                subtitle="先從最容易下載、最容易理解的工具開始。"
                actionLabel="查看更多"
                onAction={() => setExpandedSection('recommended')}
              />
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {recommendedTools.slice(0, 3).map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => onViewApp?.(tool.id)}
                    className="w-[300px] flex-shrink-0 rounded-2xl border border-[#E5E5E0] bg-white p-4 text-left shadow-[0_10px_28px_rgba(17,17,17,0.04)] transition-colors hover:border-[#111111]"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <MiniAppIconCard icon={tool.icon} label={tool.name} tone="soft" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#111111]">{tool.name}</div>
                        <div className="mt-0.5 text-xs text-[#666666]">{tool.creator}</div>
                      </div>
                    </div>
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-[#111111]">{tool.outcome}</p>
                      <span className="rounded-full bg-[#FFF4EC] px-2 py-0.5 text-[11px] font-medium text-[#C2410C]">
                        {tool.label}
                      </span>
                    </div>
                    <p className="mb-4 text-sm leading-6 text-[#666666]">{tool.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#666666]">適合立即開始</span>
                      <span className="rounded-xl bg-[#F97316] px-4 py-2 text-sm font-medium text-white">加入我的工具</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8 px-6">
              <SectionTitle
                title="AI 可以這樣用"
                subtitle="看看其他人如何用 AI 完成創作、工作與創業任務"
                actionLabel="查看更多"
                onAction={() => setExpandedSection('workflows')}
              />
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {workflowItems.slice(0, 3).map((workflow) => (
                  <div
                    key={workflow.id}
                    className="w-[320px] flex-shrink-0 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
                  >
                    <div className="mb-3">
                      <h3 className="text-sm font-medium text-[#111111]">{workflow.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#666666]">{workflow.description}</p>
                    </div>
                    <div className="mb-3">
                      <div className="mb-2 flex items-start gap-2">
                        {workflow.tools.slice(0, 4).map((tool) => (
                          <MiniAppIconCard key={tool.name} icon={tool.icon} label={tool.name} />
                        ))}
                      </div>
                    </div>
                    <div className="mb-4 text-xs text-[#666666]">包含 {workflow.toolCount} 個工具</div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedWorkflowId(workflow.id)}
                        className="rounded-xl bg-[#F97316] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#EA580C]"
                      >
                        查看工作流
                      </button>
                      <button
                        onClick={() => onViewApp?.(workflow.steps[0]?.appId)}
                        className="rounded-xl border border-[#E5E5E0] bg-white px-4 py-2 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
                      >
                        下載工具
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6">
              <SectionTitle
                title="創作者精選"
                subtitle="如果你想知道這些 AI App 是誰做的，可以從這裡繼續看。"
                actionLabel="查看更多"
                onAction={() => setExpandedSection('creators')}
              />
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {creators.slice(0, 3).map((creator) => (
                  <div
                    key={creator.id}
                    className="w-[280px] flex-shrink-0 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
                  >
                    <div className="flex items-start gap-3">
                      <CreatorAvatar name={creator.name} />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-medium text-[#111111]">{creator.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#666666]">{creator.bio}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs text-[#666666]">已發布 {creator.toolsPublished} 個工具</span>
                          <button
                            onClick={() => onViewCreator?.(creator.id)}
                            className="rounded-full border border-[#E5E5E0] px-3 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
                          >
                            Follow
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {(hasSearched || query) && (
          <div className="px-6">
            <SectionTitle title="搜尋結果" subtitle="先看它能幫你做到什麼，再決定要不要下載。" />
            <div className="space-y-3">
              {filteredResults.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => onViewApp?.(tool.id)}
                  className="w-full rounded-2xl border border-[#E5E5E0] bg-white p-4 text-left shadow-[0_10px_28px_rgba(17,17,17,0.04)] transition-colors hover:border-[#111111]"
                >
                  <div className="flex items-start gap-3">
                    <MiniAppIconCard icon={tool.icon} label={tool.name} tone="soft" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#111111]">{tool.outcome}</p>
                      <p className="mt-1 text-sm text-[#666666]">
                        {tool.name} · {tool.creator}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-[#666666]">{tool.description}</p>
                      <div className="mt-3 flex items-center gap-2 text-xs">
                        <span className="rounded-full bg-[#EFEFEA] px-2.5 py-1 text-[#111111]">{tool.category}</span>
                        <span className="text-[#666666]">簡單易懂</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-end">
                    <span className="rounded-xl bg-[#F97316] px-4 py-2 text-sm font-medium text-white">加入我的工具</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {expandedSection === 'recommended' && (
        <DetailOverlay
          title="Recommended for you"
          subtitle="這些是最適合快速下載、快速理解、快速開始的 AI App。"
          onClose={() => setExpandedSection(null)}
        >
          <div className="space-y-3">
            {recommendedTools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => onViewApp?.(tool.id)}
                className="w-full rounded-2xl border border-[#E5E5E0] bg-white p-4 text-left shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
              >
                <div className="flex items-start gap-3">
                  <MiniAppIconCard icon={tool.icon} label={tool.name} tone="soft" />
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-[#111111]">{tool.outcome}</p>
                      <span className="rounded-full bg-[#FFF4EC] px-2 py-0.5 text-[11px] font-medium text-[#C2410C]">
                        {tool.label}
                      </span>
                    </div>
                    <p className="text-sm text-[#666666]">
                      {tool.name} · {tool.creator}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#666666]">{tool.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </DetailOverlay>
      )}

      {expandedSection === 'workflows' && (
        <DetailOverlay
          title="AI 可以這樣用"
          subtitle="先看完整工作流，再決定你要先下載哪一個工具。"
          onClose={() => setExpandedSection(null)}
        >
          <div className="grid grid-cols-2 gap-3">
            {workflowItems.map((workflow) => (
              <div
                key={workflow.id}
                className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
              >
                <h3 className="text-sm font-medium text-[#111111]">{workflow.title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#666666]">{workflow.description}</p>
                <div className="mt-3 flex items-start gap-2 overflow-x-auto no-scrollbar">
                  {workflow.tools.map((tool) => (
                    <MiniAppIconCard key={tool.name} icon={tool.icon} label={tool.name} />
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setExpandedSection(null);
                      setSelectedWorkflowId(workflow.id);
                    }}
                    className="rounded-xl bg-[#F97316] px-3 py-2 text-sm font-medium text-white"
                  >
                    查看工作流
                  </button>
                  <button
                    onClick={() => onViewApp?.(workflow.steps[0]?.appId)}
                    className="rounded-xl border border-[#E5E5E0] bg-white px-3 py-2 text-sm font-medium text-[#111111]"
                  >
                    下載工具
                  </button>
                </div>
              </div>
            ))}
          </div>
        </DetailOverlay>
      )}

      {expandedSection === 'creators' && (
        <DetailOverlay
          title="創作者精選"
          subtitle="這些創作者持續做出值得下載的 AI App，也很適合拿來找靈感。"
          onClose={() => setExpandedSection(null)}
        >
          <div className="space-y-3">
            {creators.map((creator) => (
              <div
                key={creator.id}
                className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
              >
                <div className="flex items-start gap-3">
                  <CreatorAvatar name={creator.name} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-[#111111]">{creator.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#666666]">{creator.bio}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs text-[#666666]">已發布 {creator.toolsPublished} 個工具</span>
                      <button
                        onClick={() => onViewCreator?.(creator.id)}
                        className="rounded-full border border-[#E5E5E0] px-3 py-1.5 text-xs font-medium text-[#111111]"
                      >
                        Follow
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DetailOverlay>
      )}

      {selectedWorkflow && (
        <DetailOverlay
          title={selectedWorkflow.title}
          subtitle={selectedWorkflow.audience}
          onClose={() => setSelectedWorkflowId(null)}
        >
          <div className="mb-8 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
            <div className="mb-2 text-xs text-[#666666]">這個工作流能幫你完成</div>
            <p className="text-sm leading-6 text-[#111111]">{selectedWorkflow.description}</p>
          </div>

          <div className="mb-8">
            <h3 className="mb-4 text-[18px] font-medium text-[#111111]">使用步驟</h3>
            <div className="space-y-3">
              {selectedWorkflow.steps.map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]"
                >
                  <div className="mb-1 text-sm font-medium text-[#111111]">{step.title}</div>
                  <p className="mb-3 text-sm leading-6 text-[#666666]">{step.description}</p>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <MiniAppIconCard icon={step.icon} label={step.appName} tone="soft" />
                      <div>
                        <div className="text-sm font-medium text-[#111111]">{step.appName}</div>
                        <div className="mt-1 text-xs text-[#666666]">推薦下載工具</div>
                      </div>
                    </div>
                    <button
                      onClick={() => onViewApp?.(step.appId)}
                      className="rounded-xl bg-[#F97316] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#EA580C]"
                    >
                      下載工具
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full rounded-2xl bg-[#111111] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#222222]">
            我也想建立 AI App
          </button>
        </DetailOverlay>
      )}
    </>
  );
}

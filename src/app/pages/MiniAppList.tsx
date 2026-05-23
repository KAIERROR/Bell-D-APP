import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { MiniAppCard } from '../components/MiniAppCard';

interface MiniAppListProps {
  onBack: () => void;
  title?: string;
}

/**
 * MINI APP LIST PAGE
 *
 * 標準化 Mini App 列表頁
 *
 * 會出現在以下場景：
 * - Search 搜尋結果
 * - 使用者收藏
 * - 使用者下載紀錄
 * - 開發者公開主頁的已上架產品
 */
export function MiniAppList({ onBack, title = 'Mini Apps' }: MiniAppListProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'productivity', label: 'Productivity' },
    { id: 'coding', label: 'Coding' },
    { id: 'design', label: 'Design' },
    { id: 'content', label: 'Content' },
    { id: 'education', label: 'Education' },
    { id: 'business', label: 'Business' },
    { id: 'automation', label: 'Automation' },
    { id: 'creator', label: 'Creator' },
  ];

  const sortOptions = [
    { id: 'popular', label: '熱門' },
    { id: 'newest', label: '最新' },
    { id: 'rating', label: '評分最高' },
    { id: 'growing', label: '快速成長' },
  ];

  const apps = [
    {
      name: 'AI簡報助手',
      description: '快速產生專業簡報草稿',
      developer: 'Kai Studio',
      category: 'Productivity',
      rating: 4.8,
      usage: '12K users',
    },
    {
      name: '英文練習工具',
      description: '透過對話練習英文',
      developer: 'Sarah Chen',
      category: 'Education',
      rating: 4.9,
      usage: '8K users',
    },
    {
      name: '圖片生成器',
      description: '文字轉圖片創作工具',
      developer: 'Alex Kim',
      category: 'Content',
      rating: 4.7,
      usage: '15K users',
    },
    {
      name: '程式碼助手',
      description: '協助撰寫與優化程式碼',
      developer: 'Jordan Lee',
      category: 'Coding',
      rating: 4.6,
      usage: '6K users',
    },
  ];

  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
          </button>
          <h1 className="font-medium text-[#111111]">{title}</h1>
          <div className="w-8" />
        </div>

        {/* Sort */}
        <div className="relative mb-4">
          <button
            onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center gap-2 px-3 py-2 bg-[#F4F4EE] rounded-lg text-sm text-[#111111]"
          >
            {sortOptions.find((s) => s.id === sortBy)?.label}
            <ChevronDown className="w-4 h-4" />
          </button>
          {showSortMenu && (
            <div className="absolute top-full left-0 mt-2 bg-white border border-[#E6E6DD] rounded-xl shadow-lg z-10 overflow-hidden">
              {sortOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    setSortBy(option.id);
                    setShowSortMenu(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm hover:bg-[#F4F4EE] transition-colors ${
                    sortBy === option.id ? 'text-[#111111] font-medium' : 'text-[#A1A1AA]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                activeFilter === filter.id
                  ? 'bg-[#111111] text-white'
                  : 'bg-white border border-[#E6E6DD] text-[#111111] hover:border-[#111111]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mini App List */}
      <div className="flex-1 overflow-y-auto px-6 pb-20">
        {apps.length > 0 ? (
          <div className="space-y-3">
            {apps.map((app, index) => (
              <MiniAppCard
                key={index}
                variant="compact"
                {...app}
                onView={() => {}}
                onFavorite={() => {}}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-[#F4F4EE] flex items-center justify-center mb-4">
              <span className="text-2xl text-[#A1A1AA]">?</span>
            </div>
            <h2 className="text-lg font-medium text-[#111111] mb-2">
              找不到符合條件的 Mini App
            </h2>
            <p className="text-sm text-[#A1A1AA] mb-6">
              試著調整分類或搜尋關鍵字。
            </p>
            <button
              onClick={onBack}
              className="bg-[#111111] text-white rounded-xl px-6 py-3 font-medium hover:bg-[#333333] transition-colors"
            >
              返回搜尋
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

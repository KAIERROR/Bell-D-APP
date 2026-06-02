import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '../components/StatusBadge';

interface DeveloperLogProps {
  onBack: () => void;
  onViewDetail: (logId: string) => void;
}

/**
 * DEVELOPER LOG LIST
 *
 * 開發者成長日誌列表
 *
 * 位置：
 * - Growth → Developer tab
 * - 或從 Studio 某個產品進入
 *
 * 這不是工程 log，而是開發者成長履歷
 */
export function DeveloperLog({ onBack, onViewDetail }: DeveloperLogProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'review', label: 'Review' },
    { id: 'fix', label: 'Fix' },
    { id: 'security', label: 'Security' },
    { id: 'growth', label: 'Growth' },
    { id: 'ads', label: 'Ads' },
  ];

  const logs = [
    {
      id: '1',
      date: '2024-05-15',
      product: 'AI簡報助手',
      type: 'growth',
      title: '曝光突破 1,000',
      summary: '你的產品曝光次數突破 1,000 次',
      status: 'completed',
    },
    {
      id: '2',
      date: '2024-05-12',
      product: 'AI簡報助手',
      type: 'security',
      title: '需要修正安全設定',
      summary: '資料權限設定可能讓未授權使用者取得內容',
      status: 'pending',
    },
    {
      id: '3',
      date: '2024-05-10',
      product: 'AI簡報助手',
      type: 'review',
      title: '審核通過',
      summary: '你的產品已通過審核並正式上架',
      status: 'completed',
    },
    {
      id: '4',
      date: '2024-05-08',
      product: 'AI簡報助手',
      type: 'fix',
      title: '修正登入權限設定',
      summary: '更新了產品的登入權限設定',
      status: 'completed',
    },
    {
      id: '5',
      date: '2024-05-05',
      product: 'AI簡報助手',
      type: 'ads',
      title: '廣告投放開始',
      summary: '你的廣告投放已開始，預估曝光 2,000 次',
      status: 'active',
    },
  ];

  const getTypeVariant = (type: string): 'published' | 'pending' | 'review' | 'trending' | 'offline' => {
    switch (type) {
      case 'review':
        return 'pending';
      case 'fix':
        return 'review';
      case 'security':
        return 'offline';
      case 'growth':
        return 'trending';
      case 'ads':
        return 'published';
      default:
        return 'published';
    }
  };

  const getTypeLabel = (type: string): string => {
    switch (type) {
      case 'review':
        return 'Review';
      case 'fix':
        return 'Fix';
      case 'security':
        return 'Security';
      case 'growth':
        return 'Growth';
      case 'ads':
        return 'Ads';
      default:
        return type;
    }
  };

  const filteredLogs =
    activeFilter === 'all'
      ? logs
      : logs.filter((log) => log.type === activeFilter);

  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-[#F4F4EE] flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 stroke-[#111111]" />
          </button>
          <h1 className="font-medium text-[#111111]">Developer Log</h1>
          <div className="w-8" />
        </div>
        <p className="text-sm text-[#A1A1AA] text-center">Track your product journey.</p>
      </div>

      {/* Filter Chips */}
      <div className="px-6 mb-6">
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

      {/* Log Cards */}
      <div className="flex-1 overflow-y-auto px-6 pb-20">
        <div className="space-y-3">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="bg-white rounded-xl border border-[#E6E6DD] p-4 hover:border-[#111111] transition-colors cursor-pointer"
              onClick={() => onViewDetail(log.id)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge
                      variant={getTypeVariant(log.type)}
                      label={getTypeLabel(log.type)}
                    />
                    <span className="text-xs text-[#A1A1AA]">{log.date}</span>
                  </div>
                  <h3 className="font-medium text-[#111111] mb-1">{log.title}</h3>
                  <p className="text-xs text-[#A1A1AA] mb-2">{log.product}</p>
                </div>
              </div>
              <p className="text-sm text-[#A1A1AA]">{log.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

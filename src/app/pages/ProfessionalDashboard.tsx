import { MetricCard } from '../components/MetricCard';
import { ChevronLeft, ExternalLink } from 'lucide-react';

interface ProfessionalDashboardProps {
  onBack: () => void;
  onWebRedirect: (action: string) => void;
}

export function ProfessionalDashboard({ onBack, onWebRedirect }: ProfessionalDashboardProps) {
  const coreMetrics = [
    {
      title: '曝光',
      value: '1,240',
      change: '+18%',
      changeType: 'up' as const,
      subtitle: '有多少人看到你的產品',
    },
    {
      title: '點擊',
      value: '342',
      change: '+12%',
      changeType: 'up' as const,
      subtitle: '有多少人點進來',
    },
    {
      title: '下載 / 使用',
      value: '89',
      change: '+9%',
      changeType: 'up' as const,
      subtitle: '有多少人開始使用',
    },
    {
      title: '轉化率',
      value: '26%',
      change: '-2%',
      changeType: 'down' as const,
      subtitle: '看到後有多少人行動',
    },
    {
      title: '留存',
      value: '68%',
      change: '穩定',
      changeType: 'neutral' as const,
      subtitle: '使用者會不會回來',
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20" data-permission="developer-only">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-[#A1A1AA] mb-4">
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm">返回</span>
        </button>
        <h1 className="font-medium text-[#111111]">Professional Dashboard</h1>
        <p className="text-sm text-[#A1A1AA] mt-1">Your product performance, simplified.</p>
      </div>

      {/* Product Selector */}
      <div className="px-6 mb-8">
        <select className="w-full px-4 py-3 bg-white border border-[#E6E6DD] rounded-xl text-[#111111] outline-none">
          <option>AI簡報助手</option>
          <option>資料整理工具</option>
          <option>學習卡片生成器</option>
        </select>
      </div>

      {/* This Week Summary */}
      <div className="px-6 mb-8">
        <div className="bg-white rounded-xl border border-[#E6E6DD] p-6">
          <h2 className="font-medium text-[#111111] mb-2">你的產品本週表現</h2>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-green-600">曝光 +18%</span>
            <span className="text-green-600">下載 +9%</span>
            <span className="text-[#A1A1AA]">留存穩定</span>
          </div>
        </div>
      </div>

      {/* Core Metrics */}
      <div className="px-6 mb-8">
        <h2 className="font-medium text-[#111111] mb-4">五個核心指標</h2>
        <div className="space-y-3">
          {coreMetrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>
      </div>

      {/* Recommendation */}
      <div className="px-6 mb-8">
        <div className="bg-[#F4F4EE] rounded-xl p-4">
          <h3 className="font-medium text-[#111111] mb-2">建議下一步</h3>
          <p className="text-sm text-[#111111] mb-4">
            你的產品曝光正在成長，但下載轉化率仍有提升空間。建議優化產品封面與一句話描述。
          </p>
          <button
            onClick={() => onWebRedirect('analytics')}
            className="text-sm text-[#111111] font-medium flex items-center gap-1"
            data-web-action="analytics"
          >
            查看 Web 版完整分析
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Web Dashboard CTA */}
      <div className="px-6 mb-8">
        <button
          onClick={() => onWebRedirect('dashboard')}
          className="w-full bg-white rounded-xl border border-[#E6E6DD] p-4 hover:border-[#111111] transition-colors"
          data-web-action="dashboard"
        >
          <h3 className="font-medium text-[#111111] mb-1">需要更完整的分析？</h3>
          <p className="text-sm text-[#A1A1AA] mb-3">
            進階數據、漏斗分析、營收數據與技術細節請前往 Web Dashboard
          </p>
          <div className="flex items-center justify-center gap-2 text-[#111111] font-medium">
            前往 Web Dashboard
            <ExternalLink className="w-4 h-4" />
          </div>
        </button>
      </div>
    </div>
  );
}

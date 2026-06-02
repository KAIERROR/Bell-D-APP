import { useEffect, useState } from 'react';
import { Bar, BarChart, Cell, ResponsiveContainer, XAxis } from 'recharts';
import { CTACard } from '../components/CTACard';

interface GrowthProps {
  userRole: 'normal' | 'developer';
  onBecomeDeveloper: () => void;
  initialTab?: 'usage' | 'developer';
}

export function Growth({ userRole, onBecomeDeveloper, initialTab = 'usage' }: GrowthProps) {
  const [activeTab, setActiveTab] = useState<'usage' | 'developer'>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  return (
    <div className="flex-1 overflow-y-auto bg-[#F7F7F5] pb-20">
      <div className="px-6 pb-6 pt-12">
        <div className="mb-2 inline-flex items-center rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-medium text-[#C2410C]">
          Growth Signals
        </div>
        <h1 className="font-medium text-[#111111]">Growth</h1>
        <p className="mt-1 text-sm text-[#666666]">
          {activeTab === 'usage' ? '看見你如何使用 AI，也看見自己的成長方向。' : '用更清楚的節奏推進你的創作者旅程。'}
        </p>
      </div>

      <div className="mb-6 px-6">
        <div className="flex gap-4 border-b border-[#E5E5E0]">
          <button
            onClick={() => setActiveTab('usage')}
            className={`border-b-2 pb-2 text-sm transition-colors ${
              activeTab === 'usage'
                ? 'border-[#111111] font-medium text-[#111111]'
                : 'border-transparent text-[#666666]'
            }`}
          >
            使用成長
          </button>
          {userRole === 'developer' && (
            <button
              onClick={() => setActiveTab('developer')}
              className={`border-b-2 pb-2 text-sm transition-colors ${
                activeTab === 'developer'
                  ? 'border-[#111111] font-medium text-[#111111]'
                  : 'border-transparent text-[#666666]'
              }`}
            >
              創作者成長
            </button>
          )}
        </div>
      </div>

      {activeTab === 'usage' ? (
        <UsageTab onBecomeDeveloper={onBecomeDeveloper} userRole={userRole} />
      ) : (
        <DeveloperTab />
      )}
    </div>
  );
}

function UsageTab({ onBecomeDeveloper, userRole }: { onBecomeDeveloper: () => void; userRole: 'normal' | 'developer' }) {
  const usageData = [
    { day: '一', hours: 0.5 },
    { day: '二', hours: 0.8 },
    { day: '三', hours: 1.2 },
    { day: '四', hours: 0.6 },
    { day: '五', hours: 1.0 },
    { day: '六', hours: 0.3 },
    { day: '日', hours: 0.1 },
  ];

  const topTools = [
    { name: 'AI 簡報助手', time: '1 小時 20 分', signal: '高效率' },
    { name: '英文口說教練', time: '58 分鐘', signal: '持續使用' },
    { name: '圖片生成器', time: '42 分鐘', signal: '靈感來源' },
  ];

  const usageByCategory = [
    { category: '內容創作', percentage: 35 },
    { category: '生產力', percentage: 30 },
    { category: '學習', percentage: 25 },
    { category: '設計', percentage: 10 },
  ];
  const maxUsagePercentage = Math.max(...usageByCategory.map((item) => item.percentage));
  const highlightedDay = usageData.reduce((best, current) => (current.hours > best.hours ? current : best), usageData[0]).day;

  return (
    <div data-permission="all">
      <div className="mb-8 px-6">
        <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          <div className="mb-2 text-sm text-[#666666]">本週 AI 使用時數</div>
          <div className="text-2xl font-medium text-[#111111]">4 小時 20 分</div>
          <div className="mt-2 inline-flex items-center rounded-full bg-[#FFF4EC] px-2.5 py-1 text-xs font-medium text-[#C2410C]">
            較上週 +12%
          </div>
        </div>
      </div>

      <div className="mb-8 px-6">
        <h2 className="mb-4 font-medium text-[#111111]">你最常使用的工具</h2>
        <div className="rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          {topTools.map((tool, index) => (
            <div
              key={tool.name}
              className={`flex items-center justify-between px-4 py-3 ${index !== topTools.length - 1 ? 'border-b border-[#E5E5E0]' : ''}`}
            >
              <div>
                <div className="text-sm text-[#111111]">{tool.name}</div>
                <div className="mt-1 text-xs text-[#666666]">{tool.signal}</div>
              </div>
              <span className="text-sm font-medium text-[#F97316]">{tool.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8 px-6">
        <h2 className="mb-4 font-medium text-[#111111]">使用分布</h2>
        <div className="space-y-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          {usageByCategory.map((item) => (
            <div key={item.category}>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-sm text-[#111111]">{item.category}</span>
                <span className="text-sm font-medium text-[#111111]">{item.percentage}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#EFEFEA]">
                <div
                  className={`h-full rounded-full ${item.percentage === maxUsagePercentage ? 'bg-[#F97316]' : 'bg-[#111111]'}`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8 px-6">
        <h2 className="mb-4 font-medium text-[#111111]">本週節奏</h2>
        <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={usageData}>
              <XAxis dataKey="day" fontSize={12} stroke="#666666" />
              <Bar dataKey="hours" radius={[6, 6, 0, 0]}>
                {usageData.map((entry) => (
                  <Cell key={entry.day} fill={entry.day === highlightedDay ? '#F97316' : '#D9D9D2'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {userRole === 'normal' && (
        <div className="mb-8 px-6" data-permission="normal-user-only">
          <CTACard
            title="想把你的靈感做成真正的 AI 產品？"
            subtitle="開始發布工具、累積追蹤與成長訊號，讓更多人看見你的作品。"
            buttonText="開始創作者旅程"
            onClick={onBecomeDeveloper}
          />
        </div>
      )}
    </div>
  );
}

function DeveloperTab() {
  const skills = [
    { name: '產品定位', score: 75 },
    { name: '用戶理解', score: 68 },
    { name: '內容表達', score: 82 },
    { name: '上架流程', score: 70 },
    { name: '成長節奏', score: 55 },
  ];
  const skillAverage = skills.reduce((sum, skill) => sum + skill.score, 0) / skills.length;

  const recentFixes = [
    { title: '已修正產品介紹過短的問題', date: '2 小時前' },
    { title: '補齊英文口說教練的封面素材', date: '5 小時前' },
    { title: '更新 AI 簡報助手的說明文案', date: '昨天' },
  ];

  const commonIssues = ['產品價值不夠明確', '上架資訊不足', '成長節奏太久沒有更新'];

  return (
    <div data-permission="developer-only">
      <div className="mb-8 px-6">
        <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          <div className="mb-2 text-sm text-[#666666]">本週創作者節奏</div>
          <div className="space-y-2 text-sm text-[#111111]">
            <div>已更新產品 2 次</div>
            <div>收到 8 則公開互動</div>
            <div>新增 1 個追蹤創作者里程碑</div>
          </div>
          <div className="mt-4 inline-flex items-center rounded-full bg-[#FFF4EC] px-2.5 py-1 text-xs font-medium text-[#C2410C]">
            動能穩定上升
          </div>
        </div>
      </div>

      <div className="mb-8 px-6">
        <h2 className="mb-4 font-medium text-[#111111]">能力成長分布</h2>
        <div className="space-y-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-sm text-[#111111]">{skill.name}</span>
                <span className={`text-sm font-medium ${skill.score > skillAverage ? 'text-[#F97316]' : 'text-[#111111]'}`}>
                  {skill.score}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#EFEFEA]">
                <div
                  className={`h-full rounded-full ${skill.score > skillAverage ? 'bg-[#F97316]' : 'bg-[#111111]'}`}
                  style={{ width: `${skill.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8 px-6">
        <h2 className="mb-4 font-medium text-[#111111]">常見待改善項目</h2>
        <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          <div className="space-y-2">
            {commonIssues.map((issue) => (
              <div key={issue} className="flex items-center gap-2 text-sm text-[#111111]">
                <div className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                {issue}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-8 px-6">
        <h2 className="mb-4 font-medium text-[#111111]">最近優化紀錄</h2>
        <div className="rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
          {recentFixes.map((fix, index) => (
            <div
              key={fix.title}
              className={`px-4 py-3 ${index !== recentFixes.length - 1 ? 'border-b border-[#E5E5E0]' : ''}`}
            >
              <div className="text-[#111111]">{fix.title}</div>
              <div className="mt-1 text-xs text-[#666666]">{fix.date}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-6">
        <button className="w-full rounded-2xl border border-[#FED7AA] bg-[#FFF4EC] p-4 text-left transition-colors hover:bg-[#FFE9D5]">
          <h3 className="mb-1 font-medium text-[#111111]">把你的成長分享到外部平台</h3>
          <p className="text-sm leading-6 text-[#666666]">把最近的成長訊號同步到 IG、Threads 或 LinkedIn。</p>
        </button>
      </div>
    </div>
  );
}

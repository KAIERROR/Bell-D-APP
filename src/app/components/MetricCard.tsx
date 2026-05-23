import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  subtitle?: string;
}

export function MetricCard({ title, value, change, changeType = 'neutral', subtitle }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-[#E6E6DD] p-4">
      <div className="text-sm text-[#A1A1AA] mb-1">{title}</div>
      <div className="flex items-baseline gap-2">
        <div className="text-2xl font-medium text-[#111111]">{value}</div>
        {change && (
          <div
            className={`flex items-center gap-0.5 text-sm ${
              changeType === 'up'
                ? 'text-green-600'
                : changeType === 'down'
                ? 'text-red-600'
                : 'text-[#A1A1AA]'
            }`}
          >
            {changeType === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
            {changeType === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
            <span>{change}</span>
          </div>
        )}
      </div>
      {subtitle && <div className="text-xs text-[#A1A1AA] mt-1">{subtitle}</div>}
    </div>
  );
}

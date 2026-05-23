import { StatusBadge } from './StatusBadge';

interface DeveloperInfoCardProps {
  name: string;
  bio?: string;
  badge?: 'developer' | 'verified' | 'pro';
  publishedApps: number;
  onViewProfile?: () => void;
}

export function DeveloperInfoCard({
  name,
  bio,
  badge = 'developer',
  publishedApps,
  onViewProfile,
}: DeveloperInfoCardProps) {
  const badgeLabelMap = {
    developer: 'BELL 創作者',
    verified: 'Verified Builder',
    pro: 'Pro Creator',
  };

  const badgeVariantMap = {
    developer: 'developer' as const,
    verified: 'developer' as const,
    pro: 'trending' as const,
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
      <div className="mb-3 flex items-start gap-3">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#EFEFEA] text-lg font-medium text-[#111111]">
          {name.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-2">
            <h3 className="font-medium text-[#111111]">{name}</h3>
            <StatusBadge variant={badgeVariantMap[badge]} label={badgeLabelMap[badge]} />
          </div>
          {bio && <p className="mb-2 text-sm leading-6 text-[#666666]">{bio}</p>}
          <p className="text-xs text-[#666666]">已上架 {publishedApps} 個產品</p>
        </div>
      </div>

      {onViewProfile && (
        <button
          onClick={onViewProfile}
          className="w-full rounded-xl border border-[#FED7AA] bg-[#FFF4EC] px-4 py-2.5 text-sm font-medium text-[#C2410C] transition-colors hover:bg-[#FFE9D5]"
        >
          查看創作者主頁
        </button>
      )}
    </div>
  );
}

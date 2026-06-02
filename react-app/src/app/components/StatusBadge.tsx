type BadgeVariant = 'live' | 'review' | 'fix-needed' | 'offline' | 'developer' | 'trending';

interface StatusBadgeProps {
  variant: BadgeVariant;
  label: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  live: 'bg-[#EEF6F0] text-[#2F5D3A] border-[#D7E8DB]',
  review: 'bg-[#F5F5F2] text-[#111111] border-[#E5E5E0]',
  'fix-needed': 'bg-[#FFF4EC] text-[#C2410C] border-[#FED7AA]',
  offline: 'bg-[#F5F5F2] text-[#666666] border-[#E5E5E0]',
  developer: 'bg-[#111111] text-white border-[#111111]',
  trending: 'bg-[#FFF4EC] text-[#C2410C] border-[#FED7AA]',
};

export function StatusBadge({ variant, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${variantStyles[variant]}`}
    >
      {label}
    </span>
  );
}

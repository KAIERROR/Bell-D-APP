import { ArrowRight } from 'lucide-react';

interface AppCardProps {
  name: string;
  description: string;
  category: string;
  icon?: string;
  onView?: () => void;
}

export function AppCard({ name, description, category, icon, onView }: AppCardProps) {
  return (
    <div className="rounded-xl border border-[#E5E5E0] bg-white p-4 transition-colors hover:border-[#111111]">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#EFEFEA]">
          {icon ? (
            <img src={icon} alt={name} className="h-8 w-8 rounded-lg" />
          ) : (
            <span className="text-xl">{name.charAt(0)}</span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium text-[#111111]">{name}</h3>
          <p className="mt-0.5 line-clamp-2 text-sm text-[#666666]">{description}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-[#EFEFEA] px-2 py-0.5 text-xs text-[#111111]">
              {category}
            </span>
          </div>
        </div>
        {onView && (
          <button
            onClick={onView}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#111111] transition-colors hover:bg-[#222222]"
          >
            <ArrowRight className="h-4 w-4 stroke-white" />
          </button>
        )}
      </div>
    </div>
  );
}

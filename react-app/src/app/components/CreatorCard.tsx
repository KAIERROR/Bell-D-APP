import { StatusBadge } from './StatusBadge';
import type { CreatorProfile } from '../data/community';

interface CreatorCardProps {
  creator: CreatorProfile;
  isFollowing: boolean;
  onOpen: () => void;
  onToggleFollow: () => void;
}

export function CreatorCard({
  creator,
  isFollowing,
  onOpen,
  onToggleFollow,
}: CreatorCardProps) {
  return (
    <div
      onClick={onOpen}
      className="w-full cursor-pointer rounded-2xl border border-[#E5E5E0] bg-white p-4 text-left transition-colors hover:border-[#111111]"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EFEFEA] text-lg text-[#111111]">
          {creator.name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <h3 className="truncate text-sm font-medium text-[#111111]">{creator.name}</h3>
            <StatusBadge variant="developer" label={creator.badgeLabel} />
          </div>
          <p className="mb-2 text-sm text-[#666666]">{creator.bio}</p>
          <p className="text-xs text-[#666666]">{creator.publishedApps} apps published</p>
          {creator.recentUpdate && (
            <p className="mt-1 text-xs text-[#666666]">{creator.recentUpdate}</p>
          )}
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <button
          onClick={(event) => {
            event.stopPropagation();
            onToggleFollow();
          }}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            isFollowing
              ? 'border border-[#E5E5E0] bg-[#EFEFEA] text-[#111111] hover:bg-[#E7E7E2]'
              : 'bg-[#111111] text-white hover:bg-[#222222]'
          }`}
        >
          {isFollowing ? '已追蹤' : 'Follow'}
        </button>
      </div>
    </div>
  );
}

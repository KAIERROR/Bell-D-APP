import { Compass } from 'lucide-react';
import { CreatorCard } from '../components/CreatorCard';
import { PageHeader } from '../components/PageHeader';
import type { CreatorProfile } from '../data/community';

interface FollowingCreatorsProps {
  creators: CreatorProfile[];
  followedIds: string[];
  onBack: () => void;
  onOpenCreator: (creatorId: string) => void;
  onToggleFollow: (creatorId: string) => void;
  onExploreCreators: () => void;
}

export function FollowingCreators({
  creators,
  followedIds,
  onBack,
  onOpenCreator,
  onToggleFollow,
  onExploreCreators,
}: FollowingCreatorsProps) {
  const isEmpty = creators.length === 0;

  return (
    <div className="fixed inset-0 flex flex-col bg-[#F7F7F5]">
      <PageHeader title="已追蹤的創作者" onBack={onBack} />

      <div className="flex-1 overflow-y-auto px-6 pb-8">
        {isEmpty ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#EFEFEA]">
              <Compass className="h-7 w-7 stroke-[#111111]" />
            </div>
            <h2 className="mb-2 text-lg font-medium text-[#111111]">
              你還沒有追蹤任何創作者
            </h2>
            <p className="mb-6 max-w-[280px] text-sm leading-6 text-[#666666]">
              去探索你喜歡的 AI 工具與創作者，追蹤後就能在這裡查看他們的最新動態。
            </p>
            <button
              onClick={onExploreCreators}
              className="rounded-xl bg-[#111111] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#222222]"
            >
              探索創作者
            </button>
          </div>
        ) : (
          <section className="space-y-3 pb-6">
            <div className="pb-2">
              <p className="text-sm text-[#666666]">
                目前追蹤 {followedIds.length} 位公開創作者，僅顯示公開資料與上架內容。
              </p>
            </div>
            {creators.map((creator) => (
              <CreatorCard
                key={creator.id}
                creator={creator}
                isFollowing={followedIds.includes(creator.id)}
                onOpen={() => onOpenCreator(creator.id)}
                onToggleFollow={() => onToggleFollow(creator.id)}
              />
            ))}
          </section>
        )}
      </div>
    </div>
  );
}

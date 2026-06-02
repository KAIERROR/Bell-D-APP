import { StatusBadge } from './StatusBadge';
import type { CreatorProfile, NotificationItem } from '../data/community';

interface NotificationCardProps {
  item: NotificationItem;
  creator?: CreatorProfile;
  onOpen: () => void;
  onOpenCreator?: () => void;
}

const badgeVariantMap = {
  新品: 'trending',
  更新: 'review',
  里程碑: 'fix-needed',
} as const;

export function NotificationCard({
  item,
  creator,
  onOpen,
  onOpenCreator,
}: NotificationCardProps) {
  const avatarLabel = creator?.name?.charAt(0) ?? 'B';

  return (
    <div
      onClick={onOpen}
      className="w-full cursor-pointer rounded-2xl border border-[#E5E5E0] bg-white p-4 text-left transition-colors hover:border-[#111111]"
    >
      <div className="flex items-start gap-3">
        <button
          onClick={(event) => {
            event.stopPropagation();
            onOpenCreator?.();
          }}
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#EFEFEA] text-sm text-[#111111]"
          disabled={!onOpenCreator}
        >
          {avatarLabel}
        </button>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-start justify-between gap-3">
            <div className="min-w-0">
              {creator && onOpenCreator ? (
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    onOpenCreator();
                  }}
                  className="truncate text-sm font-medium text-[#111111]"
                >
                  {creator.name}
                </button>
              ) : (
                <div className="text-sm font-medium text-[#111111]">BELL AI</div>
              )}
              <h3 className="mt-1 text-sm font-medium text-[#111111]">{item.title}</h3>
            </div>
            <div className="flex items-center gap-2">
              {item.unread && <span className="h-2 w-2 rounded-full bg-[#F97316]" />}
              <span className="whitespace-nowrap text-xs text-[#666666]">{item.timestamp}</span>
            </div>
          </div>
          <p className="text-sm text-[#666666]">{item.description}</p>
          {item.badge && (
            <div className="mt-3">
              <StatusBadge variant={badgeVariantMap[item.badge]} label={item.badge} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

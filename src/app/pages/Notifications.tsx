import { useMemo, useState } from 'react';
import { NotificationCard } from '../components/NotificationCard';
import { PageHeader } from '../components/PageHeader';
import type { CreatorProfile, NotificationItem } from '../data/community';

type NotificationsTab = 'all' | 'following' | 'system';

interface NotificationsProps {
  followedCreators: CreatorProfile[];
  allItems: NotificationItem[];
  followingItems: NotificationItem[];
  systemItems: NotificationItem[];
  onBack: () => void;
  onOpenNotification: (item: NotificationItem) => void;
  onOpenCreator: (creatorId: string) => void;
}

export function Notifications({
  followedCreators,
  allItems,
  followingItems,
  systemItems,
  onBack,
  onOpenNotification,
  onOpenCreator,
}: NotificationsProps) {
  const [activeTab, setActiveTab] = useState<NotificationsTab>('all');

  const creatorMap = useMemo(
    () => Object.fromEntries(followedCreators.map((creator) => [creator.id, creator])),
    [followedCreators],
  );

  const currentItems =
    activeTab === 'following'
      ? followingItems
      : activeTab === 'system'
        ? systemItems
        : allItems;

  const tabs: Array<{ id: NotificationsTab; label: string }> = [
    { id: 'all', label: '全部' },
    { id: 'following', label: '追蹤中' },
    { id: 'system', label: '系統' },
  ];

  return (
    <div className="fixed inset-0 flex flex-col bg-[#F7F7F5]">
      <PageHeader title="最新消息" onBack={onBack} />

      <div className="px-6 pb-4">
        <div className="flex rounded-full border border-[#E5E5E0] bg-white p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 rounded-full px-3 py-2 text-sm transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#EFEFEA] text-[#111111]'
                  : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-8">
        {currentItems.length === 0 ? (
          <div className="flex h-full items-center justify-center text-center">
            <div>
              <h2 className="mb-2 text-lg font-medium text-[#111111]">目前沒有新的消息</h2>
              <p className="max-w-[280px] text-sm leading-6 text-[#666666]">
                你追蹤的創作者更新與系統通知整理後都會出現在這裡，保持精簡，不做資訊爆炸的動態牆。
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {currentItems.map((item) => (
              <NotificationCard
                key={item.id}
                item={item}
                creator={item.creatorId ? creatorMap[item.creatorId] : undefined}
                onOpen={() => onOpenNotification(item)}
                onOpenCreator={
                  item.creatorId && creatorMap[item.creatorId]
                    ? () => onOpenCreator(item.creatorId)
                    : undefined
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

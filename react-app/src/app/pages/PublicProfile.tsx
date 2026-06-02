import { ExternalLink, Star } from 'lucide-react';
import { AppCard } from '../components/AppCard';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import type { CreatorProfile } from '../data/community';

interface PublicProfileProps {
  userType: 'normal' | 'developer';
  onBack: () => void;
  profile?: CreatorProfile;
  isFollowing?: boolean;
  onToggleFollow?: () => void;
  onViewApp?: (appId: string) => void;
}

export function PublicProfile({
  userType,
  onBack,
  profile,
  isFollowing = false,
  onToggleFollow,
  onViewApp,
}: PublicProfileProps) {
  const userProfile = profile ?? {
    id: 'fallback',
    name: 'Sarah Chen',
    badgeLabel: 'BELL 創作者',
    bio: '專注打造讓更多人真正用得起來、看得懂、也願意分享的 AI 工具。',
    followers: '1.2K',
    publishedApps: 3,
    totalUsers: '8K+',
    rating: 4.9,
    recentUpdate: '最近更新：英文口說教練新增新的對話練習模式',
    featuredApp: '英文口說教練',
    links: ['Website', 'LinkedIn'],
    publishedMiniApps: [],
    developerLogs: [],
  };

  const publicCollections = [
    { name: '我常用的 AI 工具', count: 8 },
    { name: '值得推薦的學習工具', count: 6 },
  ];

  const skillSnapshot = [
    { skill: '產品定位', level: 85 },
    { skill: 'UX 設計', level: 78 },
    { skill: 'Prompt 設計', level: 92 },
    { skill: '流程規劃', level: 70 },
    { skill: '成長溝通', level: 65 },
  ];
  const skillAverage = skillSnapshot.reduce((sum, item) => sum + item.level, 0) / skillSnapshot.length;

  return (
    <div className="fixed inset-0 flex flex-col bg-[#F7F7F5]">
      <PageHeader title="創作者主頁" onBack={onBack} />

      <div className="flex-1 overflow-y-auto pb-20">
        <div className="mb-8 px-6">
          <div className="mb-4 flex items-start gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EFEFEA] text-2xl font-medium text-[#111111]">
              {userProfile.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="mb-2 inline-flex rounded-full bg-[#FFF4EC] px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
                Creator Spotlight
              </div>
              <h1 className="mb-2 font-medium text-[#111111]">{userProfile.name}</h1>
              <StatusBadge
                variant={userType === 'developer' ? 'developer' : 'offline'}
                label={userType === 'developer' ? userProfile.badgeLabel : 'AI 探索者'}
              />
              {userType === 'developer' && onToggleFollow && (
                <div className="mt-4">
                  <button
                    onClick={onToggleFollow}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isFollowing
                        ? 'border border-[#E5E5E0] bg-[#EFEFEA] text-[#111111] hover:bg-[#E7E7E2]'
                        : 'bg-[#F97316] text-white hover:bg-[#EA580C]'
                    }`}
                  >
                    {isFollowing ? '已追蹤' : '追蹤創作者'}
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="mb-3 text-sm leading-6 text-[#111111]">{userProfile.bio}</p>

          <div className="mb-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
            <div className="mb-2 text-xs text-[#666666]">最近公開更新</div>
            <div className="text-sm font-medium text-[#111111]">{userProfile.recentUpdate}</div>
          </div>

          <div className="flex gap-3">
            {userProfile.links.map((link) => (
              <button
                key={link}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-[0_8px_20px_rgba(17,17,17,0.04)]"
                aria-label={link}
              >
                <ExternalLink className="h-4 w-4 stroke-[#666666]" />
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 px-6">
          <div className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
            <div className={`grid gap-4 ${userType === 'developer' ? 'grid-cols-4' : 'grid-cols-3'}`}>
              {userType === 'developer' ? (
                <>
                  <div className="text-center">
                    <div className="font-medium text-[#111111]">{userProfile.publishedApps}</div>
                    <div className="text-xs text-[#666666]">已上架產品</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-[#111111]">{userProfile.followers}</div>
                    <div className="text-xs text-[#666666]">粉絲</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-[#F97316]">{userProfile.totalUsers}</div>
                    <div className="text-xs text-[#666666]">累積使用者</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 font-medium text-[#111111]">
                      <Star className="h-3 w-3 fill-[#F59E0B] stroke-[#F59E0B]" />
                      {userProfile.rating}
                    </div>
                    <div className="text-xs text-[#666666]">評分</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center">
                    <div className="font-medium text-[#111111]">24</div>
                    <div className="text-xs text-[#666666]">已下載工具</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-[#F97316]">12</div>
                    <div className="text-xs text-[#666666]">收藏</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-[#111111]">8</div>
                    <div className="text-xs text-[#666666]">評論</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {userType === 'developer' ? (
          <>
            <div className="mb-8 px-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-medium text-[#111111]">已上架的 Mini Apps</h2>
                <span className="text-xs text-[#666666]">{userProfile.featuredApp}</span>
              </div>
              <div className="space-y-3">
                {userProfile.publishedMiniApps.map((app) => (
                  <AppCard
                    key={app.id}
                    name={app.name}
                    description={app.description}
                    category={app.category}
                    onView={() => onViewApp?.(app.id)}
                  />
                ))}
              </div>
            </div>

            <div className="mb-8 px-6">
              <h2 className="mb-4 font-medium text-[#111111]">精選開發紀錄</h2>
              <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
                {userProfile.developerLogs.map((log, index) => (
                  <div
                    key={log.title}
                    className={`px-4 py-3 ${index !== userProfile.developerLogs.length - 1 ? 'border-b border-[#E5E5E0]' : ''}`}
                  >
                    <div className="mb-1 flex items-start justify-between gap-3">
                      <h3 className="text-sm font-medium text-[#111111]">{log.title}</h3>
                      <StatusBadge
                        variant={log.type === 'Security' ? 'fix-needed' : 'review'}
                        label={log.type === 'Security' ? '優化' : log.type === 'Update' ? '更新' : '進展'}
                      />
                    </div>
                    <p className="text-xs text-[#666666]">{log.date}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8 px-6">
              <h2 className="mb-4 font-medium text-[#111111]">能力快照</h2>
              <div className="space-y-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)]">
                {skillSnapshot.map((item) => (
                  <div key={item.skill}>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-sm text-[#111111]">{item.skill}</span>
                      <span className={`text-xs font-medium ${item.level > skillAverage ? 'text-[#F97316]' : 'text-[#111111]'}`}>
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#EFEFEA]">
                      <div
                        className={`h-full rounded-full ${item.level > skillAverage ? 'bg-[#F97316]' : 'bg-[#111111]'}`}
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="mb-8 px-6">
              <h2 className="mb-4 font-medium text-[#111111]">公開收藏</h2>
              <div className="space-y-3">
                {publicCollections.map((collection) => (
                  <div
                    key={collection.name}
                    className="rounded-2xl border border-[#E5E5E0] bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.04)] transition-colors hover:border-[#F97316]"
                  >
                    <h3 className="mb-1 font-medium text-[#111111]">{collection.name}</h3>
                    <p className="text-xs text-[#666666]">{collection.count} 個工具</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6">
              <h2 className="mb-4 font-medium text-[#111111]">最近評價</h2>
              <div className="py-8 text-center text-sm text-[#666666]">目前沒有公開評價內容</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

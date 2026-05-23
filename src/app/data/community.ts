export interface CreatorProfile {
  id: string;
  name: string;
  badgeLabel: string;
  bio: string;
  followers: string;
  publishedApps: number;
  totalUsers: string;
  rating: number;
  recentUpdate?: string;
  featuredApp?: string;
  links: string[];
  publishedMiniApps: Array<{
    id: string;
    name: string;
    description: string;
    category: string;
  }>;
  developerLogs: Array<{
    title: string;
    date: string;
    type: 'Growth' | 'Update' | 'Security';
  }>;
}

export interface NotificationItem {
  id: string;
  scope: 'following' | 'system';
  type: 'launch' | 'update' | 'milestone' | 'log' | 'system';
  creatorId?: string;
  title: string;
  description: string;
  timestamp: string;
  sortOrder: number;
  badge?: '新品' | '更新' | '里程碑';
  unread?: boolean;
  target:
    | { kind: 'mini-app'; appId: string }
    | { kind: 'creator'; creatorId: string }
    | { kind: 'search-creators' };
}

export const creatorProfiles: CreatorProfile[] = [
  {
    id: 'kai-studio',
    name: 'Kai Studio',
    badgeLabel: '已驗證創作者',
    bio: '為創作者打造簡單好用的 AI 工具。',
    followers: '1.8K',
    publishedApps: 5,
    totalUsers: '10K+',
    rating: 4.8,
    recentUpdate: '最近更新：AI 簡報助手',
    featuredApp: 'AI 簡報助手',
    links: ['網站', 'X', 'GitHub'],
    publishedMiniApps: [
      {
        id: 'ai-presentation-assistant',
        name: 'AI 簡報助手',
        description: '用更少時間整理內容、產生大綱與講稿。',
        category: '生產力',
      },
      {
        id: 'ai-interview-coach',
        name: 'AI 面試助手',
        description: '模擬問答、整理回答與追蹤練習重點。',
        category: '職涯',
      },
      {
        id: 'creator-caption-kit',
        name: '創作者文案工具',
        description: '快速生成多版本貼文與 CTA。',
        category: '內容創作',
      },
    ],
    developerLogs: [
      { title: '完成安全設定優化', date: '今天', type: 'Security' },
      { title: '上線新的對話模板', date: '昨天', type: 'Update' },
      { title: 'AI 簡報助手突破 10K 使用者', date: '3 天前', type: 'Growth' },
    ],
  },
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    badgeLabel: 'BELL 創作者',
    bio: '打造適合日常練習、節奏安靜的學習工具。',
    followers: '1.2K',
    publishedApps: 3,
    totalUsers: '8K+',
    rating: 4.9,
    recentUpdate: '最近更新：英文練習工具新增對話模式',
    featuredApp: '英文練習工具',
    links: ['網站', 'LinkedIn'],
    publishedMiniApps: [
      {
        id: 'english-practice-tool',
        name: '英文練習工具',
        description: '透過情境對話與回饋提升口說練習效率。',
        category: '教育',
      },
      {
        id: 'study-planner-ai',
        name: '學習計畫助手',
        description: '整理讀書節奏、拆解學習目標與提醒進度。',
        category: '教育',
      },
    ],
    developerLogs: [
      { title: '新增對話練習模式', date: '2 小時前', type: 'Update' },
      { title: '完成首頁結構微調', date: '昨天', type: 'Update' },
      { title: '英文練習工具獲得 4.9 評分', date: '1 週前', type: 'Growth' },
    ],
  },
  {
    id: 'alex-kim',
    name: 'Alex Kim',
    badgeLabel: '已驗證創作者',
    bio: '用簡單流程打造實用的視覺 AI 產品。',
    followers: '2.4K',
    publishedApps: 4,
    totalUsers: '10K+',
    rating: 4.7,
    recentUpdate: '最近更新：圖片生成器突破 10K 使用者',
    featuredApp: '圖片生成器',
    links: ['網站', 'X'],
    publishedMiniApps: [
      {
        id: 'image-generator',
        name: '圖片生成器',
        description: '快速產生風格一致的視覺素材。',
        category: '設計',
      },
      {
        id: 'thumbnail-lab',
        name: '縮圖工作台',
        description: '針對內容創作者整理標題與縮圖變體。',
        category: '內容創作',
      },
    ],
    developerLogs: [
      { title: '圖片生成器突破 10K 使用者', date: '昨天', type: 'Growth' },
      { title: '新增批次輸出能力', date: '4 天前', type: 'Update' },
    ],
  },
  {
    id: 'maya-lin',
    name: 'Maya Lin',
    badgeLabel: 'BELL 創作者',
    bio: '為小型團隊推出實用、可落地的 AI 工作流。',
    followers: '860',
    publishedApps: 2,
    totalUsers: '3K+',
    rating: 4.6,
    recentUpdate: '最近更新：客服摘要工具更新分類邏輯',
    featuredApp: '客服摘要工具',
    links: ['網站'],
    publishedMiniApps: [
      {
        id: 'support-summary-tool',
        name: '客服摘要工具',
        description: '整理對話摘要、重點與回覆建議。',
        category: '客服',
      },
    ],
    developerLogs: [
      { title: '更新分類邏輯', date: '3 天前', type: 'Update' },
      { title: '客服摘要工具穩定上線', date: '1 週前', type: 'Growth' },
    ],
  },
];

export const communityNotifications: NotificationItem[] = [
  {
    id: 'n1',
    scope: 'following',
    type: 'launch',
    creatorId: 'kai-studio',
    title: 'Kai Studio 發布了新產品「AI 面試助手」',
    description: '主打情境模擬與回答整理，適合非工程背景使用者。',
    timestamp: '2 小時前',
    sortOrder: 1,
    badge: '新品',
    unread: true,
    target: { kind: 'mini-app', appId: 'ai-interview-coach' },
  },
  {
    id: 'n2',
    scope: 'following',
    type: 'update',
    creatorId: 'sarah-chen',
    title: 'Sarah Chen 更新了「英文練習工具」',
    description: '新增新的對話練習模式，回饋更聚焦日常口說。',
    timestamp: '今天',
    sortOrder: 2,
    badge: '更新',
    unread: true,
    target: { kind: 'mini-app', appId: 'english-practice-tool' },
  },
  {
    id: 'n3',
    scope: 'following',
    type: 'milestone',
    creatorId: 'alex-kim',
    title: 'Alex Kim 的「圖片生成器」突破 10K 使用者',
    description: '里程碑來自公開上線產品，不含敏感營運細節。',
    timestamp: '昨天',
    sortOrder: 3,
    badge: '里程碑',
    target: { kind: 'creator', creatorId: 'alex-kim' },
  },
  {
    id: 'n4',
    scope: 'following',
    type: 'log',
    creatorId: 'kai-studio',
    title: 'Kai Studio 發布了一則新的開發紀錄',
    description: '完成安全設定優化，讓產品體驗更穩定。',
    timestamp: '昨天',
    sortOrder: 4,
    target: { kind: 'creator', creatorId: 'kai-studio' },
  },
  {
    id: 'n5',
    scope: 'system',
    type: 'system',
    title: '你加入桌面的工具有更新',
    description: '可前往工具頁查看更新後版本。',
    timestamp: '1 小時前',
    sortOrder: 5,
    unread: true,
    target: { kind: 'mini-app', appId: 'ai-presentation-assistant' },
  },
  {
    id: 'n6',
    scope: 'system',
    type: 'system',
    title: '你的收藏中有新版本',
    description: '我們已替你整理重要更新，避免資訊過載。',
    timestamp: '今天',
    sortOrder: 6,
    target: { kind: 'mini-app', appId: 'english-practice-tool' },
  },
  {
    id: 'n7',
    scope: 'system',
    type: 'system',
    title: '新推薦工具上線',
    description: '你常看的生產力類別有新的上架工具。',
    timestamp: '昨天',
    sortOrder: 7,
    target: { kind: 'mini-app', appId: 'support-summary-tool' },
  },
  {
    id: 'n8',
    scope: 'system',
    type: 'system',
    title: '訂閱提醒',
    description: '你的付費方案將在 3 天後續期。',
    timestamp: '昨天',
    sortOrder: 8,
    target: { kind: 'creator', creatorId: 'kai-studio' },
  },
];

export const defaultFollowedCreatorIds = ['kai-studio', 'sarah-chen', 'alex-kim'];

export function getCreatorById(id: string) {
  return creatorProfiles.find((creator) => creator.id === id);
}

export function getFollowedCreators(followedIds: string[]) {
  return creatorProfiles.filter((creator) => followedIds.includes(creator.id));
}

export function getFollowingNotifications(followedIds: string[]) {
  return communityNotifications.filter(
    (item) => item.scope === 'following' && item.creatorId && followedIds.includes(item.creatorId),
  );
}

export function getSystemNotifications() {
  return communityNotifications.filter((item) => item.scope === 'system');
}

export function getAllNotifications(followedIds: string[]) {
  return [...getFollowingNotifications(followedIds), ...getSystemNotifications()].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
}

export function getUnreadNotificationCount(followedIds: string[]) {
  return getAllNotifications(followedIds).filter((item) => item.unread).length;
}

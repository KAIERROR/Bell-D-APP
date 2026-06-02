/// Mock community data — ported 1:1 from
/// `react-app/src/app/data/community.ts`.
///
/// TODO(real-data): replace static lists with a repository
/// (e.g. `CommunityRepository`) that fetches from a backend
/// API or local cache. Keep the model classes below stable.
library;

class CreatorProfile {
  final String id;
  final String name;
  final String badgeLabel;
  final String bio;
  final String followers;
  final int publishedApps;
  final String totalUsers;
  final double rating;
  final String? recentUpdate;
  final String? featuredApp;
  final List<String> links;
  final List<PublishedMiniApp> publishedMiniApps;
  final List<DeveloperLogEntry> developerLogs;

  const CreatorProfile({
    required this.id,
    required this.name,
    required this.badgeLabel,
    required this.bio,
    required this.followers,
    required this.publishedApps,
    required this.totalUsers,
    required this.rating,
    this.recentUpdate,
    this.featuredApp,
    required this.links,
    required this.publishedMiniApps,
    required this.developerLogs,
  });
}

class PublishedMiniApp {
  final String id;
  final String name;
  final String description;
  final String category;
  const PublishedMiniApp({
    required this.id,
    required this.name,
    required this.description,
    required this.category,
  });
}

enum DeveloperLogType { growth, update, security }

class DeveloperLogEntry {
  final String title;
  final String date;
  final DeveloperLogType type;
  const DeveloperLogEntry({required this.title, required this.date, required this.type});
}

enum NotificationScope { following, system }

enum NotificationKind { launch, update, milestone, log, system }

enum NotificationBadge { newProduct, update, milestone }

sealed class NotificationTarget {
  const NotificationTarget();
}

class MiniAppTarget extends NotificationTarget {
  final String appId;
  const MiniAppTarget(this.appId);
}

class CreatorTarget extends NotificationTarget {
  final String creatorId;
  const CreatorTarget(this.creatorId);
}

class SearchCreatorsTarget extends NotificationTarget {
  const SearchCreatorsTarget();
}

class NotificationItem {
  final String id;
  final NotificationScope scope;
  final NotificationKind type;
  final String? creatorId;
  final String title;
  final String description;
  final String timestamp;
  final int sortOrder;
  final NotificationBadge? badge;
  final bool unread;
  final NotificationTarget target;

  const NotificationItem({
    required this.id,
    required this.scope,
    required this.type,
    this.creatorId,
    required this.title,
    required this.description,
    required this.timestamp,
    required this.sortOrder,
    this.badge,
    this.unread = false,
    required this.target,
  });
}

const List<CreatorProfile> creatorProfiles = [
  CreatorProfile(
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
      PublishedMiniApp(id: 'ai-presentation-assistant', name: 'AI 簡報助手', description: '用更少時間整理內容、產生大綱與講稿。', category: '生產力'),
      PublishedMiniApp(id: 'ai-interview-coach', name: 'AI 面試助手', description: '模擬問答、整理回答與追蹤練習重點。', category: '職涯'),
      PublishedMiniApp(id: 'creator-caption-kit', name: '創作者文案工具', description: '快速生成多版本貼文與 CTA。', category: '內容創作'),
    ],
    developerLogs: [
      DeveloperLogEntry(title: '完成安全設定優化', date: '今天', type: DeveloperLogType.security),
      DeveloperLogEntry(title: '上線新的對話模板', date: '昨天', type: DeveloperLogType.update),
      DeveloperLogEntry(title: 'AI 簡報助手突破 10K 使用者', date: '3 天前', type: DeveloperLogType.growth),
    ],
  ),
  CreatorProfile(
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
      PublishedMiniApp(id: 'english-practice-tool', name: '英文練習工具', description: '透過情境對話與回饋提升口說練習效率。', category: '教育'),
      PublishedMiniApp(id: 'study-planner-ai', name: '學習計畫助手', description: '整理讀書節奏、拆解學習目標與提醒進度。', category: '教育'),
    ],
    developerLogs: [
      DeveloperLogEntry(title: '新增對話練習模式', date: '2 小時前', type: DeveloperLogType.update),
      DeveloperLogEntry(title: '完成首頁結構微調', date: '昨天', type: DeveloperLogType.update),
      DeveloperLogEntry(title: '英文練習工具獲得 4.9 評分', date: '1 週前', type: DeveloperLogType.growth),
    ],
  ),
  CreatorProfile(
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
      PublishedMiniApp(id: 'image-generator', name: '圖片生成器', description: '快速產生風格一致的視覺素材。', category: '設計'),
      PublishedMiniApp(id: 'thumbnail-lab', name: '縮圖工作台', description: '針對內容創作者整理標題與縮圖變體。', category: '內容創作'),
    ],
    developerLogs: [
      DeveloperLogEntry(title: '圖片生成器突破 10K 使用者', date: '昨天', type: DeveloperLogType.growth),
      DeveloperLogEntry(title: '新增批次輸出能力', date: '4 天前', type: DeveloperLogType.update),
    ],
  ),
  CreatorProfile(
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
      PublishedMiniApp(id: 'support-summary-tool', name: '客服摘要工具', description: '整理對話摘要、重點與回覆建議。', category: '客服'),
    ],
    developerLogs: [
      DeveloperLogEntry(title: '更新分類邏輯', date: '3 天前', type: DeveloperLogType.update),
      DeveloperLogEntry(title: '客服摘要工具穩定上線', date: '1 週前', type: DeveloperLogType.growth),
    ],
  ),
];

const List<NotificationItem> communityNotifications = [
  NotificationItem(id: 'n1', scope: NotificationScope.following, type: NotificationKind.launch, creatorId: 'kai-studio', title: 'Kai Studio 發布了新產品「AI 面試助手」', description: '主打情境模擬與回答整理，適合非工程背景使用者。', timestamp: '2 小時前', sortOrder: 1, badge: NotificationBadge.newProduct, unread: true, target: MiniAppTarget('ai-interview-coach')),
  NotificationItem(id: 'n2', scope: NotificationScope.following, type: NotificationKind.update, creatorId: 'sarah-chen', title: 'Sarah Chen 更新了「英文練習工具」', description: '新增新的對話練習模式，回饋更聚焦日常口說。', timestamp: '今天', sortOrder: 2, badge: NotificationBadge.update, unread: true, target: MiniAppTarget('english-practice-tool')),
  NotificationItem(id: 'n3', scope: NotificationScope.following, type: NotificationKind.milestone, creatorId: 'alex-kim', title: 'Alex Kim 的「圖片生成器」突破 10K 使用者', description: '里程碑來自公開上線產品，不含敏感營運細節。', timestamp: '昨天', sortOrder: 3, badge: NotificationBadge.milestone, target: CreatorTarget('alex-kim')),
  NotificationItem(id: 'n4', scope: NotificationScope.following, type: NotificationKind.log, creatorId: 'kai-studio', title: 'Kai Studio 發布了一則新的開發紀錄', description: '完成安全設定優化，讓產品體驗更穩定。', timestamp: '昨天', sortOrder: 4, target: CreatorTarget('kai-studio')),
  NotificationItem(id: 'n5', scope: NotificationScope.system, type: NotificationKind.system, title: '你加入桌面的工具有更新', description: '可前往工具頁查看更新後版本。', timestamp: '1 小時前', sortOrder: 5, unread: true, target: MiniAppTarget('ai-presentation-assistant')),
  NotificationItem(id: 'n6', scope: NotificationScope.system, type: NotificationKind.system, title: '你的收藏中有新版本', description: '我們已替你整理重要更新，避免資訊過載。', timestamp: '今天', sortOrder: 6, target: MiniAppTarget('english-practice-tool')),
  NotificationItem(id: 'n7', scope: NotificationScope.system, type: NotificationKind.system, title: '新推薦工具上線', description: '你常看的生產力類別有新的上架工具。', timestamp: '昨天', sortOrder: 7, target: MiniAppTarget('support-summary-tool')),
  NotificationItem(id: 'n8', scope: NotificationScope.system, type: NotificationKind.system, title: '訂閱提醒', description: '你的付費方案將在 3 天後續期。', timestamp: '昨天', sortOrder: 8, target: CreatorTarget('kai-studio')),
];

const List<String> defaultFollowedCreatorIds = ['kai-studio', 'sarah-chen', 'alex-kim'];

CreatorProfile? getCreatorById(String id) {
  for (final c in creatorProfiles) {
    if (c.id == id) return c;
  }
  return null;
}

List<CreatorProfile> getFollowedCreators(List<String> ids) =>
    creatorProfiles.where((c) => ids.contains(c.id)).toList();

List<NotificationItem> getFollowingNotifications(List<String> ids) =>
    communityNotifications
        .where((n) => n.scope == NotificationScope.following && n.creatorId != null && ids.contains(n.creatorId))
        .toList();

List<NotificationItem> getSystemNotifications() =>
    communityNotifications.where((n) => n.scope == NotificationScope.system).toList();

List<NotificationItem> getAllNotifications(List<String> ids) {
  final list = [...getFollowingNotifications(ids), ...getSystemNotifications()];
  list.sort((a, b) => a.sortOrder.compareTo(b.sortOrder));
  return list;
}

int getUnreadNotificationCount(List<String> ids) =>
    getAllNotifications(ids).where((n) => n.unread).length;

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../data/app_state.dart';
import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/primitives.dart';
import '../widgets/sections.dart';

/// Home — ported from `react-app/src/app/pages/Home.tsx`.
/// Includes hero, creator spotlight, trending builders, ranking board,
/// product picks, and activity feed.
class HomePage extends ConsumerStatefulWidget {
  const HomePage({super.key});
  @override
  ConsumerState<HomePage> createState() => _HomePageState();
}

class _HomePageState extends ConsumerState<HomePage> {
  String _activeRanking = 'fastest-growing';

  static const _creatorSpotlight = (
    name: 'Kai Studio',
    role: '本週焦點創作者',
    statement: '簡單的 AI 產品，快速的成長節奏，乾淨的執行力。',
    followers: '12.8K',
    weeklyGrowth: '+28%',
    launched: '本週已推出 2 個新動作',
    featuredApp: 'AI 簡報助手',
  );

  static const _trending = [
    (
      id: 'kai-studio',
      name: 'Kai Studio',
      handle: '@kaistudio',
      vibe: '為創作者打造簡單、直接、好理解的 AI 工具。',
      followers: '12.8K',
      growth: '+28%',
      socialProof: '本週有 1.8K 人加入關注',
      badge: '熱門',
      featuredApp: 'AI 簡報助手',
    ),
    (
      id: 'sarah-chen',
      name: 'Sarah Chen',
      handle: '@sarahbuilds',
      vibe: '把學習型產品做得更安靜、更好用，也更容易養成習慣。',
      followers: '9.4K',
      growth: '+21%',
      socialProof: '教育類分享度最高',
      badge: '最多分享',
      featuredApp: '英文練習工具',
    ),
    (
      id: 'alex-kim',
      name: 'Alex Kim',
      handle: '@alexkim',
      vibe: '把視覺 AI 變成每天都會回來用的產品工作流。',
      followers: '11.1K',
      growth: '+18%',
      socialProof: '突破 10K 使用者',
      badge: '上升中',
      featuredApp: '圖片生成器',
    ),
  ];

  static const _rankingModes = [
    ('fastest-growing', '成長最快'),
    ('most-downloaded', '下載最多'),
    ('content-tools', '內容創作'),
    ('build-without-coding', '不用寫程式'),
    ('trending-week', '本週熱門'),
  ];

  static const Map<String, List<({String rank, String appId, String title, String creator, String metric, String descriptor})>> _rankingBoards = {
    'fastest-growing': [
      (rank: '01', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '+28%', descriptor: '本週追蹤成長'),
      (rank: '02', appId: 'image-generator', title: '圖片生成器', creator: 'Alex Kim', metric: '+18%', descriptor: '本週使用成長'),
      (rank: '03', appId: 'english-practice-tool', title: '英文練習工具', creator: 'Sarah Chen', metric: '+16%', descriptor: '本週回訪成長'),
    ],
    'most-downloaded': [
      (rank: '01', appId: 'image-generator', title: '圖片生成器', creator: 'Alex Kim', metric: '15K', descriptor: '本週下載'),
      (rank: '02', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '12K', descriptor: '本週下載'),
      (rank: '03', appId: 'english-practice-tool', title: '英文練習工具', creator: 'Sarah Chen', metric: '8K', descriptor: '本週下載'),
    ],
    'content-tools': [
      (rank: '01', appId: 'creator-caption-kit', title: '創作者文案包', creator: 'Kai Studio', metric: '4.9', descriptor: '內容創作'),
      (rank: '02', appId: 'image-generator', title: '圖片生成器', creator: 'Alex Kim', metric: '4.8', descriptor: '視覺內容'),
      (rank: '03', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '4.8', descriptor: '提案內容'),
    ],
    'build-without-coding': [
      (rank: '01', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '起步', descriptor: '先做第一版'),
      (rank: '02', appId: 'support-summary-tool', title: '客服摘要工具', creator: 'Maya Lin', metric: '推薦', descriptor: '流程自動化'),
      (rank: '03', appId: 'english-practice-tool', title: '英文練習工具', creator: 'Sarah Chen', metric: '靈感', descriptor: '互動體驗'),
    ],
    'trending-week': [
      (rank: '01', appId: 'ai-presentation-assistant', title: 'AI 簡報助手', creator: 'Kai Studio', metric: '1.8K', descriptor: '加入關注'),
      (rank: '02', appId: 'english-practice-tool', title: '英文練習工具', creator: 'Sarah Chen', metric: '1.5K', descriptor: '加入關注'),
      (rank: '03', appId: 'image-generator', title: '圖片生成器', creator: 'Alex Kim', metric: '1.2K', descriptor: '加入關注'),
    ],
  };

  static const _activityFeed = [
    (eyebrow: '創作者發佈', title: 'Kai Studio 又推出了一個新的創作者工作流。', description: 'AI 簡報助手被持續關注，是因為問題清楚、價值明確，而且一看就知道會怎麼用。'),
    (eyebrow: '成長訊號', title: 'Sarah Chen 的產品正在慢慢變成每日習慣。', description: '新的對話模式不只是提高點擊，而是把使用者帶回來持續練習。'),
    (eyebrow: '動能累積', title: 'Alex Kim 把視覺 AI 做成了可重複回來使用的產品循環。', description: '創作者會收藏、會分享，也會因為工作流順手而持續回訪。'),
  ];

  @override
  Widget build(BuildContext context) {
    final unread = ref.watch(unreadNotificationsCountProvider);
    final ranking = _rankingBoards[_activeRanking]!;

    return ListView(
      padding: const EdgeInsets.fromLTRB(0, 0, 0, 96),
      children: [
        _buildTopBar(context, unread),
        const SizedBox(height: 8),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: _heroCard(),
        ),
        const SizedBox(height: 32),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: BellSectionHeader(
            title: '本週熱門創作者',
            subtitle: '正在累積動能、值得關注的人。',
            actionLabel: '看全部',
            onAction: () => context.push('/mini-app-list?title=本週熱門創作者'),
          ),
        ),
        SizedBox(
          height: 200,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
            itemBuilder: (_, i) => _trendingCard(_trending[i]),
            separatorBuilder: (_, __) => const SizedBox(width: 12),
            itemCount: _trending.length,
          ),
        ),
        const SizedBox(height: 32),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const BellSectionHeader(
                title: '排行榜',
                subtitle: '看哪些工具正在被使用、被回訪、被分享。',
              ),
              SizedBox(
                height: 36,
                child: ListView.separated(
                  scrollDirection: Axis.horizontal,
                  itemCount: _rankingModes.length,
                  separatorBuilder: (_, __) => const SizedBox(width: 8),
                  itemBuilder: (_, i) {
                    final m = _rankingModes[i];
                    return BellChip(
                      label: m.$2,
                      selected: m.$1 == _activeRanking,
                      onTap: () => setState(() => _activeRanking = m.$1),
                    );
                  },
                ),
              ),
              const SizedBox(height: 16),
              for (final r in ranking) _rankingRow(r),
            ],
          ),
        ),
        const SizedBox(height: 32),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: BellSectionHeader(
            title: '社群動態',
            subtitle: '創作者今天在做什麼。',
            actionLabel: '通知',
            onAction: () => context.push('/notifications'),
          ),
        ),
        for (final a in _activityFeed) _activityRow(a),
      ],
    );
  }

  Widget _buildTopBar(BuildContext context, int unread) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(BellSpacing.pagePadding, 32, BellSpacing.pagePadding, 16),
      child: Row(
        children: [
          Container(
            width: 24,
            height: 24,
            decoration: const BoxDecoration(color: BellColors.black, shape: BoxShape.circle),
            alignment: Alignment.center,
            child: const Icon(Icons.notifications_active, color: BellColors.accent, size: 14),
          ),
          const SizedBox(width: 8),
          Text('BELL AI', style: BellTypography.h4),
          const Spacer(),
          _NotificationBell(unread: unread, onTap: () => context.push('/notifications')),
        ],
      ),
    );
  }

  Widget _heroCard() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: BellColors.card,
        borderRadius: BorderRadius.circular(BellRadius.xxl),
        border: Border.all(color: BellColors.border),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF111111).withValues(alpha: 0.06),
            blurRadius: 40,
            offset: const Offset(0, 18),
          ),
        ],
      ),
      child: Stack(
        clipBehavior: Clip.hardEdge,
        children: [
          Positioned(
            top: -40,
            right: -32,
            child: Container(
              width: 112,
              height: 112,
              decoration: const BoxDecoration(color: BellColors.accentSoft, shape: BoxShape.circle),
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const BellChip(label: '下一代 AI 創作者的起點', icon: Icons.auto_awesome, tone: BellChipTone.neutral),
              const SizedBox(height: 16),
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 260),
                child: Text('做出一個讓人想持續關注成長的產品。', style: BellTypography.h1),
              ),
              const SizedBox(height: 12),
              Text(
                '探索創作者、追蹤動能、關注新發佈，感受自己也正在走向成為 AI 創作者的路上。',
                style: BellTypography.bodySmall,
              ),
              const SizedBox(height: 20),
              Row(
                children: [
                  Expanded(
                    child: BellPrimaryButton(
                      label: '探索創作者',
                      icon: Icons.search,
                      expanded: true,
                      onPressed: () => context.go('/search'),
                    ),
                  ),
                  const SizedBox(width: 12),
                  BellSecondaryButton(
                    label: '關注中',
                    onPressed: () => context.push('/following-creators'),
                  ),
                ],
              ),
              const SizedBox(height: 20),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: BellColors.background,
                  borderRadius: BorderRadius.circular(BellRadius.lg),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(_creatorSpotlight.role.toUpperCase(), style: BellTypography.eyebrow),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        const BellAvatar(name: 'Kai Studio', tone: BellAvatarTone.accent),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(_creatorSpotlight.name, style: BellTypography.h4),
                              Text(_creatorSpotlight.statement, style: BellTypography.caption),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        _kpi('追蹤者', _creatorSpotlight.followers),
                        const SizedBox(width: 16),
                        _kpi('週成長', _creatorSpotlight.weeklyGrowth, accent: true),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _kpi(String label, String value, {bool accent = false}) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label, style: BellTypography.caption),
        const SizedBox(height: 2),
        Text(
          value,
          style: BellTypography.h4.copyWith(color: accent ? BellColors.accent : BellColors.black),
        ),
      ],
    );
  }

  Widget _trendingCard(({String id, String name, String handle, String vibe, String followers, String growth, String socialProof, String badge, String featuredApp}) c) {
    return SizedBox(
      width: 260,
      child: BellCard(
        onTap: () => context.push('/creator/${c.id}'),
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                BellAvatar(name: c.name, size: 36),
                const SizedBox(width: 8),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(c.name, style: BellTypography.label),
                      Text(c.handle, style: BellTypography.caption),
                    ],
                  ),
                ),
                BellChip(label: c.badge, tone: BellChipTone.accent),
              ],
            ),
            const SizedBox(height: 12),
            Text(c.vibe, style: BellTypography.bodySmall, maxLines: 3, overflow: TextOverflow.ellipsis),
            const Spacer(),
            Row(
              children: [
                Text('${c.followers} 追蹤', style: BellTypography.caption),
                const SizedBox(width: 8),
                Text(c.growth, style: BellTypography.caption.copyWith(color: BellColors.accent)),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _rankingRow(({String rank, String appId, String title, String creator, String metric, String descriptor}) r) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: BellCard(
        onTap: () => context.push('/mini-app/${r.appId}'),
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            Text(r.rank, style: BellTypography.h3.copyWith(color: BellColors.gray)),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(r.title, style: BellTypography.label),
                  Text(r.creator, style: BellTypography.caption),
                ],
              ),
            ),
            Column(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text(r.metric, style: BellTypography.label.copyWith(color: BellColors.accent)),
                Text(r.descriptor, style: BellTypography.caption),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _activityRow(({String eyebrow, String title, String description}) a) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding, vertical: 8),
      child: BellCard(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(a.eyebrow.toUpperCase(), style: BellTypography.eyebrow),
            const SizedBox(height: 8),
            Text(a.title, style: BellTypography.h4),
            const SizedBox(height: 6),
            Text(a.description, style: BellTypography.bodySmall),
          ],
        ),
      ),
    );
  }
}

class _NotificationBell extends StatelessWidget {
  const _NotificationBell({required this.unread, required this.onTap});
  final int unread;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkResponse(
      onTap: onTap,
      child: Stack(
        alignment: Alignment.center,
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: const BoxDecoration(color: BellColors.chipBg, shape: BoxShape.circle),
            child: const Icon(Icons.notifications_outlined, size: 18),
          ),
          if (unread > 0)
            Positioned(
              top: 4,
              right: 4,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                decoration: BoxDecoration(
                  color: BellColors.accent,
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  unread > 9 ? '9+' : '$unread',
                  style: BellTypography.caption.copyWith(
                    color: BellColors.white,
                    fontSize: 10,
                    height: 1.4,
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

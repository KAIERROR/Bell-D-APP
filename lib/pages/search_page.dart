import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/primitives.dart';

/// Search — simplified port of `Search.tsx`.
///
/// TODO: port full result tabs (all / creators / mini-apps / categories).
class SearchPage extends StatefulWidget {
  const SearchPage({super.key});
  @override
  State<SearchPage> createState() => _SearchPageState();
}

class _SearchPageState extends State<SearchPage> {
  final _ctrl = TextEditingController();
  String _activeTab = 'all';
  static const _tabs = [('all', '全部'), ('creators', '創作者'), ('mini-apps', '迷你應用'), ('categories', '分類')];
  static const _trendingQueries = ['AI 簡報助手', '英文練習', '圖片生成', '客服摘要', '行銷文案'];

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(0, 32, 0, 96),
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: Text('搜尋', style: BellTypography.h2),
        ),
        const SizedBox(height: 16),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: TextField(
            controller: _ctrl,
            decoration: InputDecoration(
              hintText: '搜尋創作者、產品、分類',
              hintStyle: BellTypography.bodySmall,
              prefixIcon: const Icon(Icons.search, size: 18),
              filled: true,
              fillColor: BellColors.chipBg,
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(BellRadius.md),
                borderSide: BorderSide.none,
              ),
            ),
            style: BellTypography.body,
          ),
        ),
        const SizedBox(height: 16),
        SizedBox(
          height: 36,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
            itemCount: _tabs.length,
            separatorBuilder: (_, __) => const SizedBox(width: 8),
            itemBuilder: (_, i) {
              final t = _tabs[i];
              return BellChip(
                label: t.$2,
                selected: t.$1 == _activeTab,
                onTap: () => setState(() => _activeTab = t.$1),
              );
            },
          ),
        ),
        const SizedBox(height: 24),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('熱門搜尋', style: BellTypography.h4),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  for (final q in _trendingQueries)
                    BellChip(
                      label: q,
                      tone: BellChipTone.neutral,
                      onTap: () {
                        _ctrl.text = q;
                        setState(() {});
                      },
                    ),
                ],
              ),
              const SizedBox(height: 24),
              Text('依分類瀏覽', style: BellTypography.h4),
              const SizedBox(height: 12),
              GridView.count(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                crossAxisCount: 2,
                mainAxisSpacing: 12,
                crossAxisSpacing: 12,
                childAspectRatio: 2.4,
                children: const [
                  _CategoryTile(label: '生產力', icon: Icons.bolt),
                  _CategoryTile(label: '教育', icon: Icons.school_outlined),
                  _CategoryTile(label: '設計', icon: Icons.palette_outlined),
                  _CategoryTile(label: '內容創作', icon: Icons.edit_outlined),
                  _CategoryTile(label: '客服', icon: Icons.support_agent_outlined),
                  _CategoryTile(label: '職涯', icon: Icons.work_outline),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _CategoryTile extends StatelessWidget {
  const _CategoryTile({required this.label, required this.icon});
  final String label;
  final IconData icon;
  @override
  Widget build(BuildContext context) {
    return BellCard(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      onTap: () => context.push('/mini-app-list?title=$label'),
      child: Row(
        children: [
          Container(
            width: 32,
            height: 32,
            decoration: BoxDecoration(
              color: BellColors.chipBg,
              borderRadius: BorderRadius.circular(BellRadius.sm),
            ),
            child: Icon(icon, size: 16, color: BellColors.black),
          ),
          const SizedBox(width: 12),
          Expanded(child: Text(label, style: BellTypography.label)),
          const Icon(Icons.chevron_right, size: 18, color: BellColors.gray),
        ],
      ),
    );
  }
}

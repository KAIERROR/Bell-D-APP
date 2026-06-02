import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/primitives.dart';

/// Mirrors `Onboarding.tsx` — interest selection.
class OnboardingPage extends StatefulWidget {
  const OnboardingPage({super.key});
  @override
  State<OnboardingPage> createState() => _OnboardingPageState();
}

class _OnboardingPageState extends State<OnboardingPage> {
  final Set<String> _selected = {};
  static const _interests = [
    '生產力', '教育', '設計', '內容創作', '客服', '職涯',
    '行銷', '工程', '寫作', '生活', '財務', '健康',
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: BellColors.background,
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new, size: 18),
          onPressed: () => context.pop(),
        ),
      ),
      body: SafeArea(
        top: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(BellSpacing.pagePadding, 0, BellSpacing.pagePadding, 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('你對什麼有興趣？', style: BellTypography.h2),
                  const SizedBox(height: 8),
                  Text('選擇至少 1 個分類，幫助我們推薦合適的創作者。', style: BellTypography.bodySmall),
                ],
              ),
            ),
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
                child: Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    for (final i in _interests)
                      BellChip(
                        label: i,
                        selected: _selected.contains(i),
                        onTap: () => setState(() {
                          if (!_selected.add(i)) _selected.remove(i);
                        }),
                      ),
                  ],
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(BellSpacing.pagePadding),
              child: BellPrimaryButton(
                label: '完成',
                expanded: true,
                onPressed: _selected.isEmpty ? null : () => context.go('/home'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

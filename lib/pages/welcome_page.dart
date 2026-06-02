import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/primitives.dart';

/// Welcome / landing — mirrors `Welcome.tsx`.
class WelcomePage extends StatelessWidget {
  const WelcomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: BellColors.background,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Spacer(),
              Container(
                width: 56,
                height: 56,
                decoration: BoxDecoration(
                  color: BellColors.accentSoft,
                  borderRadius: BorderRadius.circular(BellRadius.lg),
                ),
                alignment: Alignment.center,
                child: const Icon(Icons.auto_awesome, color: BellColors.warningText),
              ),
              const SizedBox(height: 24),
              Text('歡迎來到 BELL AI', style: BellTypography.h1),
              const SizedBox(height: 12),
              Text(
                '探索創作者、追蹤動能、關注新發佈，感受自己也正在走向成為 AI 創作者的路上。',
                style: BellTypography.body.copyWith(color: BellColors.textSecondary),
              ),
              const Spacer(flex: 2),
              BellPrimaryButton(
                label: '建立帳號',
                expanded: true,
                onPressed: () => context.go('/signup'),
              ),
              const SizedBox(height: 12),
              BellSecondaryButton(label: '我已經有帳號', onPressed: () => context.go('/login')),
              const SizedBox(height: 32),
            ],
          ),
        ),
      ),
    );
  }
}

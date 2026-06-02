import 'package:flutter/material.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/primitives.dart';

/// Reusable scaffold for not-yet-fully-ported pages.
///
/// Renders the page chrome with the correct BELL theme so navigation
/// can be tested while page bodies are being ported one-by-one.
class StubPage extends StatelessWidget {
  const StubPage({
    required this.title,
    required this.subtitle,
    required this.sourceFile,
    this.showBack = true,
    super.key,
  });

  final String title;
  final String subtitle;

  /// Path of the original React file we still need to port from.
  final String sourceFile;

  final bool showBack;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: BellColors.background,
      appBar: showBack
          ? AppBar(
              leading: IconButton(
                icon: const Icon(Icons.arrow_back_ios_new, size: 18),
                onPressed: () => Navigator.maybePop(context),
              ),
              title: Text(title, style: BellTypography.h4),
            )
          : null,
      body: SafeArea(
        top: !showBack,
        child: ListView(
          padding: const EdgeInsets.all(BellSpacing.pagePadding),
          children: [
            if (!showBack) ...[
              const SizedBox(height: 16),
              Text(title, style: BellTypography.h2),
              const SizedBox(height: 8),
            ],
            Text(subtitle, style: BellTypography.bodySmall),
            const SizedBox(height: 24),
            BellCard(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const BellChip(label: 'TODO', tone: BellChipTone.accent),
                  const SizedBox(height: 12),
                  Text('此頁面待從 React 完整移植', style: BellTypography.h4),
                  const SizedBox(height: 8),
                  Text(
                    '原始檔：$sourceFile\n\n此檔案已建立基本骨架以供導航測試。'
                    '請逐頁將 React/JSX 內容轉成對應的 Flutter widgets。',
                    style: BellTypography.bodySmall,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

import 'package:flutter/material.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import 'primitives.dart';

/// Section header (title + subtitle + optional action).
class BellSectionHeader extends StatelessWidget {
  const BellSectionHeader({
    required this.title,
    required this.subtitle,
    this.actionLabel,
    this.onAction,
    super.key,
  });

  final String title;
  final String subtitle;
  final String? actionLabel;
  final VoidCallback? onAction;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.end,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: BellTypography.h3),
                const SizedBox(height: 4),
                Text(subtitle, style: BellTypography.bodySmall),
              ],
            ),
          ),
          if (actionLabel != null && onAction != null)
            InkWell(
              onTap: onAction,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(actionLabel!, style: BellTypography.label),
                  const SizedBox(width: 4),
                  const Icon(Icons.north_east, size: 16, color: BellColors.black),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

/// CTA card (`react-app/src/app/components/CTACard.tsx`).
class BellCTACard extends StatelessWidget {
  const BellCTACard({
    required this.eyebrow,
    required this.title,
    required this.description,
    required this.actionLabel,
    required this.onAction,
    this.icon,
    super.key,
  });

  final String eyebrow;
  final String title;
  final String description;
  final String actionLabel;
  final VoidCallback onAction;
  final IconData? icon;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: BellColors.card,
        borderRadius: BorderRadius.circular(BellRadius.xl),
        border: Border.all(color: BellColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          BellChip(label: eyebrow, icon: icon, tone: BellChipTone.accent),
          const SizedBox(height: 12),
          Text(title, style: BellTypography.h3),
          const SizedBox(height: 8),
          Text(description, style: BellTypography.bodySmall),
          const SizedBox(height: 16),
          BellPrimaryButton(label: actionLabel, onPressed: onAction),
        ],
      ),
    );
  }
}

/// Status / signal badge.
class BellStatusBadge extends StatelessWidget {
  const BellStatusBadge({required this.label, this.tone = BellChipTone.neutral, super.key});
  final String label;
  final BellChipTone tone;

  @override
  Widget build(BuildContext context) => BellChip(label: label, tone: tone);
}

/// Top page header used across non-shell pages without push back chrome.
class BellPageHeader extends StatelessWidget {
  const BellPageHeader({required this.title, this.subtitle, this.trailing, super.key});
  final String title;
  final String? subtitle;
  final Widget? trailing;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 32, 24, 16),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: BellTypography.h2),
                if (subtitle != null) ...[
                  const SizedBox(height: 4),
                  Text(subtitle!, style: BellTypography.bodySmall),
                ],
              ],
            ),
          ),
          if (trailing != null) trailing!,
        ],
      ),
    );
  }
}

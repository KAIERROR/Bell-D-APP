import 'package:flutter/material.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';

/// Primary CTA button — black filled.
class BellPrimaryButton extends StatelessWidget {
  const BellPrimaryButton({
    required this.label,
    required this.onPressed,
    this.icon,
    this.expanded = false,
    super.key,
  });

  final String label;
  final VoidCallback? onPressed;
  final IconData? icon;
  final bool expanded;

  @override
  Widget build(BuildContext context) {
    final child = Row(
      mainAxisSize: expanded ? MainAxisSize.max : MainAxisSize.min,
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        if (icon != null) ...[
          Icon(icon, size: 16, color: BellColors.white),
          const SizedBox(width: 8),
        ],
        Text(label, style: BellTypography.label.copyWith(color: BellColors.white)),
      ],
    );
    return Material(
      color: BellColors.black,
      borderRadius: BorderRadius.circular(BellRadius.md),
      child: InkWell(
        borderRadius: BorderRadius.circular(BellRadius.md),
        onTap: onPressed,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          child: child,
        ),
      ),
    );
  }
}

/// Secondary button — bordered surface.
class BellSecondaryButton extends StatelessWidget {
  const BellSecondaryButton({required this.label, required this.onPressed, super.key});
  final String label;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: BellColors.background,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(BellRadius.md),
        side: const BorderSide(color: BellColors.border),
      ),
      child: InkWell(
        borderRadius: BorderRadius.circular(BellRadius.md),
        onTap: onPressed,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          child: Text(label, style: BellTypography.label),
        ),
      ),
    );
  }
}

/// Small chip / pill, used for categories, filters, badges.
class BellChip extends StatelessWidget {
  const BellChip({
    required this.label,
    this.icon,
    this.selected = false,
    this.onTap,
    this.tone = BellChipTone.neutral,
    super.key,
  });

  final String label;
  final IconData? icon;
  final bool selected;
  final VoidCallback? onTap;
  final BellChipTone tone;

  @override
  Widget build(BuildContext context) {
    final palette = _palette(tone, selected);
    final content = Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        if (icon != null) ...[
          Icon(icon, size: 14, color: palette.fg),
          const SizedBox(width: 6),
        ],
        Text(label, style: BellTypography.caption.copyWith(color: palette.fg, fontWeight: FontWeight.w500)),
      ],
    );
    final container = Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: palette.bg,
        borderRadius: BorderRadius.circular(BellRadius.pill),
        border: palette.border == null ? null : Border.all(color: palette.border!),
      ),
      child: content,
    );
    if (onTap == null) return container;
    return InkWell(
      borderRadius: BorderRadius.circular(BellRadius.pill),
      onTap: onTap,
      child: container,
    );
  }

  _ChipPalette _palette(BellChipTone tone, bool selected) {
    if (selected) {
      return _ChipPalette(bg: BellColors.black, fg: BellColors.white);
    }
    switch (tone) {
      case BellChipTone.neutral:
        return _ChipPalette(bg: BellColors.chipBg, fg: BellColors.black);
      case BellChipTone.accent:
        return _ChipPalette(bg: BellColors.accentSoft, fg: BellColors.warningText);
      case BellChipTone.success:
        return _ChipPalette(
            bg: BellColors.successSoft, fg: BellColors.successText, border: BellColors.successBorder);
    }
  }
}

enum BellChipTone { neutral, accent, success }

class _ChipPalette {
  final Color bg;
  final Color fg;
  final Color? border;
  _ChipPalette({required this.bg, required this.fg, this.border});
}

/// Generic surface card used across list pages.
class BellCard extends StatelessWidget {
  const BellCard({
    required this.child,
    this.padding = const EdgeInsets.all(20),
    this.radius = BellRadius.lg,
    this.onTap,
    super.key,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final double radius;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final card = Container(
      decoration: BoxDecoration(
        color: BellColors.card,
        borderRadius: BorderRadius.circular(radius),
        border: Border.all(color: BellColors.border),
      ),
      padding: padding,
      child: child,
    );
    if (onTap == null) return card;
    return Material(
      color: Colors.transparent,
      borderRadius: BorderRadius.circular(radius),
      child: InkWell(
        borderRadius: BorderRadius.circular(radius),
        onTap: onTap,
        child: card,
      ),
    );
  }
}

/// Compact circular avatar that derives initials from a name.
class BellAvatar extends StatelessWidget {
  const BellAvatar({required this.name, this.size = 44, this.tone = BellAvatarTone.neutral, super.key});
  final String name;
  final double size;
  final BellAvatarTone tone;

  @override
  Widget build(BuildContext context) {
    final initials = name.split(' ').take(2).map((p) => p.isEmpty ? '' : p[0]).join();
    final isAccent = tone == BellAvatarTone.accent;
    return Container(
      width: size,
      height: size,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: isAccent ? BellColors.accentSoft : BellColors.chipBg,
        shape: BoxShape.circle,
      ),
      child: Text(
        initials,
        style: BellTypography.label.copyWith(
          color: isAccent ? BellColors.warningText : BellColors.black,
        ),
      ),
    );
  }
}

enum BellAvatarTone { neutral, accent }

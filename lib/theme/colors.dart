import 'package:flutter/material.dart';

/// BELL AI brand palette — sourced from `BELL_COLOR_HIERARCHY.md`
/// and `react-app/src/styles/theme.css`.
class BellColors {
  BellColors._();

  // Brand
  static const Color black = Color(0xFF111111);
  static const Color ivory = Color(0xFFF7F7F5);
  static const Color secondaryText = Color(0xFF666666);
  static const Color gray = Color(0xFFA1A1AA);
  static const Color white = Color(0xFFFFFFFF);
  static const Color chipBg = Color(0xFFEFEFEA);
  static const Color border = Color(0xFFE5E5E0);

  // Attention / accent
  static const Color accent = Color(0xFFF97316);
  static const Color accentSecondary = Color(0xFFFB923C);
  static const Color accentWarm = Color(0xFFF59E0B);
  static const Color accentSoft = Color(0xFFFFF4EC);

  // States
  static const Color successSoft = Color(0xFFEEF6F0);
  static const Color successText = Color(0xFF2F5D3A);
  static const Color successBorder = Color(0xFFD7E8DB);
  static const Color warningSoft = Color(0xFFFFF4EC);
  static const Color warningText = Color(0xFFC2410C);
  static const Color warningBorder = Color(0xFFFED7AA);
  static const Color destructive = Color(0xFFD4183D);

  // Semantic aliases
  static const Color background = ivory;
  static const Color card = white;
  static const Color subtleSurface = chipBg;
  static const Color textPrimary = black;
  static const Color textSecondary = secondaryText;
}

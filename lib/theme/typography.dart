import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'colors.dart';

/// BELL AI typography. See `BELL_TYPOGRAPHY_HIERARCHY.md`.
///
/// The original React app uses the browser's `system-ui` default sans-serif.
/// For Flutter we standardize on **Inter** (Latin) with Material's
/// Chinese fallback (`Noto Sans CJK`) at the OS level. To use a bundled
/// CJK font instead, add it to `pubspec.yaml` and switch [base] below.
///
/// TODO(real-data): if you ship custom font files, remove `google_fonts`
/// and load via `pubspec.yaml` `fonts:` section for offline reliability.
class BellTypography {
  BellTypography._();

  static TextStyle base(double size, {FontWeight w = FontWeight.w400, double height = 1.5, Color color = BellColors.textPrimary, double letterSpacing = 0}) {
    return GoogleFonts.inter(
      fontSize: size,
      fontWeight: w,
      height: height,
      color: color,
      letterSpacing: letterSpacing,
    );
  }

  // Hero title (Home: text-[31px], -0.04em tracking)
  static TextStyle h1 = base(31, w: FontWeight.w500, height: 1.08, letterSpacing: -1.24);
  // Section title (text-2xl ~ 24px)
  static TextStyle h2 = base(24, w: FontWeight.w500, height: 1.5, letterSpacing: -0.4);
  // Card title (text-xl ~ 20px or text-[19px])
  static TextStyle h3 = base(19, w: FontWeight.w500, height: 1.5, letterSpacing: -0.38);
  // Smaller card title (text-lg)
  static TextStyle h4 = base(17, w: FontWeight.w500, height: 1.5, letterSpacing: -0.2);
  // Body
  static TextStyle body = base(14, height: 1.6, color: BellColors.textPrimary);
  // Body small / caption main
  static TextStyle bodySmall = base(13, height: 1.55, color: BellColors.textSecondary);
  // Caption / meta
  static TextStyle caption = base(12, height: 1.4, color: BellColors.textSecondary);
  // Label (button / chip / badge)
  static TextStyle label = base(13, w: FontWeight.w500, height: 1.2);
  // KPI value
  static TextStyle kpi = base(28, w: FontWeight.w500, height: 1.1, letterSpacing: -0.6);

  // Eyebrow (uppercase tracking-[0.18em])
  static TextStyle eyebrow = base(11, w: FontWeight.w500, color: BellColors.textSecondary, letterSpacing: 1.8);
}

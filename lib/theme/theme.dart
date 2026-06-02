import 'package:flutter/material.dart';

import 'colors.dart';
import 'typography.dart';

class BellTheme {
  static ThemeData light() {
    final base = ThemeData.light(useMaterial3: true);
    return base.copyWith(
      scaffoldBackgroundColor: BellColors.background,
      colorScheme: const ColorScheme.light(
        primary: BellColors.black,
        onPrimary: BellColors.ivory,
        secondary: BellColors.chipBg,
        onSecondary: BellColors.black,
        surface: BellColors.card,
        onSurface: BellColors.black,
        error: BellColors.destructive,
        onError: BellColors.white,
      ),
      textTheme: base.textTheme.copyWith(
        displayLarge: BellTypography.h1,
        headlineLarge: BellTypography.h2,
        headlineMedium: BellTypography.h3,
        headlineSmall: BellTypography.h4,
        bodyLarge: BellTypography.body,
        bodyMedium: BellTypography.body,
        bodySmall: BellTypography.bodySmall,
        labelLarge: BellTypography.label,
        labelSmall: BellTypography.caption,
      ),
      dividerColor: BellColors.border,
      appBarTheme: const AppBarTheme(
        backgroundColor: BellColors.background,
        foregroundColor: BellColors.black,
        elevation: 0,
        centerTitle: false,
        scrolledUnderElevation: 0,
        surfaceTintColor: Colors.transparent,
      ),
      iconTheme: const IconThemeData(color: BellColors.black, size: 20),
      splashFactory: InkSparkle.splashFactory,
    );
  }
}

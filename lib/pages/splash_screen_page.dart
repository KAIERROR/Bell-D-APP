import 'dart:async';
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../theme/colors.dart';
import '../theme/typography.dart';

/// Splash — mirrors `react-app/src/app/pages/SplashScreen.tsx` (logo + brand).
class SplashScreenPage extends StatefulWidget {
  const SplashScreenPage({super.key});
  @override
  State<SplashScreenPage> createState() => _SplashScreenPageState();
}

class _SplashScreenPageState extends State<SplashScreenPage> {
  @override
  void initState() {
    super.initState();
    // TODO(real-data): replace with auth bootstrap (check token, etc.)
    Timer(const Duration(milliseconds: 1400), () {
      if (mounted) context.go('/welcome');
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: BellColors.ivory,
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width: 64,
              height: 64,
              decoration: const BoxDecoration(
                color: BellColors.black,
                shape: BoxShape.circle,
              ),
              alignment: Alignment.center,
              child: const Icon(Icons.notifications_active_outlined,
                  color: BellColors.accent, size: 28),
            ),
            const SizedBox(height: 16),
            Text('BELL AI', style: BellTypography.h2),
            const SizedBox(height: 4),
            Text('下一代 AI 創作者的起點', style: BellTypography.bodySmall),
          ],
        ),
      ),
    );
  }
}

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../data/app_state.dart';
import '../theme/colors.dart';
import '../theme/typography.dart';
import 'bottom_nav_bar.dart';

/// Shell wrapping the 5 main bottom-nav routes.
class AppShell extends ConsumerWidget {
  const AppShell({required this.child, super.key});
  final Widget child;

  static const _normalTabs = ['/home', '/search', '/growth', '/profile'];
  static const _devTabs = ['/home', '/search', '/studio', '/growth', '/profile'];

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final role = ref.watch(userRoleProvider);
    final tabs = role == UserRole.developer ? _devTabs : _normalTabs;
    final location = GoRouterState.of(context).uri.path;
    final currentIndex =
        tabs.indexOf(tabs.firstWhere((t) => location.startsWith(t), orElse: () => tabs.first));

    return Scaffold(
      backgroundColor: BellColors.background,
      body: SafeArea(top: false, bottom: false, child: child),
      bottomNavigationBar: BellBottomNavBar(
        currentRoute: tabs[currentIndex < 0 ? 0 : currentIndex],
        role: role,
        onTap: (route) => context.go(route),
      ),
    );
  }
}

/// Simple page chrome for non-shell pages: white app bar + back button.
class BellPageScaffold extends StatelessWidget {
  const BellPageScaffold({
    required this.title,
    required this.child,
    this.actions,
    this.padded = true,
    super.key,
  });

  final String title;
  final Widget child;
  final List<Widget>? actions;
  final bool padded;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: BellColors.background,
      appBar: AppBar(
        title: Text(title, style: BellTypography.h4),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new, size: 18),
          onPressed: () => Navigator.of(context).maybePop(),
        ),
        actions: actions,
      ),
      body: SafeArea(
        top: false,
        child: padded
            ? Padding(padding: const EdgeInsets.symmetric(horizontal: 24), child: child)
            : child,
      ),
    );
  }
}

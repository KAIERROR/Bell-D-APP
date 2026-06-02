import 'package:flutter/material.dart';

import '../data/app_state.dart';
import '../theme/colors.dart';
import '../theme/typography.dart';

/// Mirrors `react-app/src/app/components/BottomNav.tsx`.
class BellBottomNavBar extends StatelessWidget {
  const BellBottomNavBar({
    required this.currentRoute,
    required this.role,
    required this.onTap,
    super.key,
  });

  final String currentRoute;
  final UserRole role;
  final void Function(String route) onTap;

  static const _normal = [
    _NavItem('/home', 'Home', Icons.home_outlined, Icons.home_filled),
    _NavItem('/search', 'Search', Icons.search, Icons.search),
    _NavItem('/growth', 'Growth', Icons.trending_up, Icons.trending_up),
    _NavItem('/profile', 'Profile', Icons.person_outline, Icons.person),
  ];

  static const _developer = [
    _NavItem('/home', 'Home', Icons.home_outlined, Icons.home_filled),
    _NavItem('/search', 'Search', Icons.search, Icons.search),
    _NavItem('/studio', 'Studio', Icons.layers_outlined, Icons.layers),
    _NavItem('/growth', 'Growth', Icons.trending_up, Icons.trending_up),
    _NavItem('/profile', 'Profile', Icons.person_outline, Icons.person),
  ];

  @override
  Widget build(BuildContext context) {
    final items = role == UserRole.developer ? _developer : _normal;
    return Container(
      decoration: const BoxDecoration(
        color: BellColors.white,
        border: Border(top: BorderSide(color: BellColors.border)),
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          height: 64,
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              for (final item in items)
                Expanded(
                  child: _NavButton(
                    item: item,
                    active: currentRoute == item.route,
                    onTap: () => onTap(item.route),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}

class _NavItem {
  final String route;
  final String label;
  final IconData icon;
  final IconData iconActive;
  const _NavItem(this.route, this.label, this.icon, this.iconActive);
}

class _NavButton extends StatelessWidget {
  const _NavButton({required this.item, required this.active, required this.onTap});
  final _NavItem item;
  final bool active;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final color = active ? BellColors.black : BellColors.gray;
    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 8),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(active ? item.iconActive : item.icon, size: 22, color: color),
            const SizedBox(height: 4),
            Text(
              item.label,
              style: BellTypography.caption.copyWith(
                fontSize: 10,
                color: color,
                fontWeight: active ? FontWeight.w500 : FontWeight.w400,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

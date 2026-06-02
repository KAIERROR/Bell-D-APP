import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'community.dart';

/// Currently-active user role.
///
/// TODO(real-data): persist via secure storage / load from auth backend.
enum UserRole { normal, developer }

final userRoleProvider = StateProvider<UserRole>((_) => UserRole.normal);

/// Creators the user follows.
///
/// TODO(real-data): hydrate from backend; mutate via API.
final followedCreatorIdsProvider = StateProvider<List<String>>(
  (_) => List.of(defaultFollowedCreatorIds),
);

/// Apps "added to desktop" by the user (`addedApps` in React `App.tsx`).
final addedAppsProvider = StateProvider<Set<String>>((_) => <String>{});

final unreadNotificationsCountProvider = Provider<int>((ref) {
  final ids = ref.watch(followedCreatorIdsProvider);
  return getUnreadNotificationCount(ids);
});

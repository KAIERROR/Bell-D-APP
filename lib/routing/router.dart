import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../pages/ad_campaign_setup_page.dart';
import '../pages/developer_log_detail_page.dart';
import '../pages/developer_log_page.dart';
import '../pages/following_creators_page.dart';
import '../pages/growth_page.dart';
import '../pages/home_page.dart';
import '../pages/login_page.dart';
import '../pages/mini_app_detail_page.dart';
import '../pages/mini_app_list_page.dart';
import '../pages/my_tools_page.dart';
import '../pages/notifications_page.dart';
import '../pages/onboarding_page.dart';
import '../pages/professional_dashboard_page.dart';
import '../pages/profile_page.dart';
import '../pages/public_profile_page.dart';
import '../pages/ranking_list_page.dart';
import '../pages/reviews_list_page.dart';
import '../pages/search_page.dart';
import '../pages/share_growth_card_page.dart';
import '../pages/signup_page.dart';
import '../pages/splash_screen_page.dart';
import '../pages/studio_page.dart';
import '../pages/welcome_page.dart';
import '../pages/write_review_page.dart';
import '../widgets/app_shell.dart';

final GlobalKey<NavigatorState> _rootKey = GlobalKey<NavigatorState>();
final GlobalKey<NavigatorState> _shellKey = GlobalKey<NavigatorState>();

final GoRouter appRouter = GoRouter(
  navigatorKey: _rootKey,
  initialLocation: '/splash',
  routes: [
    GoRoute(path: '/splash', builder: (_, __) => const SplashScreenPage()),
    GoRoute(path: '/welcome', builder: (_, __) => const WelcomePage()),
    GoRoute(path: '/login', builder: (_, __) => const LoginPage()),
    GoRoute(path: '/signup', builder: (_, __) => const SignupPage()),
    GoRoute(path: '/onboarding', builder: (_, __) => const OnboardingPage()),

    // Main shell with bottom nav
    ShellRoute(
      navigatorKey: _shellKey,
      builder: (context, state, child) => AppShell(child: child),
      routes: [
        GoRoute(path: '/home', builder: (_, __) => const HomePage()),
        GoRoute(path: '/search', builder: (_, __) => const SearchPage()),
        GoRoute(path: '/studio', builder: (_, __) => const StudioPage()),
        GoRoute(path: '/growth', builder: (_, __) => const GrowthPage()),
        GoRoute(path: '/profile', builder: (_, __) => const ProfilePage()),
      ],
    ),

    // Detail pages (pushed above shell)
    GoRoute(
      path: '/mini-app/:appId',
      builder: (_, state) => MiniAppDetailPage(appId: state.pathParameters['appId']!),
    ),
    GoRoute(
      path: '/mini-app-list',
      builder: (_, state) => MiniAppListPage(title: state.uri.queryParameters['title'] ?? '熱門產品'),
    ),
    GoRoute(
      path: '/ranking',
      builder: (_, state) => RankingListPage(category: state.uri.queryParameters['category'] ?? 'all'),
    ),
    GoRoute(
      path: '/creator/:creatorId',
      builder: (_, state) => PublicProfilePage(creatorId: state.pathParameters['creatorId']!),
    ),
    GoRoute(path: '/following-creators', builder: (_, __) => const FollowingCreatorsPage()),
    GoRoute(path: '/notifications', builder: (_, __) => const NotificationsPage()),
    GoRoute(path: '/my-tools', builder: (_, __) => const MyToolsPage()),
    GoRoute(path: '/reviews', builder: (_, __) => const ReviewsListPage()),
    GoRoute(
      path: '/write-review',
      builder: (_, state) => WriteReviewPage(appName: state.uri.queryParameters['appName'] ?? 'AI 簡報助手'),
    ),
    GoRoute(path: '/dashboard', builder: (_, __) => const ProfessionalDashboardPage()),
    GoRoute(path: '/ad-campaign', builder: (_, __) => const AdCampaignSetupPage()),
    GoRoute(path: '/developer-log', builder: (_, __) => const DeveloperLogPage()),
    GoRoute(
      path: '/developer-log/:id',
      builder: (_, state) => DeveloperLogDetailPage(id: state.pathParameters['id']!),
    ),
    GoRoute(path: '/share-growth', builder: (_, __) => const ShareGrowthCardPage()),
  ],
);

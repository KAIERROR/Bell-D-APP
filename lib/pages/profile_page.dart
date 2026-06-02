import 'package:flutter/material.dart';
import '_stub.dart';

class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});
  @override
  Widget build(BuildContext context) => const StubPage(
        title: 'Profile',
        subtitle: '管理你的帳號、興趣與通知設定。',
        sourceFile: 'react-app/src/app/pages/Profile.tsx',
        showBack: false,
      );
}

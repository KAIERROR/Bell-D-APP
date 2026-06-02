import 'package:flutter/material.dart';
import '_stub.dart';

class MyToolsPage extends StatelessWidget {
  const MyToolsPage({super.key});
  @override
  Widget build(BuildContext context) => const StubPage(
        title: '我的工具',
        subtitle: '加入桌面 / 收藏的 mini-app。',
        sourceFile: 'react-app/src/app/pages/MyTools.tsx',
      );
}

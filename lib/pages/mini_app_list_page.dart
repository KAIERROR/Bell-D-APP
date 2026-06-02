import 'package:flutter/material.dart';
import '_stub.dart';

class MiniAppListPage extends StatelessWidget {
  const MiniAppListPage({required this.title, super.key});
  final String title;
  @override
  Widget build(BuildContext context) => StubPage(
        title: title,
        subtitle: '依分類 / 排行的 mini-app 列表。',
        sourceFile: 'react-app/src/app/pages/MiniAppList.tsx',
      );
}

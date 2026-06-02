import 'package:flutter/material.dart';
import '_stub.dart';

class RankingListPage extends StatelessWidget {
  const RankingListPage({required this.category, super.key});
  final String category;
  @override
  Widget build(BuildContext context) => StubPage(
        title: '排行榜',
        subtitle: '分類：$category',
        sourceFile: 'react-app/src/app/pages/RankingList.tsx',
      );
}

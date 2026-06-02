import 'package:flutter/material.dart';
import '_stub.dart';

class DeveloperLogDetailPage extends StatelessWidget {
  const DeveloperLogDetailPage({required this.id, super.key});
  final String id;
  @override
  Widget build(BuildContext context) => StubPage(
        title: '開發紀錄詳細',
        subtitle: 'Log ID: $id',
        sourceFile: 'react-app/src/app/pages/DeveloperLogDetail.tsx',
      );
}

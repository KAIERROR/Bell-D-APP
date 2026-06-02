import 'package:flutter/material.dart';
import '_stub.dart';

class MiniAppDetailPage extends StatelessWidget {
  const MiniAppDetailPage({required this.appId, super.key});
  final String appId;
  @override
  Widget build(BuildContext context) => StubPage(
        title: 'Mini App 詳細',
        subtitle: 'App ID: $appId',
        sourceFile: 'react-app/src/app/pages/MiniAppDetail.tsx',
      );
}

import 'package:flutter/material.dart';
import '_stub.dart';

class StudioPage extends StatelessWidget {
  const StudioPage({super.key});
  @override
  Widget build(BuildContext context) => const StubPage(
        title: 'Studio',
        subtitle: '創作者的工作台 — 發佈、管理、追蹤作品。',
        sourceFile: 'react-app/src/app/pages/Studio.tsx',
        showBack: false,
      );
}

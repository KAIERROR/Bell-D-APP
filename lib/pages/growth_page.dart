import 'package:flutter/material.dart';
import '_stub.dart';

class GrowthPage extends StatelessWidget {
  const GrowthPage({super.key});
  @override
  Widget build(BuildContext context) => const StubPage(
        title: 'Growth',
        subtitle: '追蹤你的關注、使用、成長指標。',
        sourceFile: 'react-app/src/app/pages/Growth.tsx',
        showBack: false,
      );
}

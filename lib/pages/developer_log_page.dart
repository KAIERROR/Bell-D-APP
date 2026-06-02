import 'package:flutter/material.dart';
import '_stub.dart';

class DeveloperLogPage extends StatelessWidget {
  const DeveloperLogPage({super.key});
  @override
  Widget build(BuildContext context) => const StubPage(
        title: '開發紀錄',
        subtitle: '創作者開發過程的公開紀錄。',
        sourceFile: 'react-app/src/app/pages/DeveloperLog.tsx',
      );
}

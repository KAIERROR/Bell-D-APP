import 'package:flutter/material.dart';
import '_stub.dart';

class WriteReviewPage extends StatelessWidget {
  const WriteReviewPage({required this.appName, super.key});
  final String appName;
  @override
  Widget build(BuildContext context) => StubPage(
        title: '撰寫評論',
        subtitle: '為「$appName」留下評論。',
        sourceFile: 'react-app/src/app/pages/WriteReview.tsx',
      );
}

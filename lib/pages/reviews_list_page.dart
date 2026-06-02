import 'package:flutter/material.dart';
import '_stub.dart';

class ReviewsListPage extends StatelessWidget {
  const ReviewsListPage({super.key});
  @override
  Widget build(BuildContext context) => const StubPage(
        title: '所有評論',
        subtitle: '此 mini-app 的評論列表。',
        sourceFile: 'react-app/src/app/pages/ReviewsList.tsx',
      );
}

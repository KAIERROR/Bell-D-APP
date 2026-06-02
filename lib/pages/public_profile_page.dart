import 'package:flutter/material.dart';
import '_stub.dart';

class PublicProfilePage extends StatelessWidget {
  const PublicProfilePage({required this.creatorId, super.key});
  final String creatorId;
  @override
  Widget build(BuildContext context) => StubPage(
        title: '創作者公開檔案',
        subtitle: 'Creator ID: $creatorId',
        sourceFile: 'react-app/src/app/pages/PublicProfile.tsx',
      );
}

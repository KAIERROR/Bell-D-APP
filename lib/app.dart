import 'package:flutter/material.dart';

import 'routing/router.dart';
import 'theme/theme.dart';

class BellDApp extends StatelessWidget {
  const BellDApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'BELL AI',
      debugShowCheckedModeBanner: false,
      theme: BellTheme.light(),
      routerConfig: appRouter,
    );
  }
}

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'package:bell_d_app/app.dart';

void main() {
  testWidgets('App boots and renders splash', (tester) async {
    await tester.pumpWidget(const ProviderScope(child: BellDApp()));
    await tester.pump();
    expect(find.byType(MaterialApp), findsOneWidget);
    expect(find.text('BELL AI'), findsOneWidget);
    // Drain the splash auto-redirect timer.
    await tester.pump(const Duration(seconds: 2));
    await tester.pumpAndSettle();
  });
}

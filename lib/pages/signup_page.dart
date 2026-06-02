import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/primitives.dart';

/// Mirrors `Signup.tsx`. Form is local-only.
///
/// TODO(real-data): wire to backend signup endpoint.
class SignupPage extends StatefulWidget {
  const SignupPage({super.key});
  @override
  State<SignupPage> createState() => _SignupPageState();
}

class _SignupPageState extends State<SignupPage> {
  final _name = TextEditingController();
  final _email = TextEditingController();
  final _password = TextEditingController();

  @override
  void dispose() {
    _name.dispose();
    _email.dispose();
    _password.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: BellColors.background,
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new, size: 18),
          onPressed: () => context.go('/welcome'),
        ),
      ),
      body: SafeArea(
        top: false,
        child: ListView(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          children: [
            Text('建立你的帳號', style: BellTypography.h2),
            const SizedBox(height: 8),
            Text('開始追蹤喜歡的創作者。', style: BellTypography.bodySmall),
            const SizedBox(height: 32),
            _Field(controller: _name, label: '名稱', icon: Icons.person_outline),
            const SizedBox(height: 12),
            _Field(controller: _email, label: 'Email', icon: Icons.mail_outline),
            const SizedBox(height: 12),
            _Field(controller: _password, label: '密碼', icon: Icons.lock_outline, obscure: true),
            const SizedBox(height: 24),
            BellPrimaryButton(
              label: '建立帳號',
              expanded: true,
              onPressed: () => context.go('/onboarding'),
            ),
            const SizedBox(height: 12),
            Center(
              child: TextButton(
                onPressed: () => context.go('/login'),
                child: Text('已經有帳號？登入', style: BellTypography.label),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _Field extends StatelessWidget {
  const _Field({required this.controller, required this.label, required this.icon, this.obscure = false});
  final TextEditingController controller;
  final String label;
  final IconData icon;
  final bool obscure;
  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      obscureText: obscure,
      decoration: InputDecoration(
        labelText: label,
        prefixIcon: Icon(icon, size: 18),
        filled: true,
        fillColor: BellColors.chipBg,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(BellRadius.md),
          borderSide: BorderSide.none,
        ),
      ),
    );
  }
}

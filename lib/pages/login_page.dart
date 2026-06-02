import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../theme/colors.dart';
import '../theme/spacing.dart';
import '../theme/typography.dart';
import '../widgets/primitives.dart';

/// Mirrors `Login.tsx`. Form is local-only.
///
/// TODO(real-data): wire to real authentication API; persist session token.
class LoginPage extends StatefulWidget {
  const LoginPage({super.key});
  @override
  State<LoginPage> createState() => _LoginPageState();
}

class _LoginPageState extends State<LoginPage> {
  final _email = TextEditingController();
  final _password = TextEditingController();

  @override
  void dispose() {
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
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: BellSpacing.pagePadding),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text('歡迎回來', style: BellTypography.h2),
              const SizedBox(height: 8),
              Text('登入查看你關注的創作者最新動態。', style: BellTypography.bodySmall),
              const SizedBox(height: 32),
              _BellTextField(controller: _email, label: 'Email', icon: Icons.mail_outline),
              const SizedBox(height: 12),
              _BellTextField(controller: _password, label: '密碼', icon: Icons.lock_outline, obscure: true),
              const SizedBox(height: 24),
              BellPrimaryButton(
                label: '登入',
                expanded: true,
                onPressed: () => context.go('/home'),
              ),
              const SizedBox(height: 12),
              Center(
                child: TextButton(
                  onPressed: () => context.go('/signup'),
                  child: Text('還沒有帳號？建立帳號', style: BellTypography.label),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _BellTextField extends StatelessWidget {
  const _BellTextField({
    required this.controller,
    required this.label,
    required this.icon,
    this.obscure = false,
  });
  final TextEditingController controller;
  final String label;
  final IconData icon;
  final bool obscure;

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      obscureText: obscure,
      style: BellTypography.body,
      decoration: InputDecoration(
        labelText: label,
        labelStyle: BellTypography.bodySmall,
        prefixIcon: Icon(icon, size: 18, color: BellColors.textSecondary),
        filled: true,
        fillColor: BellColors.chipBg,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(BellRadius.md),
          borderSide: BorderSide.none,
        ),
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      ),
    );
  }
}

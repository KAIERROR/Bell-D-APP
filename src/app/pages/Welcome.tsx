import logo from '../../imports/__logo.png';

interface WelcomeProps {
  onNavigateToLogin: () => void;
  onNavigateToSignup: () => void;
  onGoogleSignin: () => void;
  onAppleSignin: () => void;
}

/**
 * WELCOME / LANDING SCREEN
 *
 * 使用者第一次打開 BELL AI App 時看到的入口
 *
 * 內容：
 * - BELL AI Logo
 * - 品牌定位
 * - 主要登入方式
 * - 次要入口
 */
export function Welcome({
  onNavigateToLogin,
  onNavigateToSignup,
  onGoogleSignin,
  onAppleSignin,
}: WelcomeProps) {
  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col items-center justify-center px-6">
      {/* Logo */}
      <div className="mb-8">
        <img src={logo} alt="BELL AI" className="w-20 h-20" />
      </div>

      {/* Brand Name */}
      <h1 className="text-2xl font-medium text-[#111111] mb-2">BELL AI</h1>

      {/* Main Tagline */}
      <p className="text-[#111111] text-center mb-2">
        Discover, use, and build AI products.
      </p>

      {/* Subtitle */}
      <p className="text-sm text-[#A1A1AA] text-center mb-12">
        Explore AI tools. Become a creator when you are ready.
      </p>

      {/* Main CTAs */}
      <div className="w-full max-w-sm space-y-3 mb-6">
        <button
          onClick={onGoogleSignin}
          className="w-full bg-white border border-[#E6E6DD] text-[#111111] rounded-xl px-4 py-3 font-medium hover:border-[#111111] transition-colors"
        >
          Continue with Google
        </button>
        <button
          onClick={onAppleSignin}
          className="w-full bg-white border border-[#E6E6DD] text-[#111111] rounded-xl px-4 py-3 font-medium hover:border-[#111111] transition-colors"
        >
          Continue with Apple
        </button>
        <button
          onClick={onNavigateToSignup}
          className="w-full bg-[#111111] text-white rounded-xl px-4 py-3 font-medium hover:bg-[#333333] transition-colors"
        >
          Sign up with Email
        </button>
      </div>

      {/* Secondary Link */}
      <button
        onClick={onNavigateToLogin}
        className="text-sm text-[#A1A1AA] hover:text-[#111111] transition-colors"
      >
        Already have an account? <span className="font-medium">Log in</span>
      </button>
    </div>
  );
}

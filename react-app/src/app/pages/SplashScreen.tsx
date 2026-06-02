import logo from '../../imports/__logo.png';

/**
 * SPLASH SCREEN - 啟動畫面
 *
 * 極簡設計：
 * - 背景色：#FFFFF6（Ivory White）
 * - 中央放置 BELL AI Logo
 * - 下方小字：Create. Review. Launch.
 * - 無多餘裝飾
 */
export function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-[#FFFFF6] flex flex-col items-center justify-center">
      {/* Logo */}
      <div className="mb-8">
        <img src={logo} alt="BELL AI" className="w-24 h-24" />
      </div>

      {/* Brand Name */}
      <h1 className="text-2xl font-medium text-[#111111] mb-2">BELL AI</h1>

      {/* Tagline */}
      <p className="text-sm text-[#A1A1AA]">Create. Review. Launch.</p>
    </div>
  );
}
